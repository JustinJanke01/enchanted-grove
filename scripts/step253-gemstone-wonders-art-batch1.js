/* Step 253 — individual isometric artwork for Gemstone Wonders 1–6. */
(function(){
 'use strict';
 const art={
  'gem-wonder-1':{asset:'decorations/recipes/worldroot-crystal-throne.png',type:'chair',w:2.35,h:2.55},
  'gem-wonder-2':{asset:'decorations/recipes/prismatic-worldtree-lantern.png',type:'lamp',w:1.65,h:2.45},
  'gem-wonder-3':{asset:'decorations/recipes/evermore-starfall-fountain.png',type:'garden',w:2.55,h:2.55},
  'gem-wonder-4':{asset:'decorations/recipes/fivefold-aurora-canopy-bed.png',type:'bed',w:2.6,h:2.45},
  'gem-wonder-5':{asset:'decorations/recipes/heart-of-the-grove-bookcase.png',type:'bookcase',w:2.2,h:2.65},
  'gem-wonder-6':{asset:'decorations/recipes/celestial-rootglass-mirror.png',type:'vanity',w:1.9,h:2.55}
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
 window.egGemstoneWonderArtworkBatch1={count:6,ids:Object.keys(art),assets:Object.values(art).map(x=>x.asset)};
})();
