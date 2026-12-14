/* Step 289 — read-only decoration reconciliation report.
   Joins the master catalog, artwork manifest, and placement definitions.
   This script reports issues only; it does not repair or mutate game data. */
(function(){
 'use strict';
 const catalog=window.egDecorationMasterCatalog||[];
 const art=window.egDecorationArtworkAudit||{rows:[],unusedFiles:[]};
 const artById=new Map((art.rows||[]).map(row=>[row.id,row]));
 const defs=window.spatialDefs||{};
 const needsPlacement=item=>item.sources.includes('cross-region-recipe')||
  (item.sources.includes('moonpetal-recipe')&&item.kind==='decoration')||
  (item.sources.includes('decor-catalog')&&item.kind==='decoration');
 const rows=catalog.map(item=>{
  const artwork=artById.get(item.id)||null,placement=defs[item.id]||null;
  const placementValid=!!(placement&&Number(placement.w)>0&&Number(placement.h)>0);
  const artworkStatus=artwork?.status||(item.asset?'not-audited':'no-artwork-reference');
  const flags=[];
  if(!item.asset)flags.push('missing-artwork-reference');
  if(artworkStatus==='file-not-found')flags.push('artwork-file-not-found');
  if(artworkStatus==='ambiguous-filename')flags.push('ambiguous-artwork-filename');
  if(artworkStatus==='path-needs-normalizing')flags.push('artwork-path-needs-normalizing');
  if(needsPlacement(item)&&!placementValid)flags.push('missing-or-invalid-placement');
  return {id:item.id,name:item.name,sources:item.sources,shopIds:item.shopIds,recipeLine:item.recipeLine,asset:item.asset||null,artworkStatus,actualArtworkPath:artwork?.actualPath||null,placement:placementValid,placementType:placement?.type||item.type||item.kind||null,placementWidth:placement?.w??null,placementHeight:placement?.h??null,flags};
 });
 const flagged=rows.filter(row=>row.flags.length);
 const byFlag=flag=>rows.filter(row=>row.flags.includes(flag)).map(row=>row.id);
 const report={
  version:1,readOnly:true,generatedAt:new Date().toISOString(),
  totals:{catalogItems:rows.length,fullyClear:rows.filter(row=>!row.flags.length).length,needsReview:flagged.length,withPlacement:rows.filter(row=>row.placement).length,withoutRequiredPlacement:byFlag('missing-or-invalid-placement').length,missingArtworkReference:byFlag('missing-artwork-reference').length,artworkFileNotFound:byFlag('artwork-file-not-found').length,ambiguousArtwork:byFlag('ambiguous-artwork-filename').length,artworkPathsToNormalize:byFlag('artwork-path-needs-normalizing').length,unreferencedImageFiles:(art.unusedFiles||[]).length},
  issues:{missingArtworkReference:byFlag('missing-artwork-reference'),artworkFileNotFound:byFlag('artwork-file-not-found'),ambiguousArtwork:byFlag('ambiguous-artwork-filename'),artworkPathsToNormalize:byFlag('artwork-path-needs-normalizing'),missingOrInvalidPlacement:byFlag('missing-or-invalid-placement'),unreferencedImageFiles:art.unusedFiles||[]},
  rows
 };
 window.egDecorationReconciliationReport=report;
 console.info('[Enchanted Grove] Read-only decoration reconciliation complete.',report.totals);
})();