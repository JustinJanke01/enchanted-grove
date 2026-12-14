/* Step 290 — canonical decoration data model (read-only compatibility layer).
   Creates one normalized view while preserving original IDs and source records.
   No existing catalog, shop, recipe, inventory, or room state is modified. */
(function(){
 'use strict';
 const master=window.egDecorationMasterCatalog||[];
 const defs=window.spatialDefs||{};
 const decor=typeof decorCatalog!=='undefined'&&Array.isArray(decorCatalog)?decorCatalog:[];
 const market=typeof hearthsteadMarket!=='undefined'&&Array.isArray(hearthsteadMarket)?hearthsteadMarket:[];
 const shops=typeof artisanShops!=='undefined'&&Array.isArray(artisanShops)?artisanShops:[];
 const cross=window.egCrossRegionRecipeCatalog||[];
 const moon=window.egMoonpetalRecipeCatalog||[];
 const regional=typeof regionalCollections!=='undefined'&&Array.isArray(regionalCollections)?regionalCollections:[];
 const index=new Map();
 const remember=(item,source)=>{
  if(!item||!item.id)return;
  if(!index.has(item.id))index.set(item.id,{});
  const bucket=index.get(item.id);
  (bucket[source]||(bucket[source]=[])).push(item);
 };
 decor.forEach(x=>remember(x,'decorCatalog'));
 market.forEach(x=>remember(x,'market'));
 Object.entries(defs).forEach(([id,x])=>remember({...x,id},'placement'));
 cross.forEach(x=>remember(x,'crossRegionRecipe'));
 moon.forEach(x=>remember(x,'moonpetalRecipe'));
 regional.forEach(group=>(group.items||[]).forEach(x=>remember({...x,region:group.region},'legacyRegional')));
 const first=(bucket,key)=>bucket?.[key]?.[0]||null;
 const canonical=master.map(base=>{
  const bucket=index.get(base.id)||{};
  const d=first(bucket,'decorCatalog'),m=first(bucket,'market'),p=first(bucket,'placement');
  const cr=first(bucket,'crossRegionRecipe'),mr=first(bucket,'moonpetalRecipe'),lr=first(bucket,'legacyRegional');
  const recipe=cr||mr||(d&&d.materials?d:null);
  const shopIds=shops.filter(shop=>(shop.stock||[]).includes(base.id)).map(shop=>shop.id);
  const asset=base.asset||d?.asset||m?.asset||p?.asset||cr?.asset||mr?.asset||null;
  const region=base.region||d?.region||m?.region||cr?.pair?.[0]||mr?.region||lr?.region||null;
  return {
   id:base.id,
   name:base.name||d?.name||m?.name||p?.name||base.id,
   description:base.description||d?.desc||d?.description||m?.desc||cr?.desc||mr?.desc||'',
   icon:d?.icon||m?.icon||cr?.icon||mr?.icon||null,
   classification:{kind:base.kind||d?.kind||cr?.kind||mr?.kind||p?.type||m?.type||null,type:p?.type||m?.type||null,region},
   artwork:{asset,sourceStatus:(window.egDecorationArtworkAudit?.rows||[]).find(x=>x.id===base.id)?.status||'not-audited'},
   placement:p?{type:p.type||null,width:p.w??null,height:p.h??null,defaultX:p.x??null,defaultY:p.y??null,child:p.child===true}:null,
   commerce:{shopIds,hearthsteadPrice:m?{acorns:m.acorns??null,essence:m.essence??null}:null,catalogPrice:d?{acorns:d.acorns??null,essence:d.essence??null}:null},
   recipe:recipe?{source:cr?'cross-region':mr?'moonpetal':'shared-catalog',line:recipe.recipeLine||null,materials:recipe.materials||null,pair:recipe.pair||null,tier:recipe.tier||null,unlockLevel:recipe.unlockLevel??d?.unlockLevel??null}:null,
   sources:base.sources.slice(),
   compatibility:{decorCatalog:!!d,market:!!m,placement:!!p,crossRegionRecipe:!!cr,moonpetalRecipe:!!mr,legacyRegional:!!lr}
  };
 });
 const report={version:1,readOnly:true,generatedAt:new Date().toISOString(),total:canonical.length,withPlacement:canonical.filter(x=>x.placement).length,withArtwork:canonical.filter(x=>x.artwork.asset).length,withCommerce:canonical.filter(x=>x.commerce.shopIds.length||x.commerce.hearthsteadPrice||x.commerce.catalogPrice).length,withRecipes:canonical.filter(x=>x.recipe).length,recipeLines:{regionalBlend:canonical.filter(x=>x.recipe?.line==='regional-blend').length,gemstoneWonder:canonical.filter(x=>x.recipe?.line==='gemstone-wonder').length},items:canonical};
 window.egCanonicalDecorationCatalog=canonical;
 window.egCanonicalDecorationById=Object.fromEntries(canonical.map(x=>[x.id,x]));
 window.egCanonicalDecorationModelReport=report;
 console.info('[Enchanted Grove] Canonical decoration data model prepared (read-only).',{total:report.total,withPlacement:report.withPlacement,withArtwork:report.withArtwork,withRecipes:report.withRecipes});
})();