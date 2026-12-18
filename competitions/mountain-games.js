/* Frostfall Mountain Games — five individual events and the Grand Mountain Relay */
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
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(records));return true}catch(e){return false}};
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
 #egMountainGames [hidden]{display:none!important}
 #egMountainGames .mg-panel{box-sizing:border-box;background:linear-gradient(#e7f3f8,#fff9eb);color:#23435a}
 #egMountainGames .mg-top h2,#egMountainGames h3{color:#254159}
 #egMountainGames .mg-events button{background:#fffdf6;color:#284660;border-color:#b0c9d4}
 #egMountainGames .mg-events button.selected,#egMountainGames .mg-primary{background:#295378;color:white;border-color:#295378}
 #egMountainGames .mg-stage{background:#fffdf5;border:1px solid #cbdae1}
 #egMountainGames .mg-fill{background:linear-gradient(90deg,#327199,#65cfbb)}
 #egMountainGames .mg-ranks .current{background:#ffe8b0;border-color:#d4a84a}
 #egMountainGames .mg-events small{font-size:11px}
 @media(prefers-reduced-motion:reduce){#egMountainGames .mg-fill{transition:none}}
 #mgShelf{background:#fffaf0;border:1px solid #cbb98e;border-radius:13px;margin:10px 0;padding:10px 12px}
 #mgSummary{cursor:pointer;font:bold 15px/1.5 Georgia;color:#284865}
 #mgCups{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
 #mgCups article{display:grid;align-content:start;text-align:center;background:#edf1f3;border:1px solid #d4dfe6;border-radius:9px;padding:7px 3px;font-size:12px}
 #mgCups article.earned{background:linear-gradient(#fff5c9,#ffe4a1);border-color:#c39b45;color:#684716}
 #mgCups span{font-size:24px}
 #mgCollect{width:100%;margin-top:10px}
 #mgReceipt{display:block;text-align:center;color:#265536}
 #mgDetail .mg-stats{border:1px solid #b4cdd5;border-radius:13px;padding:10px;background:#fffdf6;color:#23435a;font:13px/1.45 Arial}
 #mgDetail .mg-rating{background:#e4eff4;padding:8px;border-radius:8px}
 #mgDetail .mg-rating strong{display:block;font:700 16px/1.3 Georgia}
 #mgDetail .mg-rating b{font-size:16px}
 #mgDetail table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums;margin:6px 0}
 #mgDetail th,#mgDetail td{padding:4px;text-align:right;font-size:12px}
 #mgDetail th:first-child{text-align:left;width:42%}
 #mgDetail .mg-main{background:#fff0c7;color:#644418;font-weight:bold}
 #mgDetail .mg-meter{display:block;height:4px;background:#dce7ea;border-radius:3px;margin:2px 0}
 #mgDetail .mg-meter i{display:block;background:#397e91;border-radius:3px;height:100%}
 #mgDetail .mg-main i{background:#ae6918}
 #mgDetail .mg-tip{margin-top:6px;font-weight:bold}
 #mgDetail small{font-size:12px}
 #egMountainGames #mgEnter{width:100%}
 @media(max-width:540px){#mgCups{grid-template-columns:repeat(2,minmax(0,1fr))}}
 @media(max-width:540px){#egMountainGames .mg-panel{padding:13px}#egMountainGames .mg-events{grid-template-columns:repeat(2,minmax(0,1fr))}}
 `;document.head.appendChild(css);
 const overlay=document.createElement('div');overlay.id='egMountainGames';overlay.innerHTML=`<section class="mg-panel" role="dialog" aria-modal="true" aria-labelledby="mgTitle"><div class="mg-top"><div><small>❄️ FROSTFALL PEAKS</small><h2 id="mgTitle">Mountain Games</h2></div><button id="mgClose">✕ Close</button></div><p>Win a medal in each of the five trials with the same companion to unlock the Grand Mountain Relay.</p><div class="mg-row"><label for="mgCompanion">Companion</label><select id="mgCompanion"></select></div><details id="mgShelf"><summary id="mgSummary"></summary><p>Reach S rank to earn each trophy. Every new medal earns 1 Frostcrystal. Relay medals also earn 1 stick, with 2 bonus gemstones at S rank.</p><div id="mgCups"></div><button type="button" class="mg-primary" id="mgCollect"></button><output id="mgReceipt" aria-live="polite"></output></details><div class="mg-events" id="mgEvents"></div><div id="mgDetail"></div><div class="mg-stage" id="mgStage" hidden><strong id="mgRound"></strong><div class="mg-track"><div class="mg-fill" id="mgFill"></div></div><p id="mgNarration"></p><button id="mgCheer">📣 Cheer!</button><div class="mg-result" id="mgResult" aria-live="polite"></div></div></section>`;
 document.body.appendChild(overlay);
 byId('mgClose').onclick=close;
 byId('mgCollect').onclick=collect;
 overlay.addEventListener('click',e=>{if(e.target===overlay)close()});
 byId('mgCompanion').onchange=e=>{companionId=e.target.value;render()};
 byId('mgCheer').onclick=()=>{if(!running||cheered)return;cheered=true;byId('mgCheer').disabled=true;byId('mgCheer').textContent='Cheered! +4'};
}
function open(){init();byId('egMountainGames').classList.add('open');render()}
function close(){if(running)return;byId('egMountainGames')?.classList.remove('open')}
const cups=['Windrunner Cup','Granite Cup','Prism Cup','Everpine Cup','Northern Lights Cup','Summit Crown'];
function tally(id){
 const claimed=egWorld.mountainClaims?.[id]||{};
 const totals={Frostcrystal:0,Sticks:0,Gemstones:0},next={};
 let medals=0,trophies=0;
 EVENTS.forEach(([key],i)=>{
  const won=Math.max(0,Math.min(6,Math.floor(progress(id,key))||0));
  const paid=Math.max(0,Math.min(6,Math.floor(Number(claimed[key]))||0));
  const fresh=Math.max(0,won-paid);
  next[key]=Math.max(won,paid);
  medals+=won;
  if(won===6)trophies++;
  totals.Frostcrystal+=fresh;
  if(key==='relay'){
   totals.Sticks+=fresh;
   if(won===6&&paid<6)totals.Gemstones=2;
  }
 });
 return {totals,next,medals,trophies};
}
function rewardsText(t){
 return Object.entries(t).filter(([,n])=>n).map(([k,n])=>n+' '+({Frostcrystal:'Frostcrystal',Sticks:'Stick',Gemstones:'Gemstone'})[k]+(n===1?'':'s')).join(' · ');
}
function renderShelf(){
 const id=companionId,{totals,medals,trophies}=tally(id);
 byId('mgCompanion').innerHTML=known().map(f=>`<option value="${f.id}" ${f.id===id?'selected':''}>${f.name}${tally(f.id).totals.Frostcrystal?' · 🎁':''}</option>`).join('');
 byId('mgSummary').textContent='🏆 Trophy shelf · '+trophies+'/6 · '+medals+'/36 medals'+(totals.Frostcrystal?' · Collect rewards':'');
 byId('mgCups').innerHTML=EVENTS.map(([key,icon,title],i)=>{
  const won=progress(id,key),full=won===6;
  return `<article class="${full?'earned':''}"><span>${full?(key==='relay'?'👑':'🏆'):icon}</span><b>${cups[i]}</b><small>${title}</small><small>${full?'S rank earned':won?'Rank '+RANKS[won-1]+' · '+won+'/6':'0/6 medals'}</small></article>`;
 }).join('');
 const btn=byId('mgCollect');
 btn.disabled=!totals.Frostcrystal;
 btn.textContent=totals.Frostcrystal?'Collect '+rewardsText(totals):medals?'All rewards collected':'Earn a medal to collect rewards';
 byId('mgReceipt').textContent='';
}
function collect(){
 if(running||!known().some(f=>f.id===companionId))return;
 const {totals,next}=tally(companionId);
 if(!totals.Frostcrystal)return;
 const resources={...egWorld.resources},mountainClaims={...egWorld.mountainClaims,[companionId]:next};
 for(const [key,n] of Object.entries(totals))if(n)resources[key]=(Number(resources[key])||0)+n;
 // Save payment and claim markers together. Leave both untouched on failure.
 try{
  if(!save())throw Error('Medal storage unavailable');
  localStorage.setItem(EG_WORLD_KEY,JSON.stringify({...egWorld,resources,mountainClaims}));
 }catch(e){byId('mgReceipt').textContent='Could not save. Your rewards are still here. Please try again.';return}
 Object.assign(egWorld.resources,resources);
 egWorld.mountainClaims=mountainClaims;
 renderShelf();
 byId('mgReceipt').textContent='Added to your satchel · '+rewardsText(totals);
 if(typeof renderKeeper==='function')renderKeeper();
}
const courses={
 sprint:['strength','endurance',['bounds past the starting flags.','skips across the icy bridge.','sprints up the last snowy slope!']],
 boulder:['endurance','agility',['braces against a snow-covered boulder.','nudges it around a bend in the ridge.','pushes the stone onto the summit marker!']],
 labyrinth:['magic','agility',['spots a pattern in the glowing crystals.','follows the reflections past a false turn.','finds the hidden passage to daylight!']],
 trek:['strength','intelligence',['sets a steady pace through deep snow.','crosses a windswept ridge.','reaches the lanterns at the high pass!']],
 aurora:['intelligence','endurance',['coaxes a spark from the snow.','weaves the lights into a shimmering ribbon.','sends a wave of color over the peaks!']]
};
const singles=EVENTS.slice(0,5);
const medals=id=>singles.filter(e=>progress(id,e[0])>0).length;
const label=k=>k[0].toUpperCase()+k.slice(1);
function breakdown(id,ev){
 const stats=egWorld.creatures[id]?.stats||{},course=courses[ev[0]];
 return singles.map(e=>{
  const key=e[3],value=Number(stats[key])||0;
  const weight=!course ? .2 : key===ev[3] ? .62 : course.slice(0,2).includes(key) ? .13 : .06;
  return {key,value,weight,points:value*weight};
 });
}
function rating(id,ev){
 return breakdown(id,ev).reduce((sum,row)=>sum+row.points,0);
}
function summary(id,name,ev,target){
 const rows=breakdown(id,ev).sort((a,b)=>b.weight-a.weight);
 const score=rating(id,ev),gap=target-score;
 const number=n=>String(Number(n.toFixed(2)));
 const status=!target?'':Math.abs(gap)<1e-8?'On target':number(Math.abs(gap))+(gap>0?' below target':' above target');
 const tip=!target?'':gap>=15?'Train in Crystalbrook to bring this rank within reach.':gap>=11?'You’ll need a cheer and a strong run to win.':'Each run varies by up to 11 points. Cheer once for +4.';
 return `<section class="mg-stats" aria-label="Competition stats">
  <div class="mg-rating" aria-live="polite"><strong>${name} · ${ev[2]}</strong>
  <div>Rating <b>${number(score)}</b>${target?' / '+target+' · '+status:''}</div></div>
  <table><thead><tr><th>Attribute</th><th>Stat</th><th>Weight</th><th>Points</th></tr></thead>
  <tbody>${rows.map(r=>`<tr class="${r.weight>.5?'mg-main':''}"><th scope="row">${label(r.key)}<span class="mg-meter"><i style="width:${Math.min(100,Math.max(0,r.value))}%"></i></span></th><td>${r.value}</td><td>${Math.round(r.weight*100)}%</td><td>${number(r.points)}</td></tr>`).join('')}</tbody></table>
  <small>${ev[0]==='relay'?'All five stats count equally.':label(rows[0].key)+' has the biggest impact.'} Expedition gear doesn’t count here.</small>
  ${tip?'<div class="mg-tip">'+tip+'</div>':''}
 </section>`;
}
function render(){
 if(running)return;
 const friends=known();
 if(!friends.some(f=>f.id===companionId))companionId=friends[0]?.id||'pip';
 const id=companionId,count=medals(id),ev=EVENTS.find(e=>e[0]===eventId);
 const wins=progress(id,eventId),rank=RANKS[wins],locked=eventId==='relay'&&count<5;
 const stage=byId('mgStage');
 stage.hidden=true;
 byId('mgShelf').hidden=false;renderShelf();
 byId('mgEvents').hidden=false;byId('mgDetail').hidden=false;

 byId('mgEvents').innerHTML=EVENTS.map(([key,icon,title,stat])=>{
  const n=progress(id,key),focus=stat==='all'?'All five attributes':label(stat);
  const status=key==='relay'&&count<5?'🔒 '+count+'/5 events':n?'🏅 '+RANKS[n-1]+' earned':'Rank E';
  return `<button data-event="${key}" aria-pressed="${key===eventId}" class="${key===eventId?'selected':''}">${icon} ${title}<small>${focus} · ${status}</small></button>`;
 }).join('');
 byId('mgEvents').querySelectorAll('button').forEach(b=>b.onclick=()=>{eventId=b.dataset.event;render()});
 const target=TARGETS[wins];
 const missing=singles.filter(e=>!progress(id,e[0])).map(e=>e[2]);
 const help=locked?'Earn a medal with this companion in '+missing.join(', ')+'.':!rank?'🏆 All six ranks mastered!':'';
 const stats=summary(id,friends.find(f=>f.id===id)?.name||'Companion',ev,locked?null:target);
 byId('mgDetail').innerHTML=`${stats}<div class="mg-ranks">${RANKS.map((r,i)=>`<span class="${i===wins&&!locked?'current':i>=wins?'locked':''}">${r} ${i<wins?'✓':''}</span>`).join('')}</div>${help?`<p>${help}</p>`:""}<button id="mgEnter" class="mg-primary" ${locked||!rank?'disabled':''}>${locked?'Relay locked':rank?'Enter rank '+rank:'All ranks completed'}</button>`;
 byId('mgEnter').onclick=start;
}
function start(){
 const id=companionId,key=eventId,ev=EVENTS.find(e=>e[0]===key),friend=known().find(f=>f.id===id);
 const wins=progress(id,key),target=TARGETS[wins];
 if(running||!friend||!target||(key==='relay'&&medals(id)<5))return;
 const score=rating(id,ev),name=friend.name;
 const scenes=key==='relay'?singles.map(e=>e[2]+' · '+name+' '+courses[e[0]][2][2]):courses[key][2].map(line=>name+' '+line);
 byId('mgShelf').open=false;byId('mgShelf').hidden=true;
 running=true;cheered=false;round=0;
 byId('mgEvents').hidden=true;byId('mgDetail').hidden=true;byId('mgStage').hidden=false;
 byId('mgCompanion').disabled=true;byId('mgClose').disabled=true;
 byId('mgCheer').disabled=false;byId('mgCheer').textContent='📣 Cheer (+4)';
 byId('mgResult').textContent='';
 function tick(){
  round++;
  byId('mgRound').textContent=ev[2]+' · Rank '+RANKS[wins]+' · '+round+' of '+scenes.length;
  byId('mgFill').style.width=Math.round(round/scenes.length*100)+'%';
  byId('mgNarration').textContent=scenes[round-1];
  timer=setTimeout(round<scenes.length?tick:finish,round<scenes.length?1800:1200);
 }
 function finish(){
  const result=score+(Math.random()-.5)*22+(cheered?4:0),won=result>=target;
  let message=won?'🏅 '+name+' earned rank '+RANKS[wins]+' in '+ev[2]+'!':'A brave attempt! Try again or train in Crystalbrook.';
  if(won){
   records[id]??={};records[id][key]=wins+1;
   if(wins===5)message+=' 🏆 '+cups[EVENTS.indexOf(ev)]+' earned!';
   if(!save())message+=' Progress could not be saved on this device.';
   if(!wins&&key!=='relay'&&medals(id)===5)message+=' Grand Mountain Relay unlocked!';
  }
  byId('mgResult').textContent=message+' Score '+(Math.floor(result*10)/10)+' / '+target+(cheered?' (includes +4 cheer)':'');
  byId('mgCheer').disabled=true;byId('mgCompanion').disabled=false;byId('mgClose').disabled=false;running=false;
  const back=document.createElement('button');back.textContent=won?'View trophy shelf & collect':'Return to competitions';
  back.onclick=()=>{
   render();
   if(won){byId('mgShelf').open=true;byId('mgShelf').scrollIntoView({block:'nearest'})}
  };
  byId('mgResult').appendChild(document.createElement('br'));byId('mgResult').appendChild(back);
 }
 tick();
}
function wire(){
 const ids=['frostfallCompetition','step189FrostCompetition'];
 ids.forEach(id=>{const b=byId(id);if(!b)return;if(b.disabled)b.disabled=false;if(b.hasAttribute('aria-disabled'))b.removeAttribute('aria-disabled');if(!b.dataset.mgReady){b.dataset.mgReady='1';b.innerHTML='🏅 Enter Mountain Games';}b.onclick=open});
}
// Frostfall builds its HUD dynamically, sometimes after the first scene opening.
// Observe new buttons rather than relying on a one-time DOM lookup.
let wirePending=false;
const observer=new MutationObserver(()=>{if(wirePending)return;wirePending=true;queueMicrotask(()=>{wirePending=false;wire()})});
observer.observe(document.documentElement,{childList:true,subtree:true});
// Capture clicks so old 'coming soon' listeners cannot override this action.
document.addEventListener('click',e=>{const b=e.target.closest?.('#frostfallCompetition,#step189FrostCompetition');if(!b)return;e.preventDefault();e.stopImmediatePropagation();open()},true);
window.openFrostfallMountainGames=open;
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{init();wire()});else{init();wire()}
const old=window.openFrostfallScene;if(typeof old==='function')window.openFrostfallScene=function(){const result=old.apply(this,arguments);wire();return result};
})();