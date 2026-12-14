/* Step 298 — connect the full recipe collection to the existing room decorator.
   Ensures all 60 regional blends and 12 Gemstone Wonders have placement definitions
   and appear in the existing Crafted catalog when owned. No player save is rewritten. */
(function(){
 'use strict';
 const recipes=Array.isArray(window.egCrossRegionRecipeCatalog)?window.egCrossRegionRecipeCatalog:[];
 const decor=typeof decorCatalog!=='undefined'&&Array.isArray(decorCatalog)?decorCatalog:[];
 const defs=typeof spatialDefs!=='undefined'?spatialDefs:(window.spatialDefs||{});
 const manifest=Array.isArray(window.egDecorationArtworkManifest)?window.egDecorationArtworkManifest:[];
 const filesByName=new Map();
 manifest.forEach(file=>{
  const name=String(file?.name||file?.path?.split('/').pop()||'').toLowerCase();
  if(!name)return;
  if(!filesByName.has(name))filesByName.set(name,[]);
  filesByName.get(name).push(file.path);
 });
 const typeFor=kind=>{
  const k=String(kind||'accent').toLowerCase();
  const map={seating:'chair',chair:'chair',sofa:'sofa',ottoman:'ottoman',bench:'bench',
   table:'table',desk:'desk',lamp:'lamp',floorlamp:'floorlamp',lighting:'ceiling',ceiling:'ceiling',
   wall:'wall',tapestry:'wall',bookcase:'bookcase',cabinet:'cabinet',storage:'cabinet',
   plant:'plant',garden:'garden',fountain:'garden',bed:'bed',wardrobe:'wardrobe',
   vanity:'vanity',fireplace:'fireplace',rug:'rug',accent:'accent',magical:'accent'};
  return map[k]||'accent';
 };
 const sizeFor=type=>{
  const sizes={
   sofa:[3.8,2.5],chair:[2.8,3.0],ottoman:[2.5,2.0],bench:[3.4,2.8],floorlamp:[1.8,3.4],
   table:[3.0,2.5],desk:[3.0,3.0],lamp:[1.8,2.8],ceiling:[2.4,2.8],
   wall:[3.0,3.2],bookcase:[2.8,3.8],cabinet:[3.0,3.8],plant:[2.0,2.8],
   garden:[3.4,3.4],bed:[4.2,4.0],wardrobe:[3.0,4.0],vanity:[2.8,3.2],
   fireplace:[3.6,3.4],rug:[4.0,3.2],accent:[2.8,2.8]
  };
  return sizes[type]||sizes.accent;
 };
 const resolvedAsset=raw=>{
  if(typeof raw!=='string'||!raw)return null;
  if(raw.includes('/'))return raw.replace(/^assets\//,'');
  const candidates=filesByName.get(raw.toLowerCase())||[];
  return candidates.length===1?candidates[0]:raw;
 };
 const rows=recipes.map(recipe=>{
  const id=recipe.id;
  let catalogItem=decor.find(x=>x.id===id);
  if(!catalogItem){catalogItem={...recipe,region:null,unlockLevel:1};decor.push(catalogItem);}
  else{
   ['name','desc','icon','kind','materials','recipeLine','pair','pairName','tier'].forEach(key=>{
    if((catalogItem[key]===undefined||catalogItem[key]===null||catalogItem[key]==='')&&recipe[key]!==undefined)catalogItem[key]=recipe[key];
   });
  }
  const prior=defs[id]||{};
  const type=typeFor(recipe.kind||catalogItem.kind||prior.type);
  const fallback=sizeFor(type);
  const preferredAsset=[prior.asset,recipe.asset,catalogItem.asset].find(value=>typeof value==='string'&&value.includes('/'))||recipe.asset||catalogItem.asset||prior.asset;
  const asset=resolvedAsset(preferredAsset);
  defs[id]={...prior,id,name:recipe.name||catalogItem.name||prior.name||id,
   asset:asset||null,type,
   w:Number(prior.w)>0?prior.w:Number(recipe.w)>0?recipe.w:fallback[0],
   h:Number(prior.h)>0?prior.h:Number(recipe.h)>0?recipe.h:fallback[1],
   x:Number.isFinite(Number(prior.x))?prior.x:50,
   y:Number.isFinite(Number(prior.y))?prior.y:65};
  if(asset){recipe.asset=asset;catalogItem.asset=asset;}
  return {id,name:recipe.name||id,type,asset:asset||null,catalog:!!catalogItem,placement:!!defs[id],hasArtwork:!!asset};
 });
 const counts={
  regionalBlend:recipes.filter(x=>x.recipeLine==='regional-blend').length,
  gemstoneWonder:recipes.filter(x=>x.recipeLine==='gemstone-wonder').length
 };
 const report={
  version:1,readOnlyForPlayerSave:true,generatedAt:new Date().toISOString(),
  totals:{...counts,total:recipes.length,catalogEntries:rows.filter(x=>x.catalog).length,
   placementDefinitions:rows.filter(x=>x.placement).length,withArtwork:rows.filter(x=>x.hasArtwork).length,
   awaitingArtwork:rows.filter(x=>!x.hasArtwork).length},
  issues:{missingCatalog:rows.filter(x=>!x.catalog).map(x=>x.id),missingPlacement:rows.filter(x=>!x.placement).map(x=>x.id)},
  items:rows
 };
 window.egRecipeDecorIntegrationAudit=report;
 window.egRefreshRecipeDecorIntegration=()=>report;
 // Refresh the inventory projection's artwork/category details without changing ownership.
 const projection=Array.isArray(window.egDecorateInventoryProjection)?window.egDecorateInventoryProjection:[];
 projection.forEach(item=>{
  const def=defs[item.id];
  const recipe=recipes.find(x=>x.id===item.id);
  if(!def&&!recipe)return;
  if(def?.asset)item.artwork=def.asset;
  if(def?.type)item.kind=def.type;
  if(def)item.placement={...(item.placement||{}),supported:true,type:def.type,width:def.w,height:def.h};
  if(recipe)item.source='Workshop';
  item.artworkStatus=item.artwork?'resolved-or-assigned':'awaiting-artwork';
 });
 console.info('[Enchanted Grove] Recipe decorations connected to room placement.',report.totals);
})();