/* Step 287 — read-only master decoration catalog foundation.
   This layer inventories existing records without changing ownership, recipes,
   room layouts, shop stock, or any saved player data. */
(function(){
 'use strict';
 const byId=new Map();
 const add=(item,source,extra={})=>{
  if(!item||!item.id)return;
  let row=byId.get(item.id);
  if(!row){row={id:item.id,sources:[],shopIds:[],recipeSources:[],name:item.name||item.title||item.id,asset:item.asset||null,type:item.type||item.kind||null,kind:item.kind||null,width:item.w??null,height:item.h??null,description:item.desc||item.description||'',region:item.region||null,price:null,materials:item.materials||null,recipeLine:item.recipeLine||null,legacy:false};byId.set(item.id,row);}
  if(!row.sources.includes(source))row.sources.push(source);
  Object.entries(item).forEach(([key,value])=>{if(value!==undefined&&value!==null&&value!==''&&(row[key]===undefined||row[key]===null||row[key]===''))row[key]=value;});
  if(source==='recipe'||source==='cross-region-recipe'||source==='moonpetal-recipe')row.recipeSources.push(source);
  if(extra.shopId&&!row.shopIds.includes(extra.shopId))row.shopIds.push(extra.shopId);
  if(extra.legacy)row.legacy=true;
  if(extra.price!==undefined&&row.price===null)row.price=extra.price;
  return row;
 };
 const market=typeof hearthsteadMarket!=='undefined'&&Array.isArray(hearthsteadMarket)?hearthsteadMarket:[];
 market.forEach(item=>add(item,'market',{price:item.acorns}));
 const shops=typeof artisanShops!=='undefined'&&Array.isArray(artisanShops)?artisanShops:[];
 shops.forEach(shop=>(shop.stock||[]).forEach(id=>{const row=byId.get(id);if(row&&!row.shopIds.includes(shop.id))row.shopIds.push(shop.id);}));
 const decor=Array.isArray(window.decorCatalog)?window.decorCatalog:[];
 decor.forEach(item=>add(item,'decor-catalog'));
 const definitions=window.spatialDefs||{};
 Object.entries(definitions).forEach(([id,def])=>add({...def,id},'room-placement'));
 const cross=Array.isArray(window.egCrossRegionRecipeCatalog)?window.egCrossRegionRecipeCatalog:[];
 cross.forEach(item=>add(item,'cross-region-recipe'));
 const moon=Array.isArray(window.egMoonpetalRecipeCatalog)?window.egMoonpetalRecipeCatalog:[];
 moon.forEach(item=>add(item,'moonpetal-recipe'));
 const oldRegions=typeof regionalCollections!=='undefined'&&Array.isArray(regionalCollections)?regionalCollections:[];
 oldRegions.forEach(group=>(group.items||[]).forEach(item=>add({...item,region:group.region},'legacy-regional-collection',{legacy:true})));
 const rows=[...byId.values()].map(row=>({...row,sources:[...row.sources],shopIds:[...row.shopIds],recipeSources:[...row.recipeSources]}));
 const duplicates=rows.filter(row=>row.sources.length>1).map(row=>({id:row.id,sources:row.sources}));
 const report={
  version:1,readOnly:true,generatedAt:new Date().toISOString(),
  totals:{items:rows.length,market:rows.filter(x=>x.sources.includes('market')).length,decorCatalog:rows.filter(x=>x.sources.includes('decor-catalog')).length,roomPlacement:rows.filter(x=>x.sources.includes('room-placement')).length,crossRegionRecipes:cross.length,moonpetalRecipes:moon.length,legacyRegional:rows.filter(x=>x.legacy).length,duplicates:duplicates.length},
  issues:{
   missingPlacement:rows.filter(x=>!x.sources.includes('room-placement')&&x.recipeSources.length===0).map(x=>x.id),
   missingArtwork:rows.filter(x=>!x.asset).map(x=>x.id),
   missingShopOrRecipeSource:rows.filter(x=>!x.sources.includes('market')&&x.recipeSources.length===0&&!x.legacy).map(x=>x.id)
  },
  duplicates,items:rows
 };
 window.egDecorationMasterCatalog=rows;
 window.egDecorationMasterCatalogAudit=report;
 window.egGetDecorationMasterItem=id=>byId.get(id)||null;
 console.info('[Enchanted Grove] Read-only master decoration catalog built.',report.totals);
})();