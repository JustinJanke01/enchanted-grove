/* Step 257 — restore the Decorate depth-layer control after later renderer overrides. */
(function(){
  if(typeof spatialState==='undefined'||typeof spatialDefs==='undefined')return;
  const clampLayer=value=>Math.max(1,Math.min(3,Number(value)||2));
  function ensureControl(){
    const panel=document.getElementById('spatialSelectedPanel');
    if(!panel)return null;
    let select=document.getElementById('spatialLayerSelect');
    if(!select){
      const wrap=document.createElement('label');
      wrap.className='spatial-layer-control';wrap.htmlFor='spatialLayerSelect';
      wrap.innerHTML='<span>Depth layer</span><select id="spatialLayerSelect" aria-label="Furniture depth layer"><option value="1">Layer 1 · Front</option><option value="2">Layer 2 · Middle</option><option value="3">Layer 3 · Back</option></select>';
      const anchor=document.getElementById('spatialFootprint');
      (anchor&&anchor.parentElement===panel?anchor:panel).insertAdjacentElement(anchor&&anchor.parentElement===panel?'afterend':'beforeend',wrap);
      select=wrap.querySelector('select');
    }
    return select;
  }
  function applyDepth(root){
    if(!root)return;
    root.querySelectorAll('.spatial-object[data-uid]').forEach(node=>{
      const item=spatialState.items.find(x=>x.uid===node.dataset.uid);if(!item)return;
      if(!Number.isFinite(Number(item.layer)))item.layer=2;
      const type=spatialDefs[item.id]?.type;
      // Front is highest; back is lowest. Rugs remain behind other furnishings.
      node.style.zIndex=String((4-clampLayer(item.layer))*20+(type==='rug'?-1:0));
    });
  }
  function syncControl(){
    const select=ensureControl();
    const selected=spatialState.items.find(x=>x.uid===spatialState.selected);
    if(select){select.value=selected?String(clampLayer(selected.layer)):'2';select.disabled=!selected;}
    applyDepth(document.getElementById('spatialObjects'));
  }
  document.addEventListener('change',event=>{
    if(event.target?.id!=='spatialLayerSelect')return;
    const item=spatialState.items.find(x=>x.uid===spatialState.selected);if(!item)return;
    item.layer=clampLayer(event.target.value);
    if(typeof saveSpatialSilently==='function')saveSpatialSilently();
    if(typeof window.renderSpatial==='function')window.renderSpatial();
  });
  const priorRender=window.renderSpatial;
  if(typeof priorRender==='function'&&!priorRender.__step257DepthLayers){
    const wrapped=function(){
      const result=priorRender.apply(this,arguments);
      spatialState.items.forEach(item=>{if(!Number.isFinite(Number(item.layer)))item.layer=2;});
      syncControl();
      return result;
    };
    wrapped.__step257DepthLayers=true;
    window.renderSpatial=wrapped;
  }
  const priorHome=window.renderHomeSpatial;
  if(typeof priorHome==='function'&&!priorHome.__step257DepthLayers){
    const wrappedHome=function(){const result=priorHome.apply(this,arguments);applyDepth(document.getElementById('roomSpatialObjects'));return result;};
    wrappedHome.__step257DepthLayers=true;window.renderHomeSpatial=wrappedHome;
  }
  spatialState.items.forEach(item=>{if(!Number.isFinite(Number(item.layer)))item.layer=2;});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',syncControl,{once:true});else syncControl();
  window.egRestoreDecorDepthLayers=syncControl;
})();
