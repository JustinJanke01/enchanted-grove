/* Uses the EXISTING Acorn wallet and existing regional resource inventory. */
(function(g){
 'use strict';
 const api=g.EGEncounters=g.EGEncounters||{};
 api.rewardMap={
  pip:{kind:'acorns',amount:25,label:'Acorns'},
  fern:{kind:'resource',key:'Moonwood',amount:3,label:'Moonwood'},
  clover:{kind:'resource',key:'MoonpetalSilk',amount:3,label:'Moonpetal Silk'},
  brook:{kind:'resource',key:'Riverglass',amount:3,label:'Riverglass'},
  tansy:{kind:'resource',key:'Frostcrystal',amount:3,label:'Frostcrystal'},
  marigold:{kind:'resource',key:'Sunpetal',amount:3,label:'Sunpetal'}
 };
 api.rewardsFor=function(event){
  const rarity=event?.rarity||'common';
  if(rarity==='legendary'){
   return [
    {kind:'acorns',amount:500,label:'Acorns'},
    {kind:'resource',key:'Moonwood',amount:10,label:'Moonwood'},
    {kind:'resource',key:'MoonpetalSilk',amount:10,label:'Moonpetal Silk'},
    {kind:'resource',key:'Riverglass',amount:10,label:'Riverglass'},
    {kind:'resource',key:'Frostcrystal',amount:10,label:'Frostcrystal'},
    {kind:'resource',key:'Sunpetal',amount:10,label:'Sunpetal'}
   ];
  }
  if(rarity==='rare'){
   const rewards=[{kind:'acorns',amount:100,label:'Acorns'}];
   const keys=new Set();
   (event.companions||[]).forEach(id=>{
    const r=api.rewardMap[id];
    if(r?.kind==='resource'&&!keys.has(r.key)){
      keys.add(r.key);
      rewards.push({kind:'resource',key:r.key,amount:5,label:r.label});
    }
   });
   return rewards;
  }
  return (event.companions||[]).map(id=>Object.assign({companion:id},api.rewardMap[id]||{})).filter(x=>x.kind);
 };
 // Idempotent per encounter instance: engine tracks claimed instance IDs.
 api.claim=function(instance){
  if(!instance||instance.claimed)return false;
  const rewards=api.rewardsFor(instance.event);
  if(typeof keeper==='undefined'||typeof egWorld==='undefined')return false;
  rewards.forEach(r=>{
   if(r.kind==='acorns')keeper.acorns=(Number(keeper.acorns)||0)+r.amount;
   if(r.kind==='resource'){egWorld.resources=egWorld.resources||{};egWorld.resources[r.key]=(Number(egWorld.resources[r.key])||0)+r.amount;}
  });
  instance.claimed=true;
  if(typeof saveKeeper==='function')saveKeeper();
  if(typeof egSave==='function')egSave();
  if(typeof renderKeeper==='function')renderKeeper();
  // Refresh any open Workshop inventory after a reward claim.
  if(document.getElementById('workshopDrawer')?.classList.contains('open')&&typeof renderWorkshop==='function')renderWorkshop('craft');
  if(typeof egRender==='function')egRender();
  return true;
 };
})(window);
