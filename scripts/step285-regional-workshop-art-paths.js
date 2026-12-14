/* Step 285 — normalize regional shop, Workshop, and Decorate artwork paths.
   Asset files live in region folders; older catalog entries stored bare filenames. */
(function(){
 'use strict';
 const folderForId=id=>{
  if(/^market-/.test(id))return 'decorations/hearthstead-marketplace/';
  if(/^woods-/.test(id))return 'decorations/whispering-woods/';
  if(/^meadow-/.test(id))return 'decorations/moonpetal-meadow/';
  if(/^brook-/.test(id))return 'decorations/crystalbrook/';
  if(/^suncrest-/.test(id))return 'decorations/suncrest-gardens/';
  if(/^peaks-/.test(id))return 'decorations/frostfall-peaks/';
  if(/^blend-woods-meadow-/.test(id))return 'decorations/moonpetal-meadow/';
  if(/^blend-woods-brook-|^blend-meadow-brook-|^blend-brook-gardens-/.test(id))return id.startsWith('blend-brook-gardens-')?'decorations/suncrest-gardens/':'decorations/crystalbrook/';
  if(/^blend-woods-peaks-|^blend-meadow-peaks-|^blend-brook-peaks-|^blend-peaks-gardens-/.test(id))return 'decorations/frostfall-peaks/';
  if(/^blend-woods-gardens-|^blend-meadow-gardens-/.test(id))return 'decorations/suncrest-gardens/';
  if(/^gem-wonder-/.test(id))return 'decorations/recipes/';
  return '';
 };
 const normalize=(item,id)=>{
  if(!item||typeof item.asset!=='string'||!item.asset||item.asset.includes('/'))return false;
  const folder=folderForId(id||item.id||'');
  if(!folder)return false;
  item.asset=folder+item.asset;
  return true;
 };
 const touched={market:0,decorCatalog:0,spatialDefs:0,recipes:0};
 const market=typeof hearthsteadMarket!=='undefined'?hearthsteadMarket:[];
 market.forEach(x=>{if(normalize(x,x.id))touched.market++;});
 const decor=typeof decorCatalog!=='undefined'?decorCatalog:[];
 decor.forEach(x=>{if(normalize(x,x.id))touched.decorCatalog++;});
 const defs=typeof spatialDefs!=='undefined'?spatialDefs:{};
 Object.entries(defs).forEach(([id,x])=>{if(normalize(x,id))touched.spatialDefs++;});
 const recipes=window.egCrossRegionRecipeCatalog||[];
 recipes.forEach(x=>{if(normalize(x,x.id))touched.recipes++;});
 // The Workshop's cross-region recipe cards previously showed only an emoji even
 // when a finished isometric asset was assigned. Replace that placeholder with art.
 function addWorkshopArt(){
  const host=document.getElementById('workshopContent');if(!host)return;
  host.querySelectorAll('.eg-workshop-card').forEach(card=>{
   const heading=card.querySelector('h3');
   const art=card.querySelector('.eg-workshop-card-art');
   if(!heading||!art||art.querySelector('img'))return;
   const recipe=recipes.find(x=>x.name===heading.textContent.trim());
   if(!recipe||!recipe.asset)return;
   art.innerHTML='<img src="assets/'+recipe.asset+'" alt="'+recipe.name.replace(/&/g,'&amp;').replace(/"/g,'&quot;')+'" loading="lazy">';
  });
 }
 const style=document.createElement('style');
 style.id='eg-step285-workshop-art-style';
 style.textContent='.eg-workshop-card-art{display:flex;align-items:center;justify-content:center;overflow:hidden}.eg-workshop-card-art img{display:block;width:100%;height:100%;max-width:100%;max-height:100%;object-fit:contain;object-position:center}';
 document.head.appendChild(style);
 const prior=window.renderWorkshop;
 if(typeof prior==='function'&&!prior.__step285Artwork){
  const wrapped=function(){const result=prior.apply(this,arguments);addWorkshopArt();return result;};
  wrapped.__step285Artwork=true;window.renderWorkshop=wrapped;
 }
 addWorkshopArt();
 window.egRegionalWorkshopArtworkFix={version:1,updated:touched,regionalFolders:['whispering-woods','moonpetal-meadow','crystalbrook','suncrest-gardens','frostfall-peaks'],recipeFolder:'recipes'};
})();