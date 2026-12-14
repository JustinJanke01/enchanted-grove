/* Step 286 — match World Map navigation to the Hearthstead map camera.
   Rebuilds only the map viewport event surface so earlier camera handlers cannot conflict. */
(function(){
 'use strict';
 const original=document.getElementById('kingdomArtWrap');
 if(!original)return;
 const viewport=original.cloneNode(false);
 while(original.firstChild)viewport.appendChild(original.firstChild);
 original.parentNode.replaceChild(viewport,original);
 const inner=viewport.querySelector('.kingdom-map-inner');
 if(!inner)return;
 const pointers=new Map();
 let scale=1,tx=0,ty=0,drag=null,pinchStart=null;
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 function apply(){inner.style.transform=`translate(${tx}px,${ty}px) scale(${scale})`;}
 function fitWorld(){
  const w=viewport.clientWidth,h=viewport.clientHeight;
  scale=clamp(Math.min(w/1536*1.55,h/1024*1.35),.34,.82);
  tx=(w-1536*scale)/2;ty=(h-1024*scale)/2;apply();
 }
 function zoomAt(next,cx=viewport.clientWidth/2,cy=viewport.clientHeight/2){
  next=clamp(next,.32,1.35);
  const wx=(cx-tx)/scale,wy=(cy-ty)/scale;
  scale=next;tx=cx-wx*scale;ty=cy-wy*scale;apply();
 }
 function zoomBy(f){zoomAt(scale*f);}
 window.resetKingdomMap=fitWorld;
 window.setKingdomZoom=v=>zoomAt(v);
 const controls=document.querySelector('#worldMapDrawer .world-map-zoom');
 if(controls){
  const buttons=controls.querySelectorAll('button');
  if(buttons[0])buttons[0].onclick=()=>zoomBy(.84);
  if(buttons[1])buttons[1].onclick=fitWorld;
  if(buttons[2])buttons[2].onclick=()=>zoomBy(1.18);
 }
 viewport.addEventListener('pointerdown',e=>{
  if(e.target.closest('.kingdom-pin')||e.target.closest('button'))return;
  viewport.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pointers.size===1)drag={x:e.clientX,y:e.clientY,tx,ty};
  if(pointers.size===2){
   const a=[...pointers.values()];
   pinchStart={distance:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y),scale};
   drag=null;
  }
 });
 viewport.addEventListener('pointermove',e=>{
  if(!pointers.has(e.pointerId))return;
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pointers.size===1&&drag){
   tx=drag.tx+(e.clientX-drag.x);ty=drag.ty+(e.clientY-drag.y);apply();
  }else if(pointers.size===2&&pinchStart){
   const a=[...pointers.values()];
   const dist=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);
   const cx=(a[0].x+a[1].x)/2-viewport.getBoundingClientRect().left;
   const cy=(a[0].y+a[1].y)/2-viewport.getBoundingClientRect().top;
   zoomAt(pinchStart.scale*dist/pinchStart.distance,cx,cy);
  }
 });
 ['pointerup','pointercancel','lostpointercapture'].forEach(type=>viewport.addEventListener(type,e=>{
  pointers.delete(e.pointerId);
  if(pointers.size<2)pinchStart=null;
  if(!pointers.size)drag=null;
 }));
 viewport.addEventListener('wheel',e=>{
  e.preventDefault();
  const rect=viewport.getBoundingClientRect();
  zoomAt(scale*(e.deltaY<0?1.12:.89),e.clientX-rect.left,e.clientY-rect.top);
 },{passive:false});
 const priorOpen=window.openWorldMap;
 window.openWorldMap=function(){
  if(typeof priorOpen==='function')priorOpen.apply(this,arguments);
  requestAnimationFrame(fitWorld);
 };
 window.addEventListener('resize',()=>{
  if(document.getElementById('worldMapDrawer')?.classList.contains('open'))fitWorld();
 });
 fitWorld();
 window.egWorldMapCamera={mode:'hearthstead-match',minZoom:.32,maxZoom:1.35,drag:true,pinch:true,wheel:true,zoomButtons:true};
})();