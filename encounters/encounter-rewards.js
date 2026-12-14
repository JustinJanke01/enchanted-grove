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
  marigold:{kind:'resource',key:'Sunstone',amount:3,label:'Sunstone'}
 };
 api.rewardsFor=function(event){return (event.companions||[]).map(id=>Object.assign({companion:id},api.rewardMap[id]||{})).filter(x=>x.kind)};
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
  return true;
 };
})(window);
