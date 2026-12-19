/* Optional first-visit guidance. Opening a tip never changes activity progress. */
(function(){
 const tips={
  greatLibraryScreen:['Library','Curious about a piece of furniture? Open the Collector’s Almanac to see what you’ve collected. Your journals keep track of the friends and encounters you discover.'],
  hearthsteadGardenScreen:['Garden beds','Pick a seed and an empty bed. Your household quests help berries grow. Check the Quest Log to see when you can harvest, then tap the berry total to see your haul.'],
  expeditionDockDrawer:['Creature Expeditions','Choose a destination and difficulty, then pick your travelling companions. Check the requirements before spending sticks. Complete five quests and return to the dock to collect their finds.'],
  workshopDrawer:['Workshop','Pick a recipe to see its ingredients. Short on materials? Send friends to the region that supplies them. Once you craft a decoration, you can place it in your cottage.'],
  woodsBerryGarden:['Wildberry Exploration','Explore a woodland trail with Fern to find seeds. Different trails favor different berries. Take your seeds back to the garden beds in Hearthstead.'],
  egCloverArchiveScreen:['Forgotten Archive','Send Clover exploring once a day. She can bring back a new recipe for your Workshop. Watch for the sparkle on rare gemstone recipes!'],
  brookTrainingScreen:['Training Pools','Choose one available friend to train for free. Complete five household quests, then return here to see which attributes improved. You can track training in the Quest Log.'],
  egMountainGames:['Mountain Competition','Choose a companion, then a rank and a race. Each friend gets two tries per race at each rank every day. Check your chances, then cheer once to help your friend pick up speed. In the relay, each stretch calls for a different skill. Watch where your friend loses ground to decide what to practice in Crystalbrook.']
 };
 const key='egActivityTipsV1',byId=id=>document.getElementById(id);
 function read(k){try{return JSON.parse(localStorage.getItem(k))||{}}catch{return {}}}
 const state=read(key);
 function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{}}
 const settings=byId('settingsDrawer');
 const guide=document.createElement('details');
 guide.className='settings-card';guide.id='egActivityGuide';
 guide.innerHTML='<summary>🌿 Pip’s activity tips</summary><label><input type="checkbox"> Show tips on first visits</label>';
 const toggle=guide.querySelector('input');
 toggle.checked=state.enabled??(read('egPipHearthsteadWelcomeV1').tour!=='skipped');
 toggle.onchange=()=>{state.enabled=toggle.checked;save()};
 for(const [title,copy] of Object.values(tips)){
  const entry=document.createElement('details');
  entry.innerHTML='<summary>'+title+'</summary><p>'+copy+'</p>';
  guide.appendChild(entry);
 }
 (settings.querySelector('.eg-tour-start')||settings.querySelector('.intro')).after(guide);
 const box=document.createElement('dialog');
 box.id='egActivityTip';box.setAttribute('aria-labelledby','egTipTitle');box.setAttribute('aria-describedby','egTipBody');
 box.innerHTML='<img alt="" src="assets/characters/pixel/pip-pixel.png"><small>A tip from Pip</small><h2 id="egTipTitle"></h2><p id="egTipBody"></p><button autofocus>Got it</button><button>Turn off tips</button>';
 document.body.appendChild(box);
 const [ok,off]=box.querySelectorAll('button');
 ok.onclick=()=>box.close();
 off.onclick=()=>{state.enabled=toggle.checked=false;save();box.close()};
 box.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();box.close()}});
 const style=document.createElement('style');
 style.textContent=`
 #egActivityGuide summary,#egActivityGuide label{display:block;padding:10px 0;cursor:pointer}
 #egActivityGuide summary{display:list-item;font-weight:bold}
 #egActivityGuide details{border-top:1px solid #98783855}
 #egActivityTip{box-sizing:border-box;width:min(360px,92vw);max-height:85dvh;margin:auto;padding:20px;background:#fff8e7;color:#324732;border:2px solid #bd9958;border-radius:20px;box-shadow:0 10px 32px #16271955}
 #egActivityTip::backdrop{background:#14281d70}
 #egActivityTip img{float:left;width:52px;height:52px;object-fit:contain;margin-right:12px}
 #egActivityTip h2{font:700 20px Georgia;margin:4px 0 12px}
 #egActivityTip p{clear:both;font:15px/1.5 system-ui;padding-top:8px}
 #egActivityTip button{min-height:44px;padding:8px 14px;border:0;border-radius:12px;background:#466343;color:white;font-weight:bold}
 #egActivityTip button+button{background:transparent;color:#456044;text-decoration:underline}
 `;
 document.head.appendChild(style);
 function check(el){
  const id=el.id;
  if(!el.classList.contains('open')&&!el.open){
   if(box.open&&box.dataset.owner===id)box.close();
   return;
  }
  if(!toggle.checked||state[id]||box.open||!el.getClientRects().length)return;
  if(id==='workshopDrawer'&&!/workshop|craft/i.test(byId('workshopTitle').textContent))return;
  const [title,copy]=tips[id];
  byId('egTipTitle').textContent=title;byId('egTipBody').textContent=copy;
  box.dataset.owner=id;box.showModal();state[id]=true;save();
 }
 const watched=new WeakSet();
 function watch(el){
  if(!el||watched.has(el))return;
  watched.add(el);
  new MutationObserver(()=>check(el)).observe(el,{attributes:true,attributeFilter:['class','open']});
  check(el);
 }
 for(const id of Object.keys(tips))watch(byId(id));
 // Some activity overlays are created only on their first visit.
 new MutationObserver(records=>{
  for(const record of records)for(const node of record.addedNodes)if(Object.prototype.hasOwnProperty.call(tips,node.id))watch(node);
 }).observe(document.body,{childList:true});
})();