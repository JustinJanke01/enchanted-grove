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
let eventId='',companionId='pip',running=false,cheered=false;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(records));return true}catch(e){return false}};
const byId=id=>document.getElementById(id);
const known=()=>{const defs=typeof egCreatureDefs!=='undefined'?egCreatureDefs:[];return defs.filter(d=>d.id==='pip'||(typeof egCreatureKnown==='function'&&egCreatureKnown(d.id))||!!egWorld?.creatures?.[d.id]?.welcomed)};
const progress=(id,ev)=>Number(records[id]?.[ev]||0);
window.egRelayBanner.sync(records);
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
 #egMountainGames .mg-row{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:12px 0}
 #egMountainGames .mg-primary{background:#4c7657;color:#fff!important;border-color:#4c7657}
 #egMountainGames .mg-stage{background:#e9f0e6;border-radius:13px;padding:14px;margin-top:12px;min-height:95px}
 #egMountainGames .mg-result{font-weight:bold;margin:10px 0}
 #egMountainGames [hidden]{display:none!important}
 #egMountainGames .mg-panel{box-sizing:border-box;background:linear-gradient(#e7f3f8,#fff9eb);color:#23435a}
 #egMountainGames .mg-top h2,#egMountainGames h3{color:#254159}
 #egMountainGames .mg-events button{background:#fffdf6;color:#284660;border-color:#b0c9d4}
 #egMountainGames .mg-events button.selected,#egMountainGames .mg-primary{background:#295378;color:white;border-color:#295378}
 #egMountainGames .mg-stage{background:#fffdf5;border:1px solid #cbdae1}
 #egMountainGames .mg-events small{font-size:12px;line-height:1.35}
 #egMountainGames .mg-events button:disabled{background:#e2e5e6;color:#555f66;border-color:#c7cdcf;filter:grayscale(1);opacity:1;cursor:default}
 #mgRanks{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:4px;margin:6px 0}
 #egMountainGames #mgRanks button{padding:4px 0;min-height:42px;font:bold 16px Georgia}
 #egMountainGames #mgRanks button[aria-pressed=true]{background:#ffe7a7;border-color:#b58127;color:#513608;box-shadow:inset 0 -2px #c59a46}
 #mgGuide{margin:8px 0;font-size:14px}
 #mgRankPicker{margin-top:12px}
 #mgEnter{margin-top:10px}
 #mgShelf{background:#fffaf0;border:1px solid #cbb98e;border-radius:13px;margin:10px 0;padding:10px 12px}
 #mgSummary{cursor:pointer;font:bold 15px/1.5 Georgia;color:#284865}
 #mgCups{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
 #mgCups article{display:grid;align-content:start;text-align:center;background:#edf1f3;border:1px solid #d4dfe6;border-radius:9px;padding:7px 3px;font-size:12px}
 #mgCups article.earned{background:linear-gradient(#fff5c9,#ffe4a1);border-color:#c39b45;color:#684716}
 #mgCups span{font-size:24px}
 #mgCollect{width:100%;margin-top:10px}
 #mgReceipt{display:block;text-align:center;color:#265536}
 #mgDetail .mg-forecast{display:flex;align-items:center;justify-content:space-between;gap:6px;margin:12px 0 6px;padding:10px 12px;border-radius:12px;background:#dbecef;font: bold 15px Georgia}
 #mgDetail .mg-forecast strong{background:#254960;color:#ffedb9;border-radius:20px;padding:5px 12px;font-size:17px}
 #mgStage{text-align:center}
 #mgRound{font: bold 19px Georgia}
 #mgCourse{border-radius:14px;overflow:hidden;margin:10px -8px;background:#20445c}
 #mgVista{background:linear-gradient(transparent 26%,#102e48ec),url('assets/world-and-regions/frostfall-aurora.webp') center 35%/cover;color:white;height:94px;display:flex;flex-direction:column;justify-content:flex-end;padding:8px;text-shadow:0 1px 4px #092037}
 #mgVista b{font: bold 21px Georgia;color:#fff0c0}
 #mgVista span{font:14px Georgia}
 #mgLanes{padding:20px 30px 0;background:linear-gradient(165deg,#b6deea,#f6fcff 55%,#b4d7e6);position:relative;isolation:isolate}
 #mgGates{position:absolute;inset:0 30px;display:flex;border-right:4px double #315d71}
 #mgGates span{flex:1;border-left:1px dashed #527c935e;text-align:center;font-size:14px;padding-top:3px}
 #mgGates span.active{background:#ffde7945}
 .mgLane{position:relative;height:65px;border-bottom:2px solid #fff9}

 .mgLane.mine{border-bottom-color:#d19833}
 .mgRunner{position:absolute;bottom:0;left:0;width:42px;margin-left:-21px;will-change:transform}
 .mgRunner:after{content:'';display:block;position:absolute;bottom:0;left:7px;width:28px;height:6px;background:#23597040;border-radius:50%;z-index:-1}
 .mgRunner img,.mgRunner svg{width:42px;height:42px;object-fit:contain;display:block;animation:mgBound var(--stride,.44s) ease-in-out infinite}
 .mgRunner i{position:absolute;right:-7px;bottom:0;font:16px Georgia}
 .mgRunner[data-leg=strength] i{font-size:0;width:19px;height:19px;border-radius:46% 54% 42% 52%;background:linear-gradient(135deg,#f1fcff 18%,#9bb6c7 20% 40%,#567085 42% 68%,#374c63 70%);border:1px solid #334b66;animation:mgRoll 1s linear infinite}
 .mgRunner[data-leg=magic]{filter:drop-shadow(0 0 4px #9a63ed)}
 .mgRunner.done *{animation:none!important}
 .mgRunner em{position:absolute;top:-12px;left:50%;transform:translateX(-50%);font:bold 11px Arial;background:#23455d;color:white;border-radius:10px;padding:2px 6px;white-space:nowrap}
 .mine em{background:#ffdf83;color:#523404}
 #mgNarration{margin:10px auto;min-height:2.4em;font:15px/1.25 Georgia}
 #mgCourse footer{padding:8px;color:#f5fbff;font:14px Georgia}
 #mgResult button{margin-top:10px}
 @keyframes mgBound{0%,100%{transform:translateY(0) rotate(3deg)}50%{transform:translateY(-5px) rotate(-5deg)}}
 @keyframes mgRoll{to{transform:rotate(360deg)}}
 @media(prefers-reduced-motion:reduce){#mgCourse *{animation:none!important}}
 #mgDetail .mg-attributes{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;margin:12px 0 4px}
 #mgDetail .mg-attributes span{background:#fffdf6;border:1px solid #c8d9df;border-radius:10px;text-align:center;padding:6px 0;color:#34526a;font:bold 11px Arial}
 #mgDetail .mg-attributes b{display:block;font:bold 18px Georgia;margin-top:2px}
 #mgDetail .mg-attributes .focus{background:#ffe6a4;border-color:#af792e;color:#533607;box-shadow:inset 0 -2px #d29b43}
 #mgDetail .mg-equipped{color:#285b46;font-weight:bold}
 #mgDetail small{font-size:12px}
 #egMountainGames #mgEnter{width:100%}
 @media(max-width:540px){#mgCups{grid-template-columns:repeat(2,minmax(0,1fr))}}
 @media(max-width:540px){#egMountainGames .mg-panel{padding:13px}#egMountainGames .mg-events{grid-template-columns:repeat(2,minmax(0,1fr))}}
 `;document.head.appendChild(css);
 const overlay=document.createElement('div');overlay.id='egMountainGames';overlay.innerHTML=`<section class="mg-panel" role="dialog" aria-modal="true" aria-labelledby="mgTitle"><div class="mg-top"><div><small>❄️ FROSTFALL PEAKS</small><h2 id="mgTitle">Mountain Games</h2></div><button id="mgClose">✕ Close</button></div><p>Win a medal in each of the five trials with the same companion to unlock the Grand Mountain Relay.</p><div class="mg-row"><label for="mgCompanion">Companion</label><select id="mgCompanion"></select></div><details id="mgShelf"><summary id="mgSummary"></summary><p>Reach S rank to earn each trophy. Every new medal earns 1 Frostcrystal. Relay medals also earn 1 stick, with 2 bonus gemstones at S rank.</p><div id="mgBanner"></div><div id="mgCups"></div><button type="button" class="mg-primary" id="mgCollect"></button><output id="mgReceipt" aria-live="polite"></output></details><div id="mgRankPicker"><b>Choose a rank</b><div id="mgRanks" role="group" aria-label="Race rank"></div><p id="mgGuide"></p><b>Choose a race</b><br><small>Two tries per companion, race and rank. Resets at midnight.</small></div><div class="mg-events" id="mgEvents"></div><div id="mgDetail"></div><div class="mg-stage" id="mgStage" hidden><strong id="mgRound"></strong><div id="mgCourse"><div id="mgVista"></div><div id="mgLanes"></div><footer id="mgOrder"></footer></div><p id="mgNarration"></p><button id="mgCheer">📣 Cheer!</button><div class="mg-result" id="mgResult" aria-live="polite"></div></div></section>`;
 document.body.appendChild(overlay);
 byId('mgClose').onclick=close;
 byId('mgCollect').onclick=collect;
 overlay.addEventListener('click',e=>{if(e.target===overlay)close()});
 byId('mgCompanion').onchange=e=>{companionId=e.target.value;eventId='';render()};
}
function open(){if(running)return;init();byId('egMountainGames').classList.add('open');render()}
function close(){if(running)return;clearTimeout(resetTimer);byId('egMountainGames')?.classList.remove('open')}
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
 byId('mgBanner').innerHTML=window.egRelayBanner.preview();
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
const singles=EVENTS.slice(0,5);
const medals=id=>singles.filter(e=>progress(id,e[0])>0).length;
const label=k=>k[0].toUpperCase()+k.slice(1);
const paths=[
 ['Snowdash','Sprinting over the frozen stream','❄️'],
 ['Boulder Bend','Rolling a granite stone uphill','🪨'],
 ['Prism Pass','Reading the crystal trail','💎'],
 ['Everpine Ridge','Trekking through deep drifts','🌲'],
 ['Aurora Gate','Lighting the way to the summit','✨']
];
function courseFor(id,ev){
 const stats=egExpeditionStats(id);
 const legs=ev[0]==='relay'?singles:[ev];
 return legs.map(e=>{
  const i=singles.indexOf(e);
  return {stat:e[3],value:Number(stats[e[3]])||0,path:paths[i]};
 });
}
// A stronger attribute shortens just its own leg. Keep even the widest mismatches watchable.
function duration(value,target,legs){
 return (legs===1?8200:3650)*(1-.65*Math.tanh((value-target)/(8+target*.52)));
}
function splits(course,target,form,rival=0){
 return course.map(({value},i)=>duration(rival?target+rival*[2,-2,1,-1,0][i]+form:value+form,target,course.length));
}
const total=times=>times.reduce((a,b)=>a+b,0);
function forecast(course,target){
 // Sample the same race conditions as the live field, without a cheer.
 let wins=0;
 const forms=[-6,-4,-2,0,2,4,6];
 const rivals=[1,-1].map(side=>forms.map(f=>total(splits(course,target,f,side))));
 for(const f of forms){
  const time=total(splits(course,target,f));
  for(const a of rivals[0])for(const b of rivals[1])if(time<=Math.min(a,b))wins++;
 }
 const chance=wins/forms.length**3;
 return chance<.2?'Poor':chance<.45?'OK':chance<.75?'Good':'Great';
}
function summary(id,name,ev,target){
 const base=egWorld.creatures[id]?.stats||{};
 const totals=egExpeditionStats(id);
 const boosted=singles.find(e=>totals[e[3]]>Number(base[e[3]]));
 const strip='<div class="mg-attributes">'+singles.map(e=>{
  const k=e[3],focus=ev?.[3]==='all'||ev?.[3]===k;
  return `<span class="${focus?'focus':''}" title="${label(k)}" aria-label="${label(k)} ${totals[k]||0}${focus?', race focus':''}">${k.slice(0,3).toUpperCase()}<b>${totals[k]||0}</b></span>`;
 }).join('')+'</div>'+(boosted?`<small class="mg-equipped">Gear included · +5 ${label(boosted[3])}</small>`:'');
 if(!target)return strip;
 const course=courseFor(id,ev);
 return strip+`<div class="mg-forecast"><span>${name} · Chance of winning</span><strong>${forecast(course,target)}</strong></div>
 <small>${course.length===1?course[0].path[1]+' calls for '+label(ev[3])+'.':'Dash, roll a boulder, read the crystals, cross the drifts and light the aurora. Every attribute gets a turn.'}</small>`;
}
const ATTEMPTS='eg_frostfall_daily_races_v1';
let tier=0,resetTimer;
function daily(){
 const day=new Date().toDateString();
 try{
  const data=JSON.parse(localStorage.getItem(ATTEMPTS));
  if(data?.day===day&&data.used)return data;
 }catch{}
 return {day,used:{}};
}
function entry(id,key,rank,data){
 const won=progress(id,key),slot=[id,key,rank].join('/');
 const left=Math.max(0,2-(Number(data.used[slot])||0));
 let reason='';
 if(won>rank)reason='✓ Won';
 else if(key==='relay'&&medals(id)<5)reason='Win all five trials';
 else if(won<rank)reason='Win rank '+RANKS[rank-1]+' first';
 else if(!left)reason='Out of tries today';
 return {reason,left,slot};
}
function scheduleReset(){
 clearTimeout(resetTimer);
 const midnight=new Date();
 midnight.setHours(24,0,0,0);
 resetTimer=setTimeout(()=>{
  if(byId('egMountainGames').classList.contains('open')&&!running&&byId('mgStage').hidden)render();
 },Math.max(100,midnight-Date.now()+50));
}
function render(){
 if(running)return;
 const friends=known();
 if(!friends.some(f=>f.id===companionId))companionId=friends[0]?.id||'pip';
 const id=companionId,data=daily(),target=TARGETS[tier];
 byId('mgStage').hidden=true;
 byId('mgShelf').hidden=false;renderShelf();
 byId('mgEvents').hidden=false;byId('mgDetail').hidden=false;
 byId('mgRankPicker').hidden=false;
 byId('mgRanks').innerHTML=RANKS.map((r,i)=>{
  const complete=EVENTS.every(e=>progress(id,e[0])>i);
  return `<button type="button" data-rank="${i}" aria-label="Rank ${r}${complete?', completed':''}" aria-pressed="${tier===i}">${r}${complete?' ✓':''}</button>`;
 }).join('');
 byId('mgRanks').querySelectorAll('button').forEach(b=>b.onclick=()=>{
  tier=Number(b.dataset.rank);eventId='';render();
 });
 byId('mgGuide').innerHTML=`<b>Rank ${RANKS[tier]} · Aim for ${target+3}</b> in the featured stat, or around ${target+3} in each for the relay. Gear counts.`;
 byId('mgEvents').innerHTML=EVENTS.map(([key,icon,title,stat])=>{
  const {reason,left}=entry(id,key,tier,data);
  const status=reason||(left===1?'1 try left':'2 tries left');
  return `<button type="button" data-event="${key}" aria-pressed="${key===eventId}" ${reason?'disabled':''} class="${key===eventId?'selected':''}">${icon} ${title}<small>${stat==='all'?'All five':label(stat)} · ${status}</small></button>`;
 }).join('');
 byId('mgEvents').querySelectorAll('button').forEach(b=>b.onclick=()=>{eventId=b.dataset.event;render()});
 const ev=EVENTS.find(e=>e[0]===eventId);
 const canEnter=ev&&!entry(id,eventId,tier,data).reason;
 const stats=summary(id,friends.find(f=>f.id===id)?.name||'Companion',ev,canEnter?target:null);
 byId('mgDetail').innerHTML=stats+(canEnter?`<button type="button" id="mgEnter" class="mg-primary">Race · Rank ${RANKS[tier]}</button>`:'');
 if(canEnter)byId('mgEnter').onclick=start;
 scheduleReset();
}
function hare(color){
 return `<svg viewBox="0 0 48 48" aria-hidden="true"><g fill="#fffaf1" stroke="#53778d" stroke-width="1.6"><circle cx="7" cy="30" r="5"/><ellipse cx="19" cy="31" rx="12" ry="10"/><ellipse cx="17" cy="39" rx="9" ry="4"/><ellipse cx="32" cy="38" rx="7" ry="3"/><path d="M27 19Q6 1 17 3Q25 4 31 15Q26 -3 34 4Q39 9 36 18"/><ellipse cx="33" cy="22" rx="11" ry="10"/></g><circle cx="37" cy="20" r="2" fill="#24405c"/><path d="M21 25Q28 32 37 30L35 35Q27 36 20 30L6 24L18 23Z" fill="${color}"/><circle cx="43" cy="24" r="2" fill="#cf816d"/></svg>`;
}
function distance(times,elapsed){
 let leg=0;
 while(leg<times.length&&elapsed>=times[leg])elapsed-=times[leg++];
 return leg===times.length?leg:leg+elapsed/times[leg];
}
function start(){
 const id=companionId,key=eventId,ev=EVENTS.find(e=>e[0]===key),friend=known().find(f=>f.id===id);
 const wins=tier,target=TARGETS[wins];
 if(running||!friend||!ev||!target)return;
 const data=daily(),attempt=entry(id,key,wins,data);
 if(attempt.reason){render();return}
 data.used[attempt.slot]=3-attempt.left;
 try{localStorage.setItem(ATTEMPTS,JSON.stringify(data))}
 catch{byId('mgGuide').textContent='Unable to save tries. Check device storage and try again.';return}
 byId('mgRankPicker').hidden=true;
 const name=friend.name,course=courseFor(id,ev),length=course.length;
 const form=()=>Math.floor(Math.random()*7)*2-6;
 const roll=form(),times=[splits(course,target,roll),splits(course,target,form(),1),splits(course,target,form(),-1)];
 const names=[name,'Flurry','Rime'];
 byId('mgShelf').open=false;byId('mgShelf').hidden=true;
 running=true;cheered=false;
 byId('mgEvents').hidden=true;byId('mgDetail').hidden=true;byId('mgStage').hidden=false;
 byId('mgCompanion').disabled=true;byId('mgClose').disabled=true;
 const cheer=byId('mgCheer');
 cheer.hidden=false;cheer.disabled=false;cheer.textContent='📣 Cheer for '+name;
 byId('mgResult').textContent='';
 byId('mgRound').textContent=ev[2]+' · Rank '+RANKS[wins];
 const lanes=byId('mgLanes');
 lanes.innerHTML='<div id="mgGates">'+course.map(l=>'<span>'+l.path[2]+'</span>').join('')+'</div>'+
 [1,0,2].map(i=>`<div class="mgLane ${i===0?'mine':''}"><div class="mgRunner" id="mgRunner${i}"><em>${names[i]}</em>${i?hare(i===1?'#bf5267':'#5160ab'):'<img alt="" src="assets/characters/pixel/'+id+'-pixel.png">' }<i></i></div></div>`).join('');
 const runners=names.map((_,i)=>byId('mgRunner'+i));
 const gates=byId('mgGates').children;
 const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 let elapsed=0,last=performance.now(),previous=-1,lastPlace=0,paint=-1;
 const panel=byId('mgStage').closest('.mg-panel');
 panel.scrollTop=0;
 cheer.onclick=()=>{
  if(!running||cheered||elapsed>=total(times[0]))return;
  cheered=true;cheer.disabled=true;cheer.textContent='Cheered!';
  const at=distance(times[0],elapsed),leg=Math.floor(at);
  if(leg>=length)return;
  const boosted=splits(course,target,roll+4);
  // Keep completed legs and the elapsed fraction intact when changing pace.
  const fraction=at-leg;
  const saved=fraction*(times[0][leg]-boosted[leg]);
  times[0].splice(leg,length,...boosted.slice(leg));
  offset=saved;
 };
 let offset=0;
 function tick(now){
  elapsed+=Math.max(0,now-last);last=now;
  const pos=times.map((t,i)=>distance(t,elapsed-(i?0:offset)));
  const ends=times.map((t,i)=>total(t)+(i?0:offset));
  const finished=elapsed>=ends[0];
  const place=1+pos.slice(1).filter((p,i)=>finished?ends[i+1]<ends[0]:p>pos[0]).length;
  if(elapsed-paint>=(reduce?600:33)||previous<0||finished){
   paint=elapsed;
   const width=lanes.clientWidth-60;
   runners.forEach((node,i)=>{
    const leg= Math.min(length-1,Math.floor(pos[i])),part=course[leg];
    node.style.transform='translateX('+width*pos[i]/length+'px)';
    if(node.dataset.leg!==part.stat){
     node.dataset.leg=part.stat;
     node.querySelector('i').textContent=part.stat==='agility'?'':part.path[2];
    }
    if(pos[i]>=length)node.classList.add('done');
    node.style.setProperty('--stride',Math.min(.7,times[i][leg]/(length===1?18:9))+'s');
   });
   const step=Math.min(length-1,Math.floor(pos[0])),part=course[step];
   if(step!==previous||lastPlace!==place){
    if(previous>=0)gates[previous].classList.remove('active');
    gates[step].classList.add('active');
    byId('mgVista').innerHTML='<b>'+part.path[0]+'</b><span>'+part.path[1]+'</span>';
    byId('mgOrder').textContent=name+' · '+['Leading','Second','Third'][place-1]+' · '+label(part.stat);
    byId('mgNarration').textContent=lastPlace>place?name+(place===1?' takes the lead at ':' gains a place at ')+part.path[0]+'!':
     part.value>target?name+'’s '+part.stat+' training shines here!':part.value<target?name+' is working hard to keep pace.':'A close match on this stretch!';
    previous=step;lastPlace=place;
   }
  }
  if(finished)finish(place);else requestAnimationFrame(tick);
 }
 function finish(place){
  const won=place===1;
  cheer.hidden=true;
  runners.forEach(node=>node.classList.add('done'));
  const slow=course.reduce((a,b)=>a.value<=b.value?a:b);
  byId('mgOrder').textContent=name+' · '+['First','Second','Third'][place-1]+' place';
  byId('mgNarration').textContent=won?'The summit bells ring for '+name+'!':'Try training '+label(slow.stat)+' for '+slow.path[0]+' in Crystalbrook.';
  let message=won?'🏅 '+name+' earned rank '+RANKS[wins]+' in '+ev[2]+'!':'A brave attempt! '+(entry(id,key,wins,daily()).left?'You can race again today.':'No tries left for this race today. Come back tomorrow!');
  if(won){
   records[id]??={};records[id][key]=wins+1;
   if(wins===5)message+=' 🏆 '+cups[EVENTS.indexOf(ev)]+' earned!';
   if(!save())message+=' Progress could not be saved on this device.';
   if(!wins&&key!=='relay'&&medals(id)===5)message+=' Grand Mountain Relay unlocked!';
  }
  byId('mgResult').textContent=message;
  if(won&&key==='relay')window.egRelayBanner.celebrate(records,id,byId('mgResult'));
  byId('mgCheer').disabled=true;byId('mgCompanion').disabled=false;byId('mgClose').disabled=false;running=false;
  const back=document.createElement('button');back.textContent=won?'View trophy shelf & collect':'Return to competitions';
  back.onclick=()=>{
   render();
   if(won){byId('mgShelf').open=true;byId('mgShelf').scrollIntoView({block:'nearest'})}
  };
  byId('mgResult').appendChild(document.createElement('br'));byId('mgResult').appendChild(back);
 }
 tick(last);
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