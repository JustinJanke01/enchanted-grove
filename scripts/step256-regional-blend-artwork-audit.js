/* Step 256 — completes the missing Woods + Frostfall artwork and audits all 60 regional blends. */
(function(){
 'use strict';
 const art={
  'blend-woods-peaks-1':{asset:'snowmoss-fireside-chair.png',w:3.2,h:3.4},
  'blend-woods-peaks-2':{asset:'frostroot-lantern.png',w:2.8,h:3.8},
  'blend-woods-peaks-3':{asset:'pinecone-winter-chest.png',w:3.4,h:3.0},
  'blend-woods-peaks-4':{asset:'evergreen-snowglobe-table.png',w:3.0,h:3.2},
  'blend-woods-peaks-5':{asset:'hearthpine-blanket-ladder.png',w:2.8,h:3.8},
  'blend-woods-peaks-6':{asset:'icicle-hollow-bookcase.png',w:3.2,h:4.0}
 };
 Object.entries(art).forEach(([id,v])=>{
  const recipe=(window.egCrossRegionRecipeCatalog||[]).find(x=>x.id===id);
  if(recipe){recipe.asset=v.asset;recipe.visual='isometric-cross-region';}
  if(typeof decorCatalog!=='undefined'){const d=decorCatalog.find(x=>x.id===id);if(d){d.asset=v.asset;d.visual='isometric-cross-region';}}
  if(typeof spatialDefs!=='undefined'&&spatialDefs[id]){spatialDefs[id].asset=v.asset;spatialDefs[id].w=v.w;spatialDefs[id].h=v.h;}
 });
 window.egWoodsPeaksBlendArt=art;
 function runAudit(){
  const recipes=(window.egCrossRegionRecipeCatalog||[]).filter(x=>x.recipeLine==='regional-blend');
  const defs=typeof spatialDefs!=='undefined'?spatialDefs:{};
  const catalog=typeof decorCatalog!=='undefined'?decorCatalog:[];
  const groups=typeof spatialCategoryGroups!=='undefined'?spatialCategoryGroups:[];
  const rows=recipes.map(r=>{
   const d=defs[r.id],c=catalog.find(x=>x.id===r.id);
   const category=groups.some(g=>(g.types||[]).includes(r.kind));
   const asset=!!(r.asset&&d&&d.asset===r.asset);
   return {id:r.id,name:r.name,recipe:true,catalog:!!c,asset,placement:!!(d&&Number(d.w)>0&&Number(d.h)>0),category,assetFile:r.asset||null};
  });
  const missing=rows.filter(x=>!(x.recipe&&x.catalog&&x.asset&&x.placement&&x.category));
  const report={total:rows.length,passed:rows.length-missing.length,missing:missing.length,rows,checkedAt:new Date().toISOString()};
  window.egRegionalBlendArtworkAudit=report;
  if(missing.length)console.warn('[Enchanted Grove] Regional blend artwork audit found issues:',missing);
  else console.info('[Enchanted Grove] Regional blend artwork audit passed: '+report.passed+'/60 recipes, catalog entries, artwork links, placements, and categories.');
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',runAudit,{once:true});else runAudit();
})();
