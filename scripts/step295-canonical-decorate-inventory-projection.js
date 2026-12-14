/* Step 295 — canonical Decorate inventory projection.
   Read-only bridge between the canonical decoration catalog and the existing
   ownership/placement save. It does not rewrite inventory or placement state. */
(function(){
 'use strict';
 const canonical=window.egCanonicalDecorationById||{};
 const master=window.egCanonicalDecorationCatalog||[];
 const legacy=Array.isArray(window.decorCatalog)?window.decorCatalog:[];
 const owned=window.groveItems&&Array.isArray(window.groveItems.crafted)?window.groveItems.crafted:[];
 const stored=window.groveItems&&Array.isArray(window.groveItems.stored)?window.groveItems.stored:[];
 const placed=window.groveItems&&Array.isArray(window.groveItems.placed)?window.groveItems.placed:[];
 const spatial=window.spatialDefs||{};
 const firstById=new Map(legacy.filter(x=>x&&x.id).map(x=>[x.id,x]));
 const unique=arr=>[...new Set(arr)];
 const categoryFor=item=>{
  const kind=String(item?.classification?.kind||item?.kind||item?.classification?.type||'other').toLowerCase();
  if(/seat|chair|sofa|bench|stool|daybed/.test(kind))return 'Seating';
  if(/table|desk|workspace/.test(kind))return 'Tables & Workspaces';
  if(/storage|cabinet|bookcase|shelf|wardrobe|armoire|case|chest/.test(kind))return 'Cabinets & Storage';
  if(/light|lamp|lantern|sconce|chandelier/.test(kind))return 'Lighting';
  if(/rug|carpet|mat/.test(kind))return 'Rugs & Textiles';
  if(/wall|mirror|art|picture|wreath|chime|screen/.test(kind))return 'Wall & Hanging';
  if(/plant|garden|fountain|planter|arch/.test(kind))return 'Garden';
  if(/decoration|decor|magical|accent|keepsake/.test(kind))return 'Decorations & Accents';
  return 'Other Furnishings';
 };
 const sourceFor=item=>{
  if(item?.commerce?.shopIds?.length||item?.sources?.includes('market'))return 'Marketplace';
  if(item?.recipe)return 'Workshop';
  if(item?.sources?.includes('legacy-regional-collection'))return 'Legacy Collection';
  return 'Collection';
 };
 const ids=unique([...owned,...stored,...placed]);
 const items=ids.map(id=>{
  const item=canonical[id]||null;
  const legacyItem=firstById.get(id)||null;
  const placement=spatial[id]||null;
  const ownership=owned.includes(id);
  const inStorage=stored.includes(id);
  const inRoom=placed.includes(id);
  return {
   id,
   name:item?.name||legacyItem?.name||legacyItem?.title||id,
   description:item?.description||legacyItem?.desc||legacyItem?.description||'',
   icon:item?.icon||legacyItem?.icon||'✧',
   artwork:item?.artwork?.asset||legacyItem?.asset||null,
   artworkStatus:item?.artwork?.sourceStatus||'not-in-canonical-model',
   category:categoryFor(item||legacyItem),
   source:sourceFor(item),
   region:item?.classification?.region||legacyItem?.region||null,
   kind:item?.classification?.kind||legacyItem?.kind||legacyItem?.type||null,
   ownership:{owned:ownership,stored:inStorage,placed:inRoom},
   placement:{supported:!!placement,type:placement?.type||null,width:placement?.w??null,height:placement?.h??null},
   canonical:!!item
  };
 });
 const missing=items.filter(x=>!x.canonical).map(x=>x.id);
 const noArtwork=items.filter(x=>!x.artwork).map(x=>x.id);
 const duplicateIds=arr=>{const seen=new Set(),dupes=new Set();arr.forEach(id=>{if(seen.has(id))dupes.add(id);seen.add(id)});return [...dupes];};
 const report={
  version:1,readOnly:true,generatedAt:new Date().toISOString(),
  totals:{canonicalItems:master.length,ownedIds:owned.length,uniqueInventoryItems:items.length,storedIds:stored.length,placedIds:placed.length,missingCanonicalRecords:missing.length,missingArtwork:noArtwork.length,itemsWithPlacement:items.filter(x=>x.placement.supported).length},
  checks:{allOwnedItemsMapped:missing.length===0,allInventoryArtworkAssigned:noArtwork.length===0},
  issues:{missingCanonicalRecords:missing,missingArtwork:noArtwork,duplicateOwnedIds:duplicateIds(owned),duplicateStoredIds:duplicateIds(stored),duplicatePlacedIds:duplicateIds(placed)},
  categories:[...new Set(items.map(x=>x.category))].sort(),
  items
 };
 window.egDecorateInventoryProjection=items;
 window.egDecorateInventoryById=Object.fromEntries(items.map(x=>[x.id,x]));
 window.egDecorateInventoryAudit=report;
 console.info('[Enchanted Grove] Read-only Decorate inventory projection prepared.',report.totals);
})();