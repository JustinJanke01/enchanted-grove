/* Companion Encounter infrastructure. Not wired to quest completion until activated. */
(function(g){
 'use strict';
 const api=g.EGEncounters=g.EGEncounters||{};
 const KEY='eg_companion_encounters_v1';
 api.config={enabled:true,encounterChance:0.05,chanceStep:0.05,duoChance:0.25,historyLimit:100,recentWindow:8,rarityWeights:{common:75,rare:20,legendary:5}};
 let state={history:[],discovered:[],pending:null,questChance:0};
 try{const saved=JSON.parse(localStorage.getItem(KEY)||'null');if(saved&&typeof saved==='object')state={...state,...saved}}catch(e){}
 state.discovered=Array.from(new Set([...(Array.isArray(state.discovered)?state.discovered:[]),...state.history.map(x=>x.eventId)]));
 state.questChance=Math.max(0,Math.min(1,Number(state.questChance)||0));
 // Discard the unused counter accumulated under the previous flat-chance system.
 if(state.chanceVersion!==2){state.questChance=0;state.chanceVersion=2;}
 const persist=()=>{try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}};
 const known=id=>id==='pip'||!!(typeof egWorld!=='undefined'&&egWorld.creatures&&egWorld.creatures[id]&&egWorld.creatures[id].welcomed)||
   (typeof egCreatureKnown==='function'&&!!egCreatureKnown(id));
 const weightedPick=items=>{const sum=items.reduce((n,x)=>n+Math.max(0,Number(x.weight)||1),0);let roll=Math.random()*sum;return items.find(x=>(roll-=Math.max(0,Number(x.weight)||1))<0)||items[items.length-1]};
 api.eligible=function(){
  const recent=state.history.slice(-api.config.recentWindow).map(x=>x.eventId);
  const all=(api.catalog||[]).filter(e=>e&&e.id&&e.art&&Array.isArray(e.companions)&&e.companions.length>=1&&e.companions.length<=2&&e.companions.every(known));
  const fresh=all.filter(e=>!recent.includes(e.id));
  return fresh.length?fresh:all;
 };
 api.roll=function(options){
  options=options||{};
  if(state.pending)return api.pending();
  if(!options.force&&!api.config.enabled)return null;
  if(!options.force&&Math.random()>=state.questChance)return null;
  let pool=api.eligible();if(!pool.length)return null;
  // Choose rarity first, then choose a solo/duo encounter within that tier.
  // Unavailable rarity tiers remain unavailable; do not renormalize their odds.
  const rarityWeights=api.config.rarityWeights;
  // Roll against the full rarity distribution, even when a tier has no
  // eligible encounters. An unavailable tier means no encounter this quest;
  // its probability must not be redistributed to other rarity tiers.
  const selectedTier=weightedPick(['common','rare','legendary'].map(t=>({tier:t,weight:rarityWeights[t]}))).tier;
  pool=pool.filter(e=>(e.rarity||'common')===selectedTier);
  if(!pool.length)return null;
  const wantDuo=Math.random()<api.config.duoChance;
  const matching=pool.filter(e=>(e.companions.length===2)===wantDuo);
  if(matching.length)pool=matching;
  const event=weightedPick(pool);
  state.pending={instanceId:'enc-'+Date.now()+'-'+Math.floor(Math.random()*1000000),eventId:event.id,createdAt:Date.now(),claimed:false};
  if(!state.discovered.includes(event.id))state.discovered.push(event.id);
  state.questChance=0; // Reset immediately when an encounter triggers, not when rewards are claimed.
  persist();return api.pending();
 };
 api.pending=function(){if(!state.pending)return null;const event=(api.catalog||[]).find(x=>x.id===state.pending.eventId);return event?{...state.pending,event}:null};
 api.claimPending=function(){
  const instance=api.pending();if(!instance||!api.claim(instance))return null;
  state.history.push({instanceId:instance.instanceId,eventId:instance.eventId,companions:instance.event.companions,createdAt:instance.createdAt,claimedAt:Date.now()});
  state.history=state.history.slice(-api.config.historyLimit);
  state.pending=null;persist();return instance;
 };
 api.discovered=function(){return Array.from(new Set([...state.discovered,...(state.pending?[state.pending.eventId]:[])]))};
 api.history=function(){return state.history.slice()};
 api.currentChance=function(){return Math.round(state.questChance*100)};
 api.onQuestCompleted=function(){
  if(!api.config.enabled||state.pending)return api.pending();
  state.questChance=Math.min(1,Math.round((state.questChance+api.config.chanceStep)*100)/100);
  persist();
  return api.roll();
 };
 // Manual testing only; no user-facing button yet.
 api.test=function(){return api.roll({force:true})};
})(window);
