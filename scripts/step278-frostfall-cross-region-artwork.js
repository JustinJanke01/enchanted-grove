/* Step 278 — complete isometric artwork integration for all 24 Frostfall cross-region recipes. */
(function(){
 'use strict';
 const art={
  'blend-woods-peaks-1':{asset:'snowmoss-fireside-chair.png',w:3.2,h:3.4},
  'blend-woods-peaks-2':{asset:'frostroot-lantern.png',w:2.6,h:3.8},
  'blend-woods-peaks-3':{asset:'pinecone-winter-chest.png',w:3.4,h:3.0},
  'blend-woods-peaks-4':{asset:'evergreen-snowglobe-table.png',w:3.2,h:3.2},
  'blend-woods-peaks-5':{asset:'hearthpine-blanket-ladder.png',w:2.8,h:3.8},
  'blend-woods-peaks-6':{asset:'icicle-hollow-bookcase.png',w:3.2,h:4.0},
  'blend-meadow-peaks-1':{asset:'frostflower-canopy-bed.png',w:4.2,h:4.0},
  'blend-meadow-peaks-2':{asset:'snowpetal-dressing-screen.png',w:3.6,h:3.8},
  'blend-meadow-peaks-3':{asset:'winterbell-chandelier.png',w:3.4,h:3.0},
  'blend-meadow-peaks-4':{asset:'glacierlace-chaise.png',w:3.8,h:2.8},
  'blend-meadow-peaks-5':{asset:'moonfrost-keepsake-cabinet.png',w:3.2,h:3.8},
  'blend-meadow-peaks-6':{asset:'petaldrift-hearth-rug.png',w:4.0,h:3.4},
  'blend-brook-peaks-1':{asset:'glacierfall-fountain.png',w:3.8,h:3.8},
  'blend-brook-peaks-2':{asset:'snowglass-display-case.png',w:3.2,h:3.8},
  'blend-brook-peaks-3':{asset:'frostcurrent-floor-lamp.png',w:2.8,h:3.8},
  'blend-brook-peaks-4':{asset:'riversnow-reading-nook.png',w:3.8,h:3.4},
  'blend-brook-peaks-5':{asset:'icebrook-tea-table.png',w:3.6,h:3.0},
  'blend-brook-peaks-6':{asset:'aurora-cascade-screen.png',w:3.8,h:3.6},
  'blend-peaks-gardens-1':{asset:'solstice-crystal-chandelier.png',w:3.6,h:3.2},
  'blend-peaks-gardens-2':{asset:'everwinter-orchard-bench.png',w:3.6,h:3.0},
  'blend-peaks-gardens-3':{asset:'frostsun-conservatory-bed.png',w:4.4,h:4.0},
  'blend-peaks-gardens-4':{asset:'suncrystal-display-armoire.png',w:3.2,h:3.8},
  'blend-peaks-gardens-5':{asset:'golden-snowfall-lantern.png',w:2.8,h:3.8},
  'blend-peaks-gardens-6':{asset:'winter-solstice-garden-arch.png',w:4.0,h:3.8}
 };
 const catalog=window.egCrossRegionRecipeCatalog||[];
 const results=[];
 Object.entries(art).forEach(([id,v])=>{
  const recipe=catalog.find(x=>x.id===id);
  const decor=typeof decorCatalog!=='undefined'?decorCatalog.find(x=>x.id===id):null;
  const spatial=typeof spatialDefs!=='undefined'?spatialDefs[id]:null;
  if(recipe){recipe.asset=v.asset;recipe.visual='isometric-cross-region';}
  if(decor){decor.asset=v.asset;decor.visual='isometric-cross-region';}
  if(spatial){spatial.asset=v.asset;spatial.w=v.w;spatial.h=v.h;}
  results.push({id,recipe:!!recipe,decor:!!decor,spatial:!!spatial,asset:v.asset});
 });
 window.egFrostfallCrossRegionArtwork={total:24,integrated:results.filter(x=>x.recipe&&x.decor&&x.spatial).length,items:results};
 if(window.egFrostfallCrossRegionArtwork.integrated!==24)console.warn('[Enchanted Grove] Frostfall cross-region artwork integration incomplete',window.egFrostfallCrossRegionArtwork);
})();
