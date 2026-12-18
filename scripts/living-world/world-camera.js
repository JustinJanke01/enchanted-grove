/* One artwork-relative camera for the six-region world map. */
(function(){
  'use strict';
  const drawer=document.getElementById('worldMapDrawer');
  const viewport=document.getElementById('kingdomArtWrap');
  if(!drawer||!viewport)return;
  let inner=viewport.querySelector('.kingdom-map-inner');
  if(!inner){
    const art=viewport.querySelector('.kingdom-art'),pins=document.getElementById('kingdomPins');
    if(!art||!pins)return;
    inner=document.createElement('div');inner.className='kingdom-map-inner';viewport.append(inner);inner.append(art,pins);
  }
  const W=1648,H=928;
  const style=document.createElement('style');style.id='eg-world-camera-layout';
  style.textContent=`
    #worldMapDrawer{position:fixed!important;inset:0!important;width:100vw!important;height:100dvh!important;max-width:none!important;overflow:hidden!important}
    #worldMapDrawer.open{display:flex!important;flex-direction:column;box-sizing:border-box;padding-bottom:var(--eg-map-hud-space,66px);overflow:hidden!important}
    #worldMapDrawer.open .world-map-head{flex:0 0 auto;position:relative!important;z-index:50!important;padding-top:max(8px,env(safe-area-inset-top));min-height:0}
    #worldMapDrawer.open .world-map-content{display:block!important;position:relative!important;inset:auto!important;flex:1 1 auto;min-height:0!important;height:auto!important;width:100%!important;max-width:none!important;padding:0!important;margin:0!important;overflow:hidden!important}
    #worldMapDrawer #kingdomArtWrap{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;max-height:none!important;min-height:0!important;aspect-ratio:auto!important;margin:0!important;touch-action:none!important;overscroll-behavior:none;cursor:grab;background:radial-gradient(ellipse at center,#45654b,#203b2c)!important}
    #worldMapDrawer #kingdomArtWrap.panning{cursor:grabbing}
    #worldMapDrawer #kingdomArtWrap .kingdom-map-inner,#worldMapDrawer #kingdomArtWrap .kingdom-art,#worldMapDrawer #kingdomArtWrap #kingdomPins{width:1648px!important;height:928px!important;max-width:none!important;max-height:none!important}
    #worldMapDrawer .kingdom-map-inner{inset:auto!important;left:0!important;top:0!important;transform-origin:0 0!important;transition:none!important}
    #worldMapDrawer #kingdomArtWrap.eg-camera-managed:not(.eg-camera-ready) .kingdom-map-inner{visibility:hidden!important}
    #worldMapDrawer .kingdom-art{object-fit:fill!important;pointer-events:none!important;user-select:none;-webkit-user-drag:none}
    #worldMapDrawer.open .world-map-zoom{position:absolute!important;z-index:60!important;right:10px!important;top:10px!important;gap:5px!important;background:#263f31ed!important;border:1px solid #b99b60!important;border-radius:12px!important;padding:5px!important;box-shadow:0 3px 12px #15271955!important}
    #worldMapDrawer.open .world-map-zoom button{width:34px;height:34px}
    #worldMapDrawer.open .world-map-zoom button:disabled{opacity:.45;cursor:default}
    #worldMapDrawer.open .world-map-zoom span{min-width:40px}
    #worldMapDrawer.open .map-legend{display:none!important}
  `;document.head.appendChild(style);
  viewport.classList.add('eg-camera-managed');
  let controls=drawer.querySelector('.world-map-zoom');
  if(!controls){controls=document.createElement('div');controls.className='world-map-zoom';controls.innerHTML='<button type="button" aria-label="Zoom out">−</button><span id="kingdomZoomReadout"></span><button type="button" aria-label="Reset map">⌂</button><button type="button" aria-label="Zoom in">+</button>';viewport.parentElement.append(controls);}
  const buttons=Array.from(controls.querySelectorAll('button'));
  const readout=document.getElementById('kingdomZoomReadout');
  const pointers=new Map();
  let scale=1,tx=0,ty=0,drag=null,pinch=null,gesture=false,initialized=false,atDefault=true,frame=0,oldW=0,oldH=0,retries=0;
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  function dimensions(){return {w:viewport.clientWidth,h:viewport.clientHeight};}
  function minZoom(w,h){return Math.max(.08,Math.min(w/W,h/H)*.88);}
  function maxZoom(w,h){return Math.max(2.5,Math.max(w/W,h/H)*2.7);}
  // Unlike the former strict fit-to-screen clamp, these limits allow every
  // artwork edge to travel toward the center, even at overview zoom.
  // At least 40% of the viewport (or the smaller map itself) stays visible.
  function bound(p,v,n){return clamp(p,v*.40-n,v*.60);}
  function apply(){
    const {w,h}=dimensions();if(!(w>0&&h>0))return;
    if(![scale,tx,ty].every(Number.isFinite)){reset();return;}
    scale=clamp(scale,minZoom(w,h),maxZoom(w,h));
    tx=egBoundCameraAxis(tx,w,W*scale);ty=egBoundCameraAxis(ty,h,H*scale);
    inner.style.setProperty('transform','translate3d('+tx+'px,'+ty+'px,0) scale('+scale+')','important');
    window.kingdomZoom=scale;window.kingdomPanX=tx;window.kingdomPanY=ty;
    if(readout)readout.textContent=Math.round(scale/Math.min(w/W,h/H)*100)+'%';
    if(buttons[0])buttons[0].disabled=scale<=minZoom(w,h)+.00001;
    if(buttons[2])buttons[2].disabled=scale>=maxZoom(w,h)-.00001;
    oldW=w;oldH=h;viewport.classList.add('eg-camera-ready');
  }
  function reset(){
    const {w,h}=dimensions();if(!(w>0&&h>0))return;
    // One wider overview for every entry and Home/reset; remain above contain-fit.
    atDefault=true;
    const cover=Math.max(w/W,h/H),fit=Math.min(w/W,h/H);
    scale=Math.max(cover*.70,fit*1.04);
    // Hearthstead is the map's central landmark; retain the relaxed default.
    tx=w/2-W*.5112*scale;ty=h/2-H*.49*scale;initialized=true;apply();
  }
  function zoomAt(next,cx,cy){
    const {w,h}=dimensions();if(!(w>0&&h>0)||!Number.isFinite(next))return;
    if(!initialized)reset();
    atDefault=false;
    const anchorX=Number.isFinite(cx)?cx:w/2,anchorY=Number.isFinite(cy)?cy:h/2;
    const worldX=(anchorX-tx)/scale,worldY=(anchorY-ty)/scale;
    scale=clamp(next,minZoom(w,h),maxZoom(w,h));
    tx=anchorX-worldX*scale;ty=anchorY-worldY*scale;apply();
  }
  window.resetKingdomMap=reset;window.setKingdomZoom=v=>zoomAt(v);
  if(buttons[0])buttons[0].onclick=()=>zoomAt(scale/1.2);
  if(buttons[1])buttons[1].onclick=reset;
  if(buttons[2])buttons[2].onclick=()=>zoomAt(scale*1.2);
  function local(e){const r=viewport.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top};}
  function capture(id){try{if(!viewport.hasPointerCapture(id))viewport.setPointerCapture(id);}catch(_){}}
  function startPinch(){
    const [a,b]=Array.from(pointers.values());if(!a||!b)return;
    const x=(a.x+b.x)/2,y=(a.y+b.y)/2;
    pinch={distance:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y)),scale,worldX:(x-tx)/scale,worldY:(y-ty)/scale};
    atDefault=false;gesture=true;for(const id of pointers.keys())capture(id);viewport.classList.add('panning');
  }
  viewport.addEventListener('pointerdown',e=>{
    if(e.pointerType==='mouse'&&e.button!==0)return;
    if(e.target.closest('button')||pointers.size>=2)return;
    const p=local(e);pointers.set(e.pointerId,p);
    if(pointers.size===1){gesture=false;drag={x:p.x,y:p.y,tx,ty};if(!e.target.closest('.eg-living-nav polygon'))capture(e.pointerId);}
    else startPinch();
  });
  viewport.addEventListener('pointermove',e=>{
    if(!pointers.has(e.pointerId))return;
    const p=local(e);pointers.set(e.pointerId,p);
    if(pointers.size===2&&pinch){
      const [a,b]=Array.from(pointers.values()),dist=Math.hypot(a.x-b.x,a.y-b.y);
      const {w,h}=dimensions();if(dist<5)return;
      scale=clamp(pinch.scale*dist/pinch.distance,minZoom(w,h),maxZoom(w,h));
      tx=(a.x+b.x)/2-pinch.worldX*scale;ty=(a.y+b.y)/2-pinch.worldY*scale;apply();e.preventDefault();return;
    }
    if(pointers.size===1&&drag){
      const dx=p.x-drag.x,dy=p.y-drag.y;
      if(!gesture&&Math.hypot(dx,dy)<7)return;
      if(!gesture){atDefault=false;gesture=true;capture(e.pointerId);viewport.classList.add('panning');}
      tx=drag.tx+dx;ty=drag.ty+dy;apply();
      // Rebase after clamping so reversing direction moves immediately.
      drag={x:p.x,y:p.y,tx,ty};e.preventDefault();
    }
  },{passive:false});
  function end(e){
    if(!pointers.has(e.pointerId))return;
    // A released finger after a drag or pinch must never activate a region.
    if(gesture&&e.type==='pointerup'){e.preventDefault();e.stopPropagation();}
    pointers.delete(e.pointerId);pinch=null;
    if(pointers.size===1){const p=Array.from(pointers.values())[0];drag={x:p.x,y:p.y,tx,ty};}
    else {drag=null;gesture=false;viewport.classList.remove('panning');}
  }
  document.addEventListener('pointerup',end,true);
  document.addEventListener('pointercancel',end,true);
  viewport.addEventListener('lostpointercapture',e=>{if(e.target===viewport&&pointers.has(e.pointerId)&&!viewport.hasPointerCapture(e.pointerId))end(e);});
  viewport.addEventListener('wheel',e=>{
    if(!drawer.classList.contains('open'))return;
    e.preventDefault();const p=local(e);
    const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?viewport.clientHeight:1);
    zoomAt(scale*Math.exp(clamp(-delta*.0015,-.25,.25)),p.x,p.y);
  },{passive:false});
  function resize(){
    if(!drawer.classList.contains('open'))return;
    const {w,h}=dimensions();
    if(!(w>0&&h>0)){if(retries++<20)schedule();return;}
    retries=0;
    if(!initialized||(atDefault&&(w!==oldW||h!==oldH))){reset();return;}
    if(w===oldW&&h===oldH)return;
    const worldX=(oldW/2-tx)/scale,worldY=(oldH/2-ty)/scale;
    // Resizing or rotating the device preserves the viewed location.
    scale=clamp(scale,minZoom(w,h),maxZoom(w,h));tx=w/2-worldX*scale;ty=h/2-worldY*scale;apply();
  }
  function schedule(){cancelAnimationFrame(frame);frame=requestAnimationFrame(resize);}
  function beginEntry(){
    pointers.clear();pinch=drag=null;gesture=false;initialized=false;atDefault=true;retries=0;
    viewport.classList.remove('panning','eg-camera-ready');
    // Force layout once after the drawer opens, then track subsequent HUD/safe-area
    // size changes until the user deliberately moves the camera.
    schedule();
  }
  let open=drawer.classList.contains('open');
  // The actual Hearthstead navigation calls this after rendering the map. A class
  // observer remains as the fallback for other routes that open the drawer.
  window.egWorldMapCamera={open(){open=true;beginEntry();},reset};
  new MutationObserver(()=>{
    const now=drawer.classList.contains('open');if(now===open)return;open=now;
    if(now)beginEntry();
    else {pointers.clear();pinch=drag=null;gesture=false;initialized=false;atDefault=true;viewport.classList.remove('panning','eg-camera-ready');}
  }).observe(drawer,{attributes:true,attributeFilter:['class']});
  if(typeof ResizeObserver!=='undefined')new ResizeObserver(schedule).observe(viewport);
  window.addEventListener('resize',schedule);window.addEventListener('pageshow',schedule);
  if(open)beginEntry();
})();
