/* Per-piece rotation and local perspective, in half-degree increments. */
(function(){
'use strict';
const selected=()=>typeof spatialState!=='undefined'?spatialState.items.find(o=>o.uid===spatialState.selected):null;
const signed=value=>((Number(value)||0)%360+540)%360-180;
const tilt=value=>Math.max(-15,Math.min(15,Number(value)||0));
window.egPieceTransform=item=>(item.flip?'scaleX(-1) ':'')+'rotate('+signed(item.rotation??item.rot)+'deg) skewY('+tilt(item.perspectiveAngle)+'deg)';
const applyRotation=root=>{
 if(!root||typeof spatialState==='undefined')return;
 root.querySelectorAll('.spatial-object').forEach((node,index)=>{
  const item=node.dataset.uid?spatialState.items.find(o=>o.uid===node.dataset.uid):spatialState.items[index];
  const img=node.querySelector('img');
  if(!item||!img)return;
  img.style.transform=window.egPieceTransform(item);
  img.style.transformOrigin='center center';
 });
};
const panel=document.getElementById('spatialSelectedPanel');
const controls=document.createElement('div');
controls.id='egDecorateRotationControl';
controls.className='eg-decorate-rotation';
panel.appendChild(controls);
const rows=[];
let hold=null;
function stopHold(e){
 if(!hold||(e?.pointerId!=null&&e.pointerId!==hold.id))return;
 clearTimeout(hold.timer);
 hold=null;
}
window.addEventListener('pointerup',stopHold,true);
window.addEventListener('pointercancel',stopHold,true);
window.addEventListener('blur',()=>stopHold());
document.addEventListener('visibilitychange',()=>stopHold());
controls.addEventListener('contextmenu',e=>e.preventDefault());
controls.addEventListener('dblclick',e=>e.preventDefault());
for(const [key,title,normalize] of [['rotation','Rotation',signed],['perspectiveAngle','Perspective',tilt]]){
 const row=document.createElement('div');
 row.setAttribute('role','group');
 row.setAttribute('aria-label',title);
 row.innerHTML='<strong>'+title+'</strong>';
 controls.appendChild(row);
 const value=item=>normalize(item[key]??(key==='rotation'?item.rot:0));
 const buttons=[-0.5,0,0.5].map(delta=>{
  const b=document.createElement('button');
  b.type='button';
  b.textContent=delta<0?'−':delta>0?'+':'0°';
  b.title=delta?(delta<0?'Decrease ':'Increase ')+title+' by 0.5°':'Reset '+title+' to 0°';
  b.setAttribute('aria-label',b.title);
  const adjust=()=>{
   const item=selected();if(!item)return;
   item[key]=delta?normalize(value(item)+delta):0;
   applyRotation(document.getElementById('spatialObjects'));
   sync();
   saveSpatialSilently();
  };
  let repeated=false;
  b.onclick=e=>{
   if(repeated&&e.detail!==0){repeated=false;return;}
   adjust();
  };
  if(delta){
   b.onpointerdown=e=>{
    if(e.button!==0||!e.isPrimary||b.disabled)return;
    stopHold();
    repeated=false;
    const h=hold={id:e.pointerId,item:selected()};
    b.setPointerCapture(e.pointerId);
    function tick(){
     if(hold!==h)return;
     if(b.disabled||!h.item||selected()!==h.item||!b.getClientRects().length)return stopHold();
     repeated=true;
     adjust();
     if(hold===h&&!b.disabled)h.timer=setTimeout(tick,100);
     else stopHold();
    }
    h.timer=setTimeout(tick,400);
   };
   b.onlostpointercapture=stopHold;
   b.onpointermove=e=>{
    if(!hold||hold.id!==e.pointerId)return;
    const r=b.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom){
     repeated=true;
     stopHold(e);
    }
   };
  }
  row.appendChild(b);
  return b;
 });
 rows.push(item=>{
  const v=item?value(item):0;
  buttons[1].textContent=v+'°';
  buttons[1].setAttribute('aria-label',title+' '+v+' degrees. Reset to zero');
  buttons.forEach((b,i)=>b.disabled=!item||(key==='perspectiveAngle'&&((i===0&&v<=-15)||(i===2&&v>=15))));
 });
}
function sync(){const item=selected();rows.forEach(update=>update(item));}
const originalRender=window.renderSpatial;
if(typeof originalRender==='function')window.renderSpatial=function(){
 const result=originalRender.apply(this,arguments);
 applyRotation(document.getElementById('spatialObjects'));
 sync();
 return result;
};
const originalHome=window.renderHomeSpatial;
if(typeof originalHome==='function')window.renderHomeSpatial=function(){
 const result=originalHome.apply(this,arguments);
 applyRotation(document.getElementById('roomSpatialObjects'));
 return result;
};
const oldButton=document.getElementById('egDecorateRotateButton');
if(oldButton)oldButton.remove();
const style=document.createElement('style');
style.textContent=`
#egDecorateRotationControl{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,145px),1fr));gap:6px;padding:6px 0}
#egDecorateRotationControl>div{display:grid;grid-template-columns:1fr 1.45fr 1fr;gap:2px;text-align:center}
#egDecorateRotationControl strong{grid-column:1/-1;font-size:13px}
#egDecorateRotationControl button{touch-action:manipulation;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;min-width:0;min-height:42px;padding:0;border:1px solid #beac80;border-radius:8px;background:#fff9e9;color:#304d37;font:700 20px system-ui}
#egDecorateRotationControl button:nth-child(3){font-size:13px;background:#f4ecd7;font-variant-numeric:tabular-nums}
#egDecorateRotationControl button:disabled{opacity:.45}
#egDecorateRotationControl button:active{background:#dce5cc}
`;
document.head.appendChild(style);
sync();
})();