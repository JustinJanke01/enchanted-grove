/* Frostfall Mountain Games — first playable E-rank Summit Sprint */
(function(){
'use strict';
const KEY='eg_frostfall_mountain_games_v1';
const EVENTS=[
 ['sprint','🏔️','Summit Sprint','agility'],
 ['boulder','🪨','Boulderbound Trial','strength'],
 ['labyrinth','💎','Crystal Labyrinth','intelligence'],
 ['trek','❄️','Frostfall Trek','endurance'],
 ['aurora','✨','Aurora Trial','magic'],
 ['relay','🏅','Grand Mountain Relay','all']
];
const RANKS=['E','D','C','B','A','S'],TARGETS=[12,27,42,57,72,87];
let records={};try{records=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){}
let eventId='sprint',companionId='pip',running=false,cheered=false,round=0,timer=null;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(records))}catch(e){}};
const byId=id=>document.getElementById(id);
const known=()=>{const defs=typeof egCreatureDefs!=='undefined'?egCreatureDefs:[];return defs.filter(d=>d.id==='pip'||(typeof egCreatureKnown==='function'&&egCreatureKnown(d.id))||!!egWorld?.creatures?.[d.id]?.welcomed)};
const progress=(id,ev)=>Number(records[id]?.[ev]||0);
function init(){
 if(byId('egMountainGames'))return;
 const css=document.createElement('style');css.textContent=`
 #egMountainGames{position:fixed;inset:0;z-index:11000;background:#10271edb;display:none;align-items:center;justify-content:center;padding:14px;box-sizing:border-box}
 #egMountainGames.open{display:flex}
 #egMountainGames .mg-panel{width:min(760px,100%);max-height:94dvh;overflow:auto;background:#faf5e7;color:#3c503f;border:2px solid #bdad7f;border-radius:18px;box-shadow:0 20px 70px #071a1599;padding:20px;font:13px/1.5 Arial}
 #egMountainGames .mg-top{display:flex;justify-content:space-between;align-items:center;gap:12px}
 #egMountainGames h2{font:27px Georgia;margin:0;color:#36563f}
 #egMountainGames h3{font:19px Georgia;margin:8px 0}
 #egMountainGames button,#egMountainGames select{border:1px solid #b7b99b;border-radius:10px;padding:10px;background:#edf0df;color:#36543c;font:700 12px Arial;cursor:pointer}
 #egMountainGames button:disabled{opacity:.5;cursor:default}
 #egMountainGames .mg-events{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin:16px 0}
 #egMountainGames .mg-events button{min-height:70px;text-align:left}
 #egMountainGames .mg-events button.selected{background:#527356;color:white;border-color:#527356}
 #egMountainGames .mg-events small{display:block;font-weight:400;margin-top:4px}
 #egMountainGames .mg-ranks{display:flex;gap:6px;flex-wrap:wrap;margin:12px 0}
 #egMountainGames .mg-ranks span{padding:5px 11px;border-radius:15px;background:#e6e8d8}
 #egMountainGames .mg-ranks .current{background:#d8e6bd;border:1px solid #719069;font-weight:bold}
 #egMountainGames .mg-ranks .locked{opacity:.45}
 #egMountainGames .mg-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:12px 0}
 #egMountainGames .mg-primary{background:#4c7657;color:#fff!important;border-color:#4c7657}
 #egMountainGames .mg-track{height:18px;background:#dce3d5;border-radius:20px;overflow:hidden;margin:18px 0}
 #egMountainGames .mg-fill{height:100%;width:0;background:linear-gradient(90deg,#7aa77a,#e5b866);transition:width .7s}
 #egMountainGames .mg-stage{background:#e9f0e6;border-radius:13px;padding:14px;margin-top:12px;min-height:95px}
 #egMountainGames .mg-result{font-weight:bold;margin:10px 0}
 @media(max-width:540px){#egMountainGames .mg-panel{padding:13px}#egMountainGames .mg-events{grid-template-columns:repeat(2,minmax(0,1fr))}}
 `;document.head.appendChild(css);
 const overlay=document.createElement('div');overlay.id='egMountainGames';overlay.innerHTML=`<section class="mg-panel" role="dialog" aria-modal="true" aria-labelledby="mgTitle"><div class="mg-top"><div><small>❄️ FROSTFALL PEAKS</small><h2 id="mgTitle">Mountain Games</h2></div><button id="mgClose">✕ Close</button></div><p>Train in Crystalbrook, then cheer your companion through the mountain trials. Win each rank to advance.</p><div class="mg-row"><label for="mgCompanion">Companion</label><select id="mgCompanion"></select></div><div class="mg-events" id="mgEvents"></div><div id="mgDetail"></div><div class="mg-stage" id="mgStage" hidden><strong id="mgRound"></strong><div class="mg-track"><div class="mg-fill" id="mgFill"></div></div><p id="mgNarration"></p><button id="mgCheer">📣 Cheer!</button><div class="mg-result" id="mgResult" aria-live="polite"></div></div></section>`;
 document.body.appendChild(overlay);
 byId('mgClose').onclick=close;
 overlay.addEventListener('click',e=>{if(e.target===overlay)close()});
 byId('mgCompanion').onchange=e=>{companionId=e.target.value;render()};
 byId('mgCheer').onclick=()=>{if(!running||cheered)return;cheered=true;byId('mgCheer').disabled=true;byId('mgNarration').textContent='📣 Your encouragement gives a little burst of confidence!'};
}
function open(){init();byId('egMountainGames').classList.add('open');render()}
function close(){if(running)return;byId('egMountainGames')?.classList.remove('open')}
function render(){
 if(running)return;
 const friends=known();if(!friends.some(f=>f.id===companionId))companionId=friends[0]?.id||'pip';
 byId('mgCompanion').innerHTML=friends.map(f=>`<option value="${f.id}" ${f.id===companionId?'selected':''}>${f.name}</option>`).join('');
 byId('mgEvents').innerHTML=EVENTS.map(e=>`<button data-event="${e[0]}" class="${e[0]===eventId?'selected':''}">${e[1]} ${e[2]}<small>${e[3]==='all'?'All five attributes':e[3][0].toUpperCase()+e[3].slice(1)+' focused'}</small></button>`).join('');
 byId('mgEvents').querySelectorAll('button').forEach(b=>b.onclick=()=>{eventId=b.dataset.event;render()});
 const ev=EVENTS.find(e=>e[0]===eventId),wins=progress(companionId,eventId),rank=RANKS[Math.min(5,wins)];
 const unlocked=eventId==='sprint'&&wins<6;
 byId('mgDetail').innerHTML=`<h3>${ev[1]} ${ev[2]}</h3><div class="mg-ranks">${RANKS.map((r,i)=>`<span class="${i===wins?'current':i>wins?'locked':''}">${r} ${i<wins?'✓':''}</span>`).join('')}</div><p>${wins>=6?'🏆 All ranks mastered!':'Next rank: '+rank+' · Recommended primary attribute '+TARGETS[Math.min(5,wins)]+'–'+Math.min(100,TARGETS[Math.min(5,wins)]+15)}${ev[3]==='all'?' (all attributes)':''}.</p><div class="mg-row"><button id="mgEnter" class="mg-primary" ${unlocked?'':'disabled'}>${wins>=6?'All ranks completed':unlocked?'🏁 Enter '+rank+' Rank':'Coming in a later update'}</button></div>${eventId==='relay'?'<small>Future unlock: earn medals in all five individual events.</small>':''}`;
 if(unlocked)byId('mgEnter').onclick=start;
 byId('mgStage').hidden=true;
}
function start(){
 if(running||eventId!=='sprint')return;
 const stats=egWorld?.creatures?.[companionId]?.stats||{};
 const score=.62*(Number(stats.agility)||0)+.13*(Number(stats.strength)||0)+.13*(Number(stats.endurance)||0)+.06*(Number(stats.intelligence)||0)+.06*(Number(stats.magic)||0);
 const wins=progress(companionId,'sprint'),target=TARGETS[Math.min(5,wins)];
 running=true;cheered=false;round=0;byId('mgStage').hidden=false;byId('mgEnter').disabled=true;byId('mgCompanion').disabled=true;byId('mgCheer').disabled=false;byId('mgResult').textContent='';
 const name=known().find(f=>f.id===companionId)?.name||'Your companion';
 const scenes=['The starting bell rings! '+name+' dashes toward the snowy trail.','A slippery bridge! '+name+' steadies their paws and leaps forward.','The finish line is in sight! '+name+' gives one last sprint.'];
 const tick=()=>{
  round++;byId('mgRound').textContent='Stage '+round+' of 3';byId('mgFill').style.width=Math.round(round/3*100)+'%';byId('mgNarration').textContent=scenes[round-1];
  if(round<3){timer=setTimeout(tick,1800);return}
  timer=setTimeout(()=>{
   const performance=score+(Math.random()-.5)*22+(cheered?4:0);
   const won=performance>=target;
   if(won){records[companionId]??={};records[companionId].sprint=Math.max(wins+1,progress(companionId,'sprint'));save()}
   byId('mgResult').textContent=won?'🏅 Victory! '+name+' cleared '+RANKS[wins]+' Rank!':'🌿 A brave attempt! Train a little more and try again.';
   byId('mgCheer').disabled=true;byId('mgCompanion').disabled=false;running=false;
   const retry=document.createElement('button');retry.textContent='Return to competitions';retry.onclick=render;byId('mgResult').appendChild(document.createElement('br'));byId('mgResult').appendChild(retry);
  },1100);
 };
 tick();
}
function wire(){
 const ids=['frostfallCompetition','step189FrostCompetition'];
 ids.forEach(id=>{const b=byId(id);if(!b)return;if(b.disabled)b.disabled=false;if(b.hasAttribute('aria-disabled'))b.removeAttribute('aria-disabled');if(!b.dataset.mgReady){b.dataset.mgReady='1';b.innerHTML='🏅 Enter Mountain Games';}b.onclick=open});
}
// Frostfall builds its HUD dynamically, sometimes after the first scene opening.\n// Observe new buttons rather than relying on a one-time DOM lookup.\nlet wirePending=false;\nconst observer=new MutationObserver(()=>{if(wirePending)return;wirePending=true;queueMicrotask(()=>{wirePending=false;wire()})});\nobserver.observe(document.documentElement,{childList:true,subtree:true});\n// Capture clicks so old 'coming soon' listeners cannot override this action.\ndocument.addEventListener('click',e=>{const b=e.target.closest?.('#frostfallCompetition,#step189FrostCompetition');if(!b)return;e.preventDefault();e.stopImmediatePropagation();open()},true);\nwindow.openFrostfallMountainGames=open;
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{init();wire()});else{init();wire()}
const old=window.openFrostfallScene;if(typeof old==='function')window.openFrostfallScene=function(){const result=old.apply(this,arguments);wire();return result};
})();