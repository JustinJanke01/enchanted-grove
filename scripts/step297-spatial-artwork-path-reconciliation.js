/* Step 297 — resolve spatial decoration artwork from the verified asset manifest.
   This repairs paths only when a filename maps to exactly one manifest asset.
   It does not change saved room layouts, ownership, placement, or the Decorate UI. */
(function(){
 'use strict';
 const files=Array.isArray(window.egDecorationArtworkManifest)?window.egDecorationArtworkManifest:[];
 const byName=new Map();
 files.forEach(file=>{
  const name=String(file?.name||file?.path?.split('/').pop()||'').toLowerCase();
  if(!name)return;
  if(!byName.has(name))byName.set(name,[]);
  byName.get(name).push(file.path);
 });
 const defs=typeof spatialDefs!=='undefined'?spatialDefs:(window.spatialDefs||{});
 const changed=[];
 const ambiguous=[];
 const unresolved=[];
 Object.entries(defs).forEach(([id,def])=>{
  if(!def||!def.asset)return;
  const raw=String(def.asset).replace(/^assets\//,'').replace(/^\/+/, '');
  const filename=raw.split('/').pop().toLowerCase();
  const exact=files.find(file=>file.path===raw);
  if(exact)return;
  const candidates=byName.get(filename)||[];
  if(candidates.length===1){
   const before=def.asset;
   def.asset=candidates[0];
   changed.push({id,before,after:def.asset});
  }else if(candidates.length>1){
   ambiguous.push({id,asset:def.asset,candidates});
  }else{
   unresolved.push({id,asset:def.asset});
  }
 });
 window.egSpatialArtworkPathAudit={
  version:1,readOnlyForPlayerData:true,generatedAt:new Date().toISOString(),
  manifestFiles:files.length,corrected:changed.length,ambiguous:ambiguous.length,unresolved:unresolved.length,
  correctedItems:changed,ambiguousItems:ambiguous,unresolvedItems:unresolved
 };
 if(changed.length&&typeof window.renderSpatial==='function')window.renderSpatial();
 console.info('[Enchanted Grove] Spatial artwork paths reconciled against verified manifest.',window.egSpatialArtworkPathAudit);
})();