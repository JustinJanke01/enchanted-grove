/* Pip's Hearthstead welcome, milestones and gentle returning greetings. */
(function(){
 const KEY='egPipHearthsteadWelcomeV1';
 const getLevel=()=>typeof window.keeperLevel==='function'?window.keeperLevel():1;
 const milestones={
  2:"Oh, look! The Marketplace is ready to welcome you, and the Library's shelves are open too! Perhaps we'll find a little treasure or a story worth keeping.",
  3:"Our garden is ready for its first seeds! And down by the river dock, Creature Expeditions are now open. I wonder what our friends will discover?",
  5:"The Workshop is open! We can finally turn the materials we've gathered into lovely things for our home. I can't wait to see what you make!"
 };
 const greetings=[
  "There you are! I was just listening to the leaves rustle. They sound almost like a lullaby today.",
  "Welcome home, friend. There's no hurry here. We can take the day one little thing at a time.",
  "I saved you the sunniest spot by the cottage. It seemed like just the place to rest a while.",
  "Do you think clouds ever get tired of floating? I hope they find somewhere soft to sleep.",
  "I found a particularly round pebble this morning. I thought you'd appreciate that.",
  "It's lovely having you back. The Grove always feels a little warmer with a friend nearby.",
  "I was going to make a grand plan for today, but then a butterfly distracted me. No regrets!",
  "If all we do today is enjoy the breeze, I'd still call it a very good day.",
  "I think the trees are whispering secrets again. I'll let you know if I learn anything interesting.",
  "Some days are for grand adventures, and some are for warm tea and quiet corners. Both are important.",
  "I saw a tiny mushroom tucked under a fern. It looked like a little umbrella for a beetle.",
  "You're here! Shall we see what the day brings, or simply enjoy being home for a moment?",
  "I hope you know you don't have to finish every quest. Even Keepers deserve a cozy afternoon.",
  "I heard birdsong by the garden this morning. I think the Grove is in a cheerful mood.",
  "Do you suppose acorns dream of becoming oak trees? That's a rather big dream for something so small."
 ];
 let state={};
 try{state=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){}
 const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}};
 const css=document.createElement('style');css.textContent='.eg-pip-welcome[hidden]{display:none!important}.eg-pip-welcome{position:fixed;z-index:55;left:16px;bottom:18px;width:min(380px,calc(100vw - 32px));display:flex;gap:11px;padding:13px;background:#fff8e9f7;border:2px solid #c5a46a;border-radius:18px;box-shadow:0 9px 30px #1b291b70;color:#3d4b34}.eg-pip-welcome img{width:65px;height:65px;flex:none;object-fit:cover;border-radius:16px;border:2px solid #d5bd84}.eg-pip-welcome b{font:700 15px Georgia}.eg-pip-welcome p{font:12px/1.5 Arial;margin:6px 0 10px}.eg-pip-welcome button{padding:7px 10px;border-radius:10px;background:#496b45;color:white;font:700 11px Arial}.eg-pip-welcome .eg-pip-close{float:right;background:transparent;color:#536044;padding:0 4px;font-size:18px}@media(max-width:600px){.eg-pip-welcome{bottom:76px;width:min(340px,calc(100vw - 20px));left:10px;padding:10px}.eg-pip-welcome img{width:48px;height:48px}}';document.head.append(css);
 const panel=document.createElement('section');panel.className='eg-pip-welcome';panel.hidden=true;panel.setAttribute('aria-label','A message from Pip');
 panel.innerHTML='<img src="assets/characters/portraits/pip-portrait.png" alt="Pip"><div style="flex:1"><button class="eg-pip-close" aria-label="Dismiss Pip message">×</button><b>🌿 Pip</b><p></p><button class="eg-pip-action">Thanks, Pip!</button></div>';
 document.body.append(panel);
 const close=()=>{panel.hidden=true;panel.style.display='none'};
 panel.querySelector('.eg-pip-close').onclick=close;
 panel.querySelector('.eg-pip-action').onclick=close;
 function say(message,action){
  panel.querySelector('p').textContent=message;
  const btn=panel.querySelector('.eg-pip-action');btn.textContent=action?'📜 Open Quest Log':'Thanks, Pip!';
  btn.onclick=action?()=>{close();if(typeof window.openDrawer==='function')window.openDrawer('quests')}:close;
  panel.hidden=false;panel.style.display='flex';
 }
 function isHearthstead(){
  const main=document.getElementById('viewport');if(!main)return false;
  const blockers=['.woods-scene.open','.meadow-scene.open','.crystalbrook-scene.open','#homeInteriorScreen.open','#greatLibraryScreen.open','#hearthsteadGardenScreen.open','#worldMapDrawer.open','#frostfallScene.open','#suncrestScene.open'];
  return !blockers.some(s=>document.querySelector(s));
 }
 let lastLevel=getLevel(),wasHere=false,lastGreeting=-1;
 function greet(){
  const n=getLevel();
  if(!state.introduced&&n===1){
   state.introduced=true;save();
   say("Oh, hello! I'm Pip, and I'm so glad you're here in Hearthstead! This is our little home in the Grove. There are plenty of adventures ahead, but first, why not peek at the Quest Log? I think a few corners of Hearthstead could use some tidying. Every small act of care helps our home flourish!",true);return;
  }
  if(n>Number(state.lastMilestone||1)){
   const eligible=Object.keys(milestones).map(Number).filter(x=>x<=n&&x>Number(state.lastMilestone||1));
   state.lastMilestone=n;save();
   if(eligible.length){say(eligible.map(x=>milestones[x]).join(' '));return}
  }
  lastGreeting=(lastGreeting+1)%greetings.length;
  say(greetings[lastGreeting]);
 }
 // A completed level-up is handled on the next return to Hearthstead,
 // after the level celebration has been dismissed.
 const priorRender=window.renderKeeper;
 if(typeof priorRender==='function')window.renderKeeper=function(){const result=priorRender.apply(this,arguments);const n=getLevel();if(n>lastLevel){state.pendingMilestone=n;save()}lastLevel=n;return result};
 function enter(){
  if(!isHearthstead()){if(wasHere){wasHere=false;close()}return}
  if(!wasHere){wasHere=true;
   if(state.pendingMilestone){state.lastMilestone=Math.min(Number(state.lastMilestone||1),Number(state.pendingMilestone)-1);delete state.pendingMilestone;save()}
   greet();
  }
 }
 // Observe screen transitions, including navigation through region and interior close buttons.
 const observer=new MutationObserver(()=>enter());
 // Observe only scene containers. Watching every class change in the entire
 // game can overwhelm the map's pointer and zoom interactions.
 ['homeInteriorScreen','greatLibraryScreen','hearthsteadGardenScreen','worldMapDrawer','woodsScene','meadowScene','crystalbrookScene','frostfallScene','suncrestScene'].forEach(id=>{
  const el=document.getElementById(id);
  if(el)observer.observe(el,{attributes:true,attributeFilter:['class']});
 });
 enter();
 window.egPipHearthsteadGreeting=()=>{if(isHearthstead())greet()};
})();
