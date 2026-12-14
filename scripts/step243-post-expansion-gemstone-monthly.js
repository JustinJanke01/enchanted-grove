/* Step 243 — recurring monthly gemstone project after all cottage expansions. */
(function(){
  'use strict';
  const EXPANSIONS=['kitchen','sunroom','loft','gardenroom','upperfloor'];
  const MONTHLY_GOAL=8;
  function allCottageExpansionsComplete(){
    const e=groveItems?.homeExpansion||{};
    return EXPANSIONS.every(k=>e[k]===true);
  }
  function monthKey(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')}
  function ensureGemstoneProject(){
    if(!allCottageExpansionsComplete()||!Array.isArray(monthlyQuests)||!questState)return null;
    const id='m-gemstone-'+monthKey();
    if(questState.completed?.monthly?.some(q=>q.id===id))return null;
    let q=monthlyQuests.find(x=>x.id===id);
    if(!q){
      q={id,icon:'💎',title:'The Gemkeeper’s Hearthstead Renewal',desc:'Complete a thoughtful monthly deep-clean across the cottage and shared spaces. With every cottage expansion complete, the restored home reveals a rare gemstone.',friend:'Pip',portrait:'🦔',rewardIcon:'💎',rewardName:'1 rare Gemstone',xp:500,goal:MONTHLY_GOAL,gemstoneReward:1,postExpansionGemstone:true};
      monthlyQuests.push(q);
    }
    return q;
  }
  function ensureGemstoneCurrency(){
    if(egWorld){egWorld.resources=egWorld.resources||{};if(!Number.isFinite(Number(egWorld.resources.Gemstones)))egWorld.resources.Gemstones=0;}
  }
  ensureGemstoneCurrency();
  const oldRender=window.renderQuests;
  if(typeof oldRender==='function')window.renderQuests=function(){ensureGemstoneProject();return oldRender.apply(this,arguments)};
  const oldComplete=window.completeLongQuest;
  if(typeof oldComplete==='function')window.completeLongQuest=function(id,period){
    const q=period==='monthly'?monthlyQuests.find(x=>x.id===id&&x.postExpansionGemstone):null;
    if(!q)return oldComplete.apply(this,arguments);
    const progress=Number(questState?.progress?.[id]??0);
    if(progress<q.goal)return;
    questState.completed=questState.completed||{};
    questState.completed.monthly=questState.completed.monthly||[];
    questState.completed.monthly.push({...q});
    monthlyQuests.splice(monthlyQuests.indexOf(q),1);
    delete questState.progress[id];
    ensureGemstoneCurrency();
    egWorld.resources.Gemstones=(Number(egWorld.resources.Gemstones)||0)+Number(q.gemstoneReward||1);
    if(typeof egSave==='function')egSave();
    if(typeof saveQuestState==='function')saveQuestState();
    if(typeof grantQuestRewards==='function')grantQuestRewards(q);
    if(typeof advanceCompanionExpedition==='function')advanceCompanionExpedition();
    if(typeof addRestoration==='function')addRestoration(12);
    if(typeof countPipQuest==='function')countPipQuest();
    if(typeof window.showToast==='function')window.showToast('Monthly renewal complete! You earned 1 rare Gemstone for the Gemstone Wonders collection. 💎');
    if(typeof window.renderQuests==='function')window.renderQuests();
  };
  window.egPostExpansionGemstoneStatus={expansions:EXPANSIONS.slice(),monthlyReward:'1 Gemstone',goal:MONTHLY_GOAL,frequency:'one project per calendar month after all cottage expansions'};
})();
