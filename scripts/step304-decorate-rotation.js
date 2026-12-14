/* Decorate rotation slider: free 0–360 degree rotation, saved with spatial items. */
(function(){
'use strict';
const selected=()=>typeof spatialState!=='undefined'?spatialState.items.find(o=>o.uid===spatialState.selected):null;
const normalize=value=>((Number(value)||0)%360+360)%360;
const applyRotation=root=>{
 if(!root||typeof spatialState==='undefined')return;
 root.querySelectorAll('.spatial-object').forEach((node,index)=>{
  const item=node.dataset.uid?spatialState.items.find(o=>o.uid===node.dataset.uid):spatialState.items[index];
  const img=node.querySelector('img');
  if(!item||!img)return;
  img.style.transform=(item.flip?'scaleX(-1) ':'')+'rotate('+normalize(item.rotation)+'deg)';
  img.style.transformOrigin='center center';
 });
};
const slider=document.createElement('div');
slider.id='egDecorateRotationControl';
slider.className='eg-decorate-rotation';
slider.innerHTML='<label for="egDecorateRotationSlider">Rotation <output id="egDecorateRotationValue">0°</output></label><input type="range" id="egDecorateRotationSlider" min="0" max="360" step="1" value="0" aria-label="Rotate selected furniture"><small>Drag to rotate the selected furnishing.</small>';
const panel=document.querySelector('#spatialDecor .spatial-size-readout')?.parentElement||document.querySelector('#spatialDecor .spatial-actions')?.parentElement;
if(panel)panel.appendChild(slider);
const input=slider.querySelector('input');
const output=slider.querySelector('output');
function sync(){
 const item=selected();
 input.disabled=!item;
 input.value=item?normalize(item.rotation):0;
 output.textContent=item?Math.round(normalize(item.rotation))+'°':'Select item';
}
input.addEventListener('input',()=>{
 const item=selected();if(!item)return;
 item.rotation=Number(input.value)%360;
 output.textContent=item.rotation+'°';
 applyRotation(document.getElementById('spatialObjects'));
 applyRotation(document.getElementById('roomSpatialObjects'));
});
input.addEventListener('change',()=>{
 // The editor may rebuild its sprite DOM when the range pointer is released.
 // Reapply the saved rotation to the newly rendered nodes immediately.
 if(typeof saveSpatialSilently==='function')saveSpatialSilently();
 if(typeof renderSpatial==='function')renderSpatial();
 if(typeof renderHomeSpatial==='function')renderHomeSpatial();
 applyRotation(document.getElementById('spatialObjects'));
 applyRotation(document.getElementById('roomSpatialObjects'));
});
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
style.textContent='.eg-decorate-rotation{padding:9px 0;display:grid;gap:5px}.eg-decorate-rotation label{display:flex;justify-content:space-between;gap:8px;font-weight:700;font-size:12px}.eg-decorate-rotation input{width:100%;accent-color:#65834d;cursor:pointer}.eg-decorate-rotation small{font-size:10px;color:#6b6658}';
document.head.appendChild(style);
sync();
})();