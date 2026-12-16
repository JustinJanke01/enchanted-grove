/* Step 255 — non-invasive integration audit for all 12 Gemstone Wonders. */
(function(){
 'use strict';
 const expected=[
  ['gem-wonder-1','Worldroot Crystal Throne','decorations/recipes/worldroot-crystal-throne.png','chair'],
  ['gem-wonder-2','Prismatic Worldtree Lantern','decorations/recipes/prismatic-worldtree-lantern.png','lamp'],
  ['gem-wonder-3','Evermore Starfall Fountain','decorations/recipes/evermore-starfall-fountain.png','garden'],
  ['gem-wonder-4','Fivefold Aurora Canopy Bed','decorations/recipes/fivefold-aurora-canopy-bed.png','bed'],
  ['gem-wonder-5','Heart of the Grove Bookcase','decorations/recipes/heart-of-the-grove-bookcase.png','bookcase'],
  ['gem-wonder-6','Celestial Rootglass Mirror','decorations/recipes/celestial-rootglass-mirror.png','vanity'],
  ['gem-wonder-7','Worldsong Chandelier','decorations/recipes/worldsong-chandelier.png','ceiling'],
  ['gem-wonder-8','Evergold Conservatory','decorations/recipes/evergold-conservatory.png','garden'],
  ['gem-wonder-9','Prismheart Grand Piano','decorations/recipes/prismheart-grand-piano.png','accent'],
  ['gem-wonder-10','Ancient Ward Fireplace','decorations/recipes/ancient-ward-fireplace.png','fireplace'],
  ['gem-wonder-11','Five Realms Tapestry','decorations/recipes/five-realms-tapestry.png','wall'],
  ['gem-wonder-12','Worldtree Sanctuary Seat','decorations/recipes/worldtree-sanctuary-seat.png','chair']
 ];
 function audit(){
  const catalog=window.decorCatalog||[],defs=window.spatialDefs||{},recipes=window.egCrossRegionRecipeCatalog||[],groups=window.spatialCategoryGroups||[];
  const rows=expected.map(([id,name,asset,type])=>{
   const item=catalog.find(x=>x.id===id),recipe=recipes.find(x=>x.id===id),def=defs[id];
   const category=groups.some(g=>(g.types||[]).includes(type));
   return {id,name,catalog:!!item,recipe:!!recipe,asset:!!(def&&def.asset===asset&&recipe&&recipe.asset===asset),placement:!!(def&&def.type===type&&Number(def.w)>0&&Number(def.h)>0),category};
  });
  const report={total:rows.length,passed:rows.filter(x=>x.catalog&&x.recipe&&x.asset&&x.placement&&x.category).length,rows};
  window.egGemstoneArtworkAudit=report;
  const failed=rows.filter(x=>!(x.catalog&&x.recipe&&x.asset&&x.placement&&x.category));
  if(failed.length)console.warn('[Enchanted Grove] Gemstone artwork integration audit found issues:',failed);
  else console.info('[Enchanted Grove] Gemstone artwork integration audit passed: 12/12 assets, recipes, placements, and categories.');
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',audit,{once:true});else audit();
})();
