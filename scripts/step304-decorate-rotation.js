/* Decorate rotation: clockwise quarter turns, persisted with existing spatial item save. */
(function(){
'use strict';
const selected=()=>typeof spatialState!=='undefined'?spatialState.items.find(o=>o.uid===spatialState.selected):null;
const applyRotation=(root)=>{
 if(!root||typeof spatialState==='undefined')return;
 root.querySelectorAll('.spatial-object').forEach((node,index)=>{
  const item=node.dataset.uid?spatialState.items.find(o=>o.uid===node.dataset.uid):spatialState.items[index];
  const img=node.querySelector('img');
  if(!item||!img)return;
  const angle=((Number(item.rotation)||0)%360+360)%360;
  img.style.transform=(item.flip?'scaleX(-1) ':'')+'rotate('+angle+'deg)';
  img.style.transformOrigin='center center';
 });
};
const originalRender=window.renderSpatial;
if(typeof originalRender==='function')window.renderSpatial=function(){
 const result=originalRender.apply(this,arguments);
 applyRotation(document.getElementById('spatialObjects'));
 return result;
};
const originalHome=window.renderHomeSpatial;
if(typeof originalHome==='function')window.renderHomeSpatial=function(){
 const result=originalHome.apply(this,arguments);
 applyRotation(document.getElementById('roomSpatialObjects'));
 return result;
};
window.rotateDecorateItem=function(){
 const item=selected();
 if(!item){if(typeof showToast==='function')showToast('Select a furnishing first.');return;}
 item.rotation=((Number(item.rotation)||0)+90)%360;
 if(typeof renderSpatial==='function')renderSpatial();
 if(typeof renderHomeSpatial==='function')renderHomeSpatial();
 if(typeof saveSpatialSilently==='function')saveSpatialSilently();
};
const panel=document.querySelector('#spatialDecor .spatial-actions');
if(panel&&!document.getElementById('egDecorateRotateButton')){
 const btn=document.createElement('button');
 btn.type='button';btn.id='egDecorateRotateButton';
 btn.textContent='⟳ Rotate 90°';
 btn.setAttribute('aria-label','Rotate selected furnishing 90 degrees clockwise');
 btn.addEventListener('click',window.rotateDecorateItem);
 panel.insertBefore(btn,panel.firstChild);
}
})();
