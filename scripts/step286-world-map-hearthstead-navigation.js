/* Step 286 — match World Map navigation and presentation to Hearthstead.
   Full-width centered map, right-side icon controls, and the same drag/pinch/wheel camera. */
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
  if(w<1||h<1)return;
  scale=Math.min(w/1536,h/1024);tx=(w-1536*scale)/2;ty=(h-1024*scale)/2;apply();
 }
 function zoomAt(next,cx=viewport.clientWidth/2,cy=viewport.clientHeight/2){
  next=clamp(next,.12,2.5);
  const wx=(cx-tx)/scale,wy=(cy-ty)/scale;
  scale=next;tx=cx-wx*scale;ty=cy-wy*scale;apply();
 }
 function zoomBy(f){zoomAt(scale*f);}
 window.resetKingdomMap=fitWorld;
 window.setKingdomZoom=v=>zoomAt(v);
 const controls=document.querySelector('#worldMapDrawer .world-map-zoom');
 if(controls){
  controls.innerHTML='<button type="button" aria-label="Zoom out">−</button><button type="button" aria-label="Reset map">⌂</button><button type="button" aria-label="Zoom in">+</button>';
  controls.querySelectorAll('button')[0].onclick=()=>zoomBy(.84);
  controls.querySelectorAll('button')[1].onclick=fitWorld;
  controls.querySelectorAll('button')[2].onclick=()=>zoomBy(1.18);
 }
 const style=document.createElement('style');
 style.id='eg-step286-hearthstead-world-map-layout';
 style.textContent=`
 #worldMapDrawer{position:fixed!important;inset:0!important;width:100vw!important;height:100dvh!important;max-width:none!important;overflow:hidden!important}
 #worldMapDrawer .world-map-head{height:58px!important;min-height:58px!important;box-sizing:border-box!important}
 #worldMapDrawer .world-map-content{position:absolute!important;inset:58px 0 0!important;width:100%!important;height:auto!important;max-width:none!important;margin:0!important;padding:12px 76px 12px 12px!important;box-sizing:border-box!important;display:flex!important;align-items:center!important;justify-content:center!important;overflow:hidden!important}
 #worldMapDrawer .kingdom-art-wrap{position:relative!important;width:min(100%,calc((100dvh - 82px)*1.5))!important;height:min(calc(100dvh - 82px),calc((100vw - 100px)/1.5))!important;max-width:none!important;max-height:none!important;min-height:0!important;aspect-ratio:3/2!important;flex:none!important;margin:auto!important;overflow:hidden!important;touch-action:none!important}
 #worldMapDrawer .kingdom-map-inner{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;transform-origin:0 0!important}
 #worldMapDrawer .kingdom-art{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;object-fit:fill!important}
 #worldMapDrawer #kingdomPins{position:absolute!important;inset:0!important;width:100%!important;height:100%!important}
 #worldMapDrawer .world-map-zoom{position:absolute!important;z-index:40!important;right:16px!important;top:50%!important;transform:translateY(-50%)!important;display:flex!important;flex-direction:column!important;align-items:center!important;gap:9px!important;padding:0!important;background:transparent!important;border:0!important}
 #worldMapDrawer .world-map-zoom button{width:42px!important;height:42px!important;border:1px solid #c6a768!important;border-radius:50%!important;background:#fff4d8!important;color:#344b36!important;font-size:21px!important;font-weight:800!important;box-shadow:0 2px 8px #17291d35!important}
 #worldMapDrawer .world-map-zoom button:nth-child(2){font-size:18px!important}
 #worldMapDrawer .map-legend{position:absolute!important;left:50%!important;bottom:8px!important;transform:translateX(-50%)!important;z-index:5!important;white-space:nowrap!important;padding:4px 10px!important;border-radius:12px!important;background:#1e392bd9!important;color:#fff2cf!important;font-size:10px!important}
 @media(max-width:700px){#worldMapDrawer .world-map-content{inset:58px 0 0!important;padding:6px 54px 28px 6px!important}#worldMapDrawer .kingdom-art-wrap{width:min(100%,calc((100dvh - 94px)*1.5))!important;height:min(calc(100dvh - 94px),calc((100vw - 66px)/1.5))!important}#worldMapDrawer .world-map-zoom{right:7px!important;gap:7px!important}#worldMapDrawer .world-map-zoom button{width:34px!important;height:34px!important;font-size:18px!important}#worldMapDrawer .map-legend{max-width:calc(100% - 70px)!important;overflow:hidden!important;text-overflow:ellipsis!important}}
 `;
 style.textContent += `
 #worldMapDrawer .world-map-content{padding:0!important;display:block!important}
 #worldMapDrawer #kingdomArtWrap{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;margin:0!important;aspect-ratio:auto!important}
 #worldMapDrawer #kingdomArtWrap .kingdom-map-inner{inset:auto!important;left:0!important;top:0!important;width:1536px!important;height:1024px!important}
 #worldMapDrawer #kingdomArtWrap .kingdom-art,#worldMapDrawer #kingdomArtWrap #kingdomPins{inset:0!important;width:1536px!important;height:1024px!important}
 #worldMapDrawer .world-map-zoom{z-index:60!important}
 `;
 document.head.appendChild(style);
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(()=>{if(document.getElementById('worldMapDrawer')?.classList.contains('open'))fitWorld();}).observe(viewport);
 viewport.addEventListener('pointerdown',e=>{
  if(e.target.closest('.kingdom-pin')||e.target.closest('button'))return;
  viewport.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pointers.size===1)drag={x:e.clientX,y:e.clientY,tx,ty};
  if(pointers.size===2){const a=[...pointers.values()];pinchStart={distance:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y),scale};drag=null;}
 });
 viewport.addEventListener('pointermove',e=>{
  if(!pointers.has(e.pointerId))return;
  pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pointers.size===1&&drag){tx=drag.tx+(e.clientX-drag.x);ty=drag.ty+(e.clientY-drag.y);apply();}
  else if(pointers.size===2&&pinchStart){const a=[...pointers.values()];const dist=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);const rect=viewport.getBoundingClientRect();const cx=(a[0].x+a[1].x)/2-rect.left;const cy=(a[0].y+a[1].y)/2-rect.top;zoomAt(pinchStart.scale*dist/pinchStart.distance,cx,cy);}
 });
 ['pointerup','pointercancel','lostpointercapture'].forEach(type=>viewport.addEventListener(type,e=>{pointers.delete(e.pointerId);if(pointers.size<2)pinchStart=null;if(!pointers.size)drag=null;}));
 viewport.addEventListener('wheel',e=>{e.preventDefault();const rect=viewport.getBoundingClientRect();zoomAt(scale*(e.deltaY<0?1.12:.89),e.clientX-rect.left,e.clientY-rect.top);},{passive:false});
 const priorOpen=window.openWorldMap;
 window.openWorldMap=function(){if(typeof priorOpen==='function')priorOpen.apply(this,arguments);requestAnimationFrame(()=>requestAnimationFrame(fitWorld));};
 window.addEventListener('resize',()=>{if(document.getElementById('worldMapDrawer')?.classList.contains('open'))fitWorld();});
 fitWorld();
 window.egWorldMapCamera={mode:'hearthstead-match',minZoom:.12,maxZoom:2.5,drag:true,pinch:true,wheel:true,zoomButtons:true,centered:true,rightSideControls:true};
})();