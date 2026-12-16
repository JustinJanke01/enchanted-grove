/* Step 254 — individual isometric artwork for Gemstone Wonders 7–12. */
(function(){
 'use strict';
 const art={
  'gem-wonder-7':{asset:'decorations/recipes/worldsong-chandelier.png',type:'ceiling',w:2.55,h:2.35},
  'gem-wonder-8':{asset:'decorations/recipes/evergold-conservatory.png',type:'garden',w:3.55,h:3.35},
  'gem-wonder-9':{asset:'decorations/recipes/prismheart-grand-piano.png',type:'accent',w:3.25,h:2.55},
  'gem-wonder-10':{asset:'decorations/recipes/ancient-ward-fireplace.png',type:'fireplace',w:3.25,h:3.05},
  'gem-wonder-11':{asset:'decorations/recipes/five-realms-tapestry.png',type:'wall',w:2.85,h:3.25},
  'gem-wonder-12':{asset:'decorations/recipes/worldtree-sanctuary-seat.png',type:'chair',w:3.0,h:3.15}
 };
 function apply(){
  const catalog=window.decorCatalog;
  const defs=window.spatialDefs;
  const recipes=window.egCrossRegionRecipeCatalog;
  Object.entries(art).forEach(([id,m])=>{
   const item=Array.isArray(catalog)?catalog.find(x=>x.id===id):null;
   if(item){item.asset=m.asset;item.visual='gemstone-wonder-art';}
   const recipe=Array.isArray(recipes)?recipes.find(x=>x.id===id):null;
   if(recipe){recipe.asset=m.asset;recipe.visual='gemstone-wonder-art';}
   if(defs)defs[id]={...(defs[id]||{}),name:item?.name||recipe?.name||defs[id]?.name||id,asset:m.asset,type:m.type,w:m.w,h:m.h,x:50,y:65};
  });
 }
 const oldSync=window.syncCraftedDecorDefs;
 window.syncCraftedDecorDefs=function(){if(typeof oldSync==='function')oldSync.apply(this,arguments);apply();};
 const oldRender=window.renderSpatial;
 if(typeof oldRender==='function')window.renderSpatial=function(){apply();return oldRender.apply(this,arguments);};
 const oldOpen=window.openSpatialDecorator;
 if(typeof oldOpen==='function')window.openSpatialDecorator=function(){const r=oldOpen.apply(this,arguments);apply();if(typeof window.renderSpatial==='function')window.renderSpatial();return r;};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',apply,{once:true});else apply();
 window.egGemstoneWonderArtworkBatch2={count:6,ids:Object.keys(art),assets:Object.values(art).map(x=>x.asset)};
})();
