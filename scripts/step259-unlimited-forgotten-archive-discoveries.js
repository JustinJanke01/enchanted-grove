/* Step 259 — temporary unlimited Forgotten Archive discoveries for recipe testing. */
(function(){
  'use strict';
  const KEY='enchantedGroveKnownRecipesV1';
  const DAILY_KEY='egCloverArchiveExpeditionV1';
  // Temporary test switch. Set false to restore the original one-discovery-per-day rule.
  window.egForgottenArchiveUnlimitedDiscoveries=false;
  function readKnown(){try{const v=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(v)?v:[]}catch(e){return [];}}
  function pool(){
    const ids=Array.isArray(window.egMoonpetalAllowedRecipeIds)?window.egMoonpetalAllowedRecipeIds:[];
    const source=[...(typeof recipes!=='undefined'?recipes:[]),...(typeof decorCatalog!=='undefined'?decorCatalog:[])];
    return [...new Map(source.filter(x=>x&&x.id&&x.name&&ids.includes(x.id)).map(x=>[x.id,x])).values()];
  }
  function refresh(){
    if(!window.egForgottenArchiveUnlimitedDiscoveries)return;
    const btn=document.getElementById('egSendClover');
    const status=document.getElementById('egArchiveStatus');
    if(!btn||!status)return;
    const levelOK=typeof keeperLevel!=='function'||keeperLevel()>=5;
    const all=pool(),known=readKnown(),remaining=all.filter(x=>!known.includes(x.id)).length;
    if(!levelOK){btn.disabled=true;btn.textContent='Unlock at Keeper Level 5';status.textContent='The Archive opens when Moonpetal Meadow becomes available at Keeper Level 5.';return;}
    if(!remaining){btn.disabled=true;btn.textContent='Archive fully explored';status.textContent='Every available recipe has been recovered. Clover is delighted to see the Workshop collection complete!';return;}
    btn.disabled=false;btn.textContent='🌸 Discover another recipe';
    status.textContent='Testing mode is on: Clover can make unlimited discoveries, one new recipe per visit. '+remaining+' recipes remain undiscovered.';
  }
  function discover(btn){
    if(!window.egForgottenArchiveUnlimitedDiscoveries)return;
    if(typeof keeperLevel==='function'&&keeperLevel()<5){refresh();return;}
    const known=readKnown();
    const remaining=pool().filter(x=>!known.includes(x.id));
    const status=document.getElementById('egArchiveStatus');
    const result=document.getElementById('egArchiveResult');
    if(!remaining.length){refresh();return;}
    const item=remaining[Math.floor(Math.random()*remaining.length)];
    if(typeof window.egLearnRecipe!=='function'||!window.egLearnRecipe(item.id,'meadow')){
      if(status)status.textContent='Clover could not add that recipe just yet. Please try again.';
      return;
    }
    try{localStorage.removeItem(DAILY_KEY);}catch(e){}
    const icon=document.getElementById('egArchiveIcon'),name=document.getElementById('egArchiveRecipe');
    if(icon)icon.textContent=item.icon||'✧';
    if(name)name.textContent=item.name;
    if(result)result.hidden=false;
    if(status)status.textContent='Clover found '+item.name+'! She is ready to search again whenever you are.';
    refresh();
  }
  // Capture the button before the original daily-limit listener and replace that action.
  document.addEventListener('click',function(e){
    const btn=e.target&&e.target.closest?e.target.closest('#egSendClover'):null;
    if(!btn||!window.egForgottenArchiveUnlimitedDiscoveries)return;
    e.preventDefault();e.stopImmediatePropagation();discover(btn);
  },true);
  const priorOpen=window.openCloverArchive;
  if(typeof priorOpen==='function')window.openCloverArchive=function(){priorOpen.apply(this,arguments);refresh();};
  window.egRefreshUnlimitedArchive=refresh;
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',refresh,{once:true});
  else refresh();
})();
