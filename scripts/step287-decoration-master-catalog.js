/* Step 287 — read-only master decoration catalog foundation.
   This layer inventories existing records without changing ownership, recipes,
   room layouts, shop stock, or any saved player data. */
(function(){
 'use strict';
 const byId=new Map(), sourceIds={};
 const add=(item,source,extra={})=>{
  if(!item||!item.id)return;
  (sourceIds[source]||(sourceIds[source]=[])).push(item.id);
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
 shops.forEach(shop=>(shop.stock||[]).forEach(id=>{const row=byId.get(id);if(row&&!row.shopIds.includes(shop.id))row.shopIds.push(shop.id);}));
 const rows=[...byId.values()].map(row=>({...row,sources:[...row.sources],shopIds:[...row.shopIds],recipeSources:[...row.recipeSources]}));
 const duplicateRecords=Object.entries(sourceIds).flatMap(([source,ids])=>{const counts=new Map();ids.forEach(id=>counts.set(id,(counts.get(id)||0)+1));return [...counts].filter(([,n])=>n>1).map(([id,count])=>({id,source,count}));});
 const multiSource=rows.filter(row=>row.sources.length>1).map(row=>({id:row.id,sources:row.sources}));
 const shopReferences=shops.flatMap(shop=>(shop.stock||[]).filter(id=>!byId.has(id)).map(id=>({shopId:shop.id,itemId:id})));
 const regional=cross.filter(x=>x.recipeLine==='regional-blend'),gemstone=cross.filter(x=>x.recipeLine==='gemstone-wonder');
 const placementRequired=rows.filter(x=>x.sources.includes('cross-region-recipe')||(x.sources.includes('moonpetal-recipe')&&x.kind==='decoration')||(x.sources.includes('decor-catalog')&&x.kind==='decoration'));
 const report={
  version:2,readOnly:true,generatedAt:new Date().toISOString(),
  totals:{items:rows.length,market:rows.filter(x=>x.sources.includes('market')).length,decorCatalog:rows.filter(x=>x.sources.includes('decor-catalog')).length,roomPlacement:rows.filter(x=>x.sources.includes('room-placement')).length,crossRegionRecipes:cross.length,regionalBlendRecipes:regional.length,gemstoneWonderRecipes:gemstone.length,moonpetalRecipes:moon.length,legacyRegional:rows.filter(x=>x.legacy).length,itemsReferencedByMultipleSystems:multiSource.length,genuineDuplicateRecords:duplicateRecords.length},
  issues:{
   missingPlacement:placementRequired.filter(x=>!x.sources.includes('room-placement')).map(x=>x.id),
   missingArtwork:rows.filter(x=>!x.asset).map(x=>x.id),
   shopReferencesWithoutCatalogItem:shopReferences,
   unexpectedRegionalRecipeCount:regional.length===60?[]:[{expected:60,actual:regional.length}],
   unexpectedGemstoneRecipeCount:gemstone.length===12?[]:[{expected:12,actual:gemstone.length}],
   duplicateRecords:duplicateRecords
  },
  relationships:{itemsReferencedByMultipleSystems:multiSource},items:rows
 };
 window.egDecorationMasterCatalog=rows;
 window.egDecorationMasterCatalogAudit=report;
 window.egGetDecorationMasterItem=id=>byId.get(id)||null;
 console.info('[Enchanted Grove] Read-only master decoration catalog built.',report.totals);
})();