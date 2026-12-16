(function(){
const map=window.EGWorldMaps.get('enchanted-grove'),pins=document.getElementById('kingdomPins'),art=document.querySelector('#worldMapDrawer .kingdom-art');if(!map||!pins||!art)return;
art.src=map.art;
const ns='http://www.w3.org/2000/svg';
window.renderWorldMap=function(){
 const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 100 100');svg.setAttribute('preserveAspectRatio','none');svg.classList.add('eg-living-nav');const labels=document.createElement('div');labels.className='eg-living-labels';
 for(const loc of map.locations){const region=regions.find(r=>r.id===loc.id);if(!region)continue;const ok=isRegionUnlocked(region);const p=document.createElementNS(ns,'polygon');p.setAttribute('points',loc.points);p.setAttribute('role','button');p.setAttribute('tabindex','0');p.setAttribute('aria-label',loc.name+(ok?'':' — unlocks at level '+region.unlockLevel));p.classList.toggle('locked',!ok);const go=()=>{if(loc.id==='hearthstead'){closePanels();return;}travelToWorldRegion(loc.id)};let start=null;p.addEventListener('pointerdown',e=>{start=[e.clientX,e.clientY]});p.addEventListener('pointerup',e=>{if(start&&Math.hypot(e.clientX-start[0],e.clientY-start[1])<10)go();start=null});p.addEventListener('pointercancel',()=>{start=null});p.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}});svg.append(p);const label=document.createElement('span');label.textContent=(ok?'':'🔒 ')+loc.name+(ok?'':' · Lv. '+region.unlockLevel);label.style.left=loc.label[0]+'%';label.style.top=loc.label[1]+'%';labels.append(label);}
 pins.replaceChildren(svg,labels);
};window.renderWorldMap();
})();