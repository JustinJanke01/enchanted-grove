/* Hearthstead level milestones and unlock celebration. */
(function(){
 const unlocks={2:[['📚','Library'],['🧺','Marketplace']],3:[['🌱','Garden'],['🛶','Creature Expeditions']],5:[['🔨','Workshop']]};
 const gates=[['.hotspot.gardens',3,'Garden'],['.hotspot.dock',3,'Creature Expeditions'],['.hotspot.workshop',5,'Workshop'],['.hotspot.market',2,'Marketplace']];
 const style=document.createElement('style');
 style.textContent='.eg-level-lock{opacity:.75;filter:grayscale(.65)}.eg-level-lock:after{content:attr(data-lock);font:700 10px Arial;background:#384b39;color:#fff7db;padding:3px 6px;border-radius:10px;margin-left:4px}.eg-level-modal{position:fixed;inset:0;z-index:2147483647;background:#14291dbb;display:flex;align-items:center;justify-content:center;padding:20px}dialog.eg-level-modal{margin:0;border:0;width:100%;height:100%;max-width:none;max-height:none;box-sizing:border-box}dialog.eg-level-modal::backdrop{background:transparent}dialog.eg-level-modal:not([open]){display:none}.eg-level-card{max-height:85vh;max-height:85dvh;overflow:auto;overscroll-behavior:contain;box-sizing:border-box;width:min(420px,100%);padding:28px 22px;text-align:center;border:3px solid #d3ad60;border-radius:24px;background:linear-gradient(145deg,#fff9e8,#e9eedb);box-shadow:0 20px 65px #102018aa;color:#344b35}.eg-level-card h2{font:700 29px Georgia;margin:12px 0}.eg-level-card p{font:14px/1.5 Arial}.eg-level-card ul{list-style:none;padding:0;text-align:left;margin:16px auto;max-width:300px}.eg-level-card li{padding:8px 10px;background:#fff8e6;border-radius:9px;margin:6px 0}.eg-level-card button{padding:12px 30px;background:#496b45;color:white;border-radius:12px;font:bold 14px Arial}';
 document.head.appendChild(style);
 let lastLevel=null,queue=[],showing=false;
 function level(){return typeof window.keeperLevel==='function'?window.keeperLevel():1}
 function refresh(){
  const n=level();
  gates.forEach(([selector,minimum,name])=>{
   document.querySelectorAll(selector).forEach(el=>{
    const locked=n<minimum;
    el.classList.toggle('eg-level-lock',locked);
    if(locked)el.dataset.lock='Lv '+minimum;else delete el.dataset.lock;
    el.setAttribute('aria-label',name+(locked?' — unlocks at level '+minimum:''));
   });
  });
  document.querySelectorAll('.hotspot.square,.hotspot.library').forEach(el=>{el.hidden=true;el.style.setProperty('display','none','important')});
 }
 // Native modal dialogs sit above the game's stacked panels, even at their
 // maximum z-index. Keep the legacy overlay for older browser engines.
 window.egShowLevelNotice=function(overlay,button){
   document.body.appendChild(overlay);
   if(typeof overlay.showModal==='function'){
     overlay.addEventListener('cancel',event=>event.preventDefault());
     try {overlay.showModal()} catch (_) {overlay.setAttribute('open','')}
   }else{
     overlay.setAttribute('open','');
   }
   button.focus({preventScroll:true});
 };
 function showNext(){
  if(showing||!queue.length)return;
  showing=true;const n=queue.shift(),newThings=[...(unlocks[n]||[])];
  // Read the same region definitions used by the World Map, so unlock notices stay in sync.
  if(typeof regions!=='undefined'&&Array.isArray(regions))regions.filter(r=>Number(r.unlockLevel)===n&&r.id!=='hearthstead').forEach(r=>newThings.push([r.icon||'🗺️',r.name+' — New World Map area']));
  const overlay=document.createElement('dialog');overlay.className='eg-level-modal';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label','Level '+n+' reached');
  const card=document.createElement('div');card.className='eg-level-card';
  const heading=document.createElement('h2');heading.textContent='✨ Level '+n+'! ✨';
  const title=document.createElement('p');title.textContent='Congratulations, Keeper! '+(typeof window.levelTitle==='function'?window.levelTitle(n):'Your adventure continues')+'.';
  card.append(Object.assign(document.createElement('div'),{textContent:'🌟',style:'font-size:48px'}),heading,title);
  const label=document.createElement('p');label.textContent=newThings.length?'Newly unlocked:':'Your Grove grows stronger with every quest!';card.append(label);
  if(newThings.length){const ul=document.createElement('ul');newThings.forEach(([emoji,name])=>{const li=document.createElement('li');li.textContent=emoji+' '+name;ul.append(li)});card.append(ul)}
  const btn=document.createElement('button');btn.textContent='Continue Adventure';btn.onclick=()=>{overlay.remove();showing=false;showNext()};card.append(btn);overlay.append(card);window.egShowLevelNotice(overlay,btn);
 }
 function check(){const n=level();if(lastLevel!==null&&n>lastLevel){for(let i=lastLevel+1;i<=n;i++)queue.push(i);showNext()}lastLevel=n;refresh()}
 const previous=window.renderKeeper;
 if(typeof previous==='function')window.renderKeeper=function(){const r=previous.apply(this,arguments);check();return r};
 const originals={};
 [['openHearthsteadGarden',3,'Garden'],['openCreatureExpeditions',3,'Creature Expeditions'],['openWorkshop',5,'Workshop'],['openGreatLibrary',2,'Library'],['openHearthsteadMarket',2,'Marketplace']].forEach(([name,minimum,label])=>{
  const old=window[name];if(typeof old!=='function')return;originals[name]=old;
  window[name]=function(){if(level()<minimum){if(typeof window.showToast==='function')window.showToast('🔒 '+label+' unlocks at Keeper Level '+minimum+'.');return}return old.apply(this,arguments)};
 });
 // Establish current level without replaying older achievements.
 lastLevel=level();refresh();
 window.addEventListener('pageshow',refresh);
 window.egRefreshLevelUnlocks=refresh;
})();
