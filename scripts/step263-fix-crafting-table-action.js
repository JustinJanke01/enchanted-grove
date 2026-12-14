/* Step 263 — route the Workshop table button through the actual Craft-tab selector.
   Step 120's openWorkshop('craft') opens the room scene, not the drawer; calling it
   from the table therefore only re-opened the scene. selectWorkshopTab is the
   existing drawer/tab entry point installed by the recipe workshop. */
(function(){
 'use strict';
 const scene=document.getElementById('egWorkshopScene');
 function openCraftTab(){
  const drawer=document.getElementById('workshopDrawer');
  // Keep the room visible as the backdrop while opening the real Craft tab.
  if(scene){scene.classList.add('open');scene.setAttribute('aria-hidden','false');}
  if(typeof window.selectWorkshopTab==='function'){
   window.selectWorkshopTab('craft');
  }else if(typeof window.openWorkshop==='function'){
   // Fallback: open the drawer directly rather than calling openWorkshop('craft'),
   // whose legacy meaning is to open the room scene.
   if(drawer)drawer.classList.add('open');
   if(typeof window.renderWorkshop==='function')window.renderWorkshop('craft');
  }
  if(drawer){
   drawer.classList.add('open');
   drawer.style.zIndex='10030';
   drawer.setAttribute('aria-hidden','false');
  }
  if(typeof window.egCrossLine==='function')window.egCrossLine('regional');
  else if(typeof window.renderWorkshop==='function')window.renderWorkshop('craft');
  document.body.style.overflow='hidden';
 }
 window.egEnterCraftingMenu=openCraftTab;
 const table=document.querySelector('#egWorkshopScene .eg-workshop-table-link');
 if(table){table.onclick=null;table.addEventListener('click',function(e){e.preventDefault();e.stopImmediatePropagation();openCraftTab();},true);}
})();
