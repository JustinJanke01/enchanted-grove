/* Step 260 — expand Forgotten Archive to every active shared and cross-region crafting recipe. */
(function(){
  'use strict';
  const KEY='enchantedGroveKnownRecipesV1';
  const legacyIds=Array.isArray(window.egSharedRecipeIds)?window.egSharedRecipeIds:[];
  const regionalIds=Array.isArray(window.egCrossRegionRecipeIds)?window.egCrossRegionRecipeIds:[];
  const gemstoneIds=Array.isArray(window.egGemstoneRecipeIds)?window.egGemstoneRecipeIds:[];
  const catalogIds=(window.egMoonpetalRecipeCatalog||[]).map(x=>x&&x.id).filter(Boolean);
  const allIds=[...new Set([...legacyIds,...regionalIds,...gemstoneIds,...catalogIds])];
  // Step 155 narrowed this list back to the eight legacy shared recipes. Restore the
  // complete active recipe universe after all earlier catalog scripts have executed.
  window.egMoonpetalAllowedRecipeIds=allIds;
  window.egSharedRecipeIds=[...new Set([...legacyIds,...regionalIds,...gemstoneIds])];
  function readKnown(){try{const x=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(x)?x:[]}catch(e){return [];}}
  function writeKnown(ids){const clean=[...new Set(ids)];try{localStorage.setItem(KEY,JSON.stringify(clean));}catch(e){}window.egKnownRecipes=clean;return clean;}
  function allRecipeObjects(){
    const lists=[window.egMoonpetalRecipeCatalog,window.egCrossRegionRecipeCatalog,
      typeof recipes!=='undefined'?recipes:null,typeof decorCatalog!=='undefined'?decorCatalog:null];
    const map=new Map();
    lists.forEach(list=>(Array.isArray(list)?list:[]).forEach(x=>{if(x&&x.id&&allIds.includes(x.id)&&!map.has(x.id))map.set(x.id,x);}));
    return map;
  }
  const objects=allRecipeObjects();
  // The previous final learner only accepted IDs from the eight legacy shared recipes.
  // This replacement supports every recipe in the complete Archive pool.
  window.egLearnRecipe=function(id,regionId){
    const item=objects.get(id);
    if(!item)return false;
    if((regionId||'meadow')!=='meadow'||(typeof keeperLevel==='function'&&keeperLevel()<5)){
      if(typeof showToast==='function')showToast('The Forgotten Archive is in Moonpetal Meadow and opens at Keeper Level 5.');
      return false;
    }
    const known=readKnown();if(!known.includes(id))known.push(id);writeKnown(known);
    if(typeof renderWorkshop==='function')renderWorkshop('craft');
    if(typeof showToast==='function')showToast(item.name+' recipe learned! ✨');
    if(typeof window.egRefreshFullArchive==='function')window.egRefreshFullArchive();
    return true;
  };
  function status(){
    const known=readKnown();
    const remaining=allIds.filter(id=>!known.includes(id));
    const btn=document.getElementById('egSendClover');
    const line=document.getElementById('egArchiveStatus');
    if(btn&&window.egForgottenArchiveUnlimitedDiscoveries){btn.disabled=remaining.length===0;btn.textContent=remaining.length?'🌸 Discover another recipe':'Archive fully explored';}
    if(line){line.textContent=remaining.length
      ?`The Archive now holds ${allIds.length} recipes: ${known.filter(id=>allIds.includes(id)).length} discovered, ${remaining.length} waiting. Testing mode allows unlimited discoveries.`
      :'Every recipe in the Archive has been recovered. Clover is delighted to see the complete collection!';}
    return {total:allIds.length,learned:allIds.length-remaining.length,remaining:remaining.length,ids:allIds.slice()};
  }
  window.egRefreshFullArchive=status;
  window.egForgottenArchiveRecipeCount=allIds.length;
  const priorOpen=window.openCloverArchive;
  if(typeof priorOpen==='function')window.openCloverArchive=function(){const out=priorOpen.apply(this,arguments);status();return out;};
  document.addEventListener('DOMContentLoaded',status,{once:true});
  status();
})();
