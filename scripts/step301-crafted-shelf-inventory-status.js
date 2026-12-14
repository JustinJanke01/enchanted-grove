/* Step 301 — make the Crafted furnishing shelf communicate usable inventory.
   Adds copy counts and stored/placed status to recipe-decor choices. Existing placement,
   ownership, and save data remain authoritative and are never changed here. */
(function(){
 'use strict';
 const inventory=()=>typeof groveItems!=='undefined'&&groveItems?groveItems:{};
 const count=(list,id)=>Array.isArray(list)?list.filter(x=>x===id).length:0;
 function decorateCraftedChoices(){
  const drawer=document.getElementById('spatialDecor');
  const catalog=document.getElementById('spatialCatalog');
  if(!drawer||!catalog||!drawer.classList.contains('open'))return;
  if(typeof spatialActiveCategory!=='undefined'&&spatialActiveCategory!=='crafted')return;
  const data=inventory();
  catalog.querySelectorAll('.spatial-choice').forEach(choice=>{
   const button=choice.querySelector('[data-add-spatial]');
   if(!button)return;
   const id=button.getAttribute('data-add-spatial');
   const owned=Math.max(count(data.crafted,id),Number(data.craftedCounts?.[id])||0);
   const stored=count(data.stored,id),placed=count(data.placed,id);
   if(!owned&&!stored&&!placed)return;
   let meta=choice.querySelector('.eg-crafted-stock');
   if(!meta){meta=document.createElement('small');meta.className='eg-crafted-stock';button.appendChild(meta);}
   const total=Math.max(owned,stored+placed);
   const parts=[total+' '+(total===1?'copy':'copies')];
   if(stored)parts.push(stored+' stored');
   if(placed)parts.push(placed+' placed');
   meta.textContent=parts.join(' · ');
   meta.setAttribute('aria-label','Inventory: '+parts.join(', '));
  });
 }
 function wrap(name){
  const prior=window[name];
  if(typeof prior!=='function'||prior.__step301)return;
  const wrapped=function(){
   const result=prior.apply(this,arguments);
   decorateCraftedChoices();
   return result;
  };
  wrapped.__step301=true;
  window[name]=wrapped;
 }
 wrap('renderSpatial');
 wrap('openSpatialDecorator');
 document.addEventListener('click',event=>{
  if(event.target.closest('#spatialCategoryTabs'))setTimeout(decorateCraftedChoices,0);
  if(event.target.closest('#workshopContent button'))setTimeout(decorateCraftedChoices,0);
 },true);
 document.addEventListener('DOMContentLoaded',decorateCraftedChoices,{once:true});
 const style=document.createElement('style');
 style.textContent='.eg-crafted-stock{display:block;margin-top:4px;font:10px/1.35 Arial,sans-serif;color:#657b69;letter-spacing:.01em}.spatial-choice .eg-crafted-stock{font-weight:600}.spatial-choice-main .eg-crafted-stock{padding:0 2px 2px}';
 document.head.appendChild(style);
 window.egRefreshCraftedShelf=decorateCraftedChoices;
})();