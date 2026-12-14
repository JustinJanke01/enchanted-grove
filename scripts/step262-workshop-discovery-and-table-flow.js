/* Step 262 — reliable discovered recipe visibility and in-workshop crafting table flow. */
(function(){
 'use strict';
 const KEY='enchantedGroveKnownRecipesV1';
 const read=()=>{try{const v=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(v)?v:[]}catch(e){return []}};
 const all=()=>{
  const lists=[window.egCrossRegionRecipeCatalog,window.egMoonpetalRecipeCatalog,
    window.egGemstoneRecipeCatalog,window.egSharedRecipeCatalog,
    (typeof decorCatalog!=='undefined'?decorCatalog:null)];
  const map=new Map();
  lists.forEach(a=>(Array.isArray(a)?a:[]).forEach(x=>{if(x&&x.id&&!map.has(x.id))map.set(x.id,x)}));
  return [...map.values()];
 };
 function renderDiscovered(){
  const host=document.getElementById('workshopContent'); if(!host)return;
  const known=read(), recipes=all().filter(x=>known.includes(x.id));
  if(!recipes.length)return;
  // Do not depend on a stale closure or the older eight-recipe catalog.
  const existing=host.querySelector('#egStep262DiscoveredRecipes');
  if(existing)existing.remove();
  const wrap=document.createElement('section');wrap.id='egStep262DiscoveredRecipes';
  wrap.innerHTML='<h3>✨ Recipes discovered with Clover</h3><p>Your Archive discoveries are ready to craft here.</p>';
  const grid=document.createElement('div');grid.className='eg-workshop-card-grid';
  recipes.forEach(x=>{
   const card=document.createElement('article');card.className='eg-workshop-card';
   const art=document.createElement('div');art.className='eg-workshop-card-art';
   const def=(typeof spatialDefs!=='undefined'?spatialDefs[x.id]:null);
   if(def&&def.asset){const img=document.createElement('img');img.src='assets/'+def.asset;img.alt=x.name||'Recipe artwork';art.append(img)}
   else art.textContent=x.icon||'✧';
   const body=document.createElement('div');body.className='eg-workshop-card-body';
   const title=document.createElement('h3');title.textContent=x.name||'Discovered recipe';
   const desc=document.createElement('p');desc.textContent=x.desc||'A design discovered in the Forgotten Archive.';
   const mats=document.createElement('small');mats.textContent=Object.entries(x.materials||{}).map(([k,v])=>`${v} ${k}`).join(' · ');
   const btn=document.createElement('button');btn.type='button';btn.textContent='Craft decoration';
   btn.addEventListener('click',()=>{
    if(typeof window.egCraftCrossRegionRecipe==='function')window.egCraftCrossRegionRecipe(x.id);
    else if(typeof window.egCraftSharedRecipe==='function')window.egCraftSharedRecipe(x.id);
   });
   body.append(title,desc,mats,btn);card.append(art,body);grid.append(card);
  });
  wrap.append(grid);host.append(wrap);
 }
 const prev=window.renderWorkshop;
 if(typeof prev==='function'){
  window.renderWorkshop=function(tab){
   const out=prev.apply(this,arguments);
   if(tab==='craft')renderDiscovered();
   return out;
  };
 }
 // Archive discovery should refresh the visible Workshop without requiring a tab switch.
 const oldLearn=window.egLearnRecipe;
 if(typeof oldLearn==='function')window.egLearnRecipe=function(){
  const result=oldLearn.apply(this,arguments);
  if(result&&document.getElementById('workshopDrawer')?.classList.contains('open'))setTimeout(renderDiscovered,0);
  return result;
 };
 // Keep the crafting table interaction within the Workshop scene. The craft drawer
 // opens above the scene; the scene remains open behind it as the workshop backdrop.
 if(typeof window.egEnterCraftingMenu==='function'){
  window.egEnterCraftingMenu=function(){
   const drawer=document.getElementById('workshopDrawer');
   if(typeof window.openWorkshop==='function')window.openWorkshop('craft');
   else if(typeof window.selectWorkshopTab==='function')window.selectWorkshopTab('craft');
   if(drawer)drawer.style.zIndex='14000';
   const scene=document.getElementById('egWorkshopScene');
   if(scene){scene.classList.add('open');scene.setAttribute('aria-hidden','false')}
   setTimeout(renderDiscovered,0);
  };
 }
 const style=document.createElement('style');style.id='step262-discovered-recipes-style';
 style.textContent='#egStep262DiscoveredRecipes{margin-top:18px;padding-top:14px;border-top:1px solid #d8cfbb}#egStep262DiscoveredRecipes>h3{font:700 17px Georgia;color:#526345;margin:0 0 4px}#egStep262DiscoveredRecipes>p{font:12px Arial;color:#77715f;margin:0 0 10px}#egStep262DiscoveredRecipes .eg-workshop-card-art img{width:100%;height:100%;object-fit:contain}#egStep262DiscoveredRecipes .eg-workshop-card-body button{margin-top:9px}';
 document.head.appendChild(style);
 window.egStep262RefreshDiscoveredRecipes=renderDiscovered;
})();
