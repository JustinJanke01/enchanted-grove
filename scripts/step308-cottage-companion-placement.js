/* Step 308 — place each unlocked companion once in the cottage Decorate editor.
   Uses existing pixel character assets and a gentle idle motion; no roster changes. */
(function(){
 'use strict';
 const companions=[
  ['pip','Pip'],['fern','Fern'],['clover','Clover'],
  ['brook','Brook'],['tansy','Tansy'],['marigold','Marigold']
 ];
 const prefix='eg-companion-';
 const known=id=>id==='pip'||!!(typeof egWorld!=='undefined'&&egWorld?.creatures?.[id]?.welcomed)||
  (typeof egCreatureKnown==='function'&&!!egCreatureKnown(id));
 const placed=id=>typeof spatialState!=='undefined'&&spatialState.items.some(o=>o.id===prefix+id);
 function register(){
  if(typeof spatialDefs==='undefined')return;
  companions.forEach(([id,name])=>{
   spatialDefs[prefix+id]={name,asset:'characters/pixel/'+id+'-pixel.png',
    type:'companion',w:1.5,h:1.7,x:50,y:65};
  });
  if(typeof spatialCategoryGroups!=='undefined'&&!spatialCategoryGroups.some(g=>g.id==='companions'))
   spatialCategoryGroups.unshift({id:'companions',label:'🐾 Companions',types:['companion']});
 }
 window.egPlaceCottageCompanion=function(id){
  if(!companions.some(c=>c[0]===id)||!known(id)){showToast('Meet this companion first.');return;}
  if(placed(id)){showToast('This companion is already in your cottage. Move or remove them to place them again.');return;}
  if(typeof spatialState==='undefined')return;
  const uid='companion-'+id+'-'+Date.now();
  spatialState.items.push({uid,id:prefix+id,x:50,y:66,scale:1.25,flip:false,rotation:0});
  spatialState.selected=uid;
  if(typeof saveSpatialSilently==='function')saveSpatialSilently();
  if(typeof renderSpatial==='function')renderSpatial();
 };
 register();
 const previousRender=window.renderSpatial;
 if(typeof previousRender==='function')window.renderSpatial=function(){
  register();
  const result=previousRender.apply(this,arguments);
  if(typeof spatialActiveCategory==='undefined'||spatialActiveCategory!=='companions')return result;
  const cat=document.getElementById('spatialCatalog');
  if(cat){
   const available=companions.filter(([id])=>known(id));
   cat.innerHTML=available.length?available.map(([id,name])=>
    '<button type="button" '+(placed(id)?'disabled title="Already placed"':'onclick="egPlaceCottageCompanion(\''+id+'\')"')+
    '><img src="assets/characters/pixel/'+id+'-pixel.png" alt="" style="width:42px;height:42px;object-fit:contain;image-rendering:pixelated;vertical-align:middle"> ＋ '+name+(placed(id)?' <small>Already in cottage</small>':' <small>Place animated companion</small>')+'</button>').join('')
    :'<p>Meet companions in the regions to invite them into your cottage.</p>';
  }
  return result;
 };
 // The category handler must call the current renderer, not a closed-over older renderer.
 const previousCategory=window.setSpatialCategory;
 window.setSpatialCategory=function(id){
  if(id==='companions'){
   register();
   spatialActiveCategory=id;
   return window.renderSpatial();
  }
  return previousCategory?.apply(this,arguments);
 };
 // Refresh unlocked availability each time Decorate opens, even after later renderer wrappers.
 const previousOpen=window.openSpatialDecorator;
 if(typeof previousOpen==='function')window.openSpatialDecorator=function(){
  const result=previousOpen.apply(this,arguments);register();window.renderSpatial();return result;
 };
 const style=document.createElement('style');
 style.id='eg-cottage-companion-idle';
 style.textContent=`
 #spatialCategoryTabs button[onclick*="companions"]{background:#e5efe1!important;color:#305b40!important;border:2px solid #80a88a!important;font-weight:800!important;box-shadow:0 2px 8px rgba(47,92,62,.13)!important;margin-right:8px!important}
 #spatialCategoryTabs button[onclick*="companions"]:hover{background:#d3e8d1!important}
 #spatialCategoryTabs button[onclick*="companions"].active{background:#477852!important;color:#fffdf3!important;border-color:#315c3c!important}
 .spatial-object[data-type="companion"] img{image-rendering:pixelated!important;animation:egCottageCompanionIdle 2.8s ease-in-out infinite;transform-origin:center bottom}
 .spatial-object[data-type="companion"]{background:transparent!important;box-shadow:none!important}
 #spatialCatalog button:disabled{opacity:.5;cursor:default}
 @keyframes egCottageCompanionIdle{0%,100%{translate:0 0}50%{translate:0 -4px}}
 @media(prefers-reduced-motion:reduce){.spatial-object[data-type="companion"] img{animation:none}}
 `;
 document.head.appendChild(style);
})();