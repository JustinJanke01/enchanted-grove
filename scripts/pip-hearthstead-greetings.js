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
  "Do you suppose acorns dream of becoming oak trees? That's a rather big dream for something so small.",
  "Fern tried to teach me to hop across the stepping stones. I made it exactly one stone before deciding walking is quite wonderful.",
  "Clover says the best gardens grow with patience. I think that goes for friendships, too.",
  "Brook found a stone shaped like a heart. He's keeping it safe beside the water.",
  "I packed an adventure snack, then ate it while deciding where to adventure. A very successful morning!",
  "The lanterns look especially golden tonight. Perhaps the stars are feeling a little competitive.",
  "I tidied my little shelf and found three things I'd forgotten I loved. What a splendid surprise!",
  "Marigold sang a tune so lovely that even the breeze seemed to stop and listen.",
  "Tansy says snowflakes never land in quite the same way. Isn't that a marvelous thought?",
  "Would you like to know a secret? Sometimes I talk to the flowers. They are excellent listeners.",
  "A small task done with love is still a very big kind of magic.",
  "I put the kettle on for us. Then I remembered I hadn't filled it with water. Nearly perfect!",
  "I saw a snail crossing the path and decided not to rush him. He seemed to have somewhere important to be.",
  "Every cottage has a story. Ours is written in all the little things we care for.",
  "I've been collecting nice words today. So far my favorite is 'hush'. It sounds exactly like it feels.",
  "The Grove has plenty of room for slow mornings and second tries.",
  "Do you think the moon ever peeks through the clouds just to see how we're doing?",
  "An acorn fell right beside me. I think the oak tree was trying to say hello.",
  "I was practicing my brave adventurer face. Clover said I looked like I'd smelled a lemon.",
  "There's a soft patch of moss by the path that feels like a pillow made for forest folk.",
  "I heard the river laughing over its stones. Brook insists that's just how rivers talk.",
  "If today feels busy, we can choose one small thing and let that be enough.",
  "I found a feather near the garden. I wonder what story it carried here.",
  "I made a list of important things: tea, sunshine, friends, and remembering where I put my list.",
  "The morning dew made every leaf sparkle. It was like the Grove had dressed up just for us.",
  "Sometimes the best adventure is coming home and finding everything just as cozy as you left it.",
  "I've been thinking of names for the clouds. That fluffy one is definitely a Biscuit.",
  "There's a little breeze today that smells like fresh earth and new beginnings.",
  "I think our cottage looks happiest when it's full of stories, not when everything is perfect.",
  "Would you believe I lost an acorn in my own pocket? Found it beside a very old crumb.",
  "I love the sound of footsteps coming home. It means another story is about to begin.",
  "Even the tallest trees started out as something small. We can grow at our own pace.",
  "Perhaps we'll discover something wonderful today. Perhaps we'll discover a good place to sit. Either would be lovely.",
  "Someone left a tiny daisy by my doorstep. I suspect a very thoughtful bunny.",
  "I was watching the fireflies last evening. They seemed to be writing secret letters in the dark.",
  "Let's make Hearthstead a little brighter today, one cheerful corner at a time.",
  "Have you ever noticed how the light changes in the reading loft? It makes every book look like a treasure.",
  "I tried to count all the stars last night. I got sleepy somewhere around twenty-seven.",
  "The garden doesn't mind if we visit for only a minute. It's always happy to see us.",
  "I think the best treasures are the ones that remind us of a good day.",
  "There's no race to finish everything. The Grove will be here tomorrow, and so will I.",
  "I polished a little lantern this morning. Now it shines like it's holding a piece of sunset.",
  "Sometimes I wonder what the trees would write if they kept journals. Probably lots of weather reports.",
  "I found a perfect spot for a picnic. It has shade, flowers, and absolutely no ants so far.",
  "Today feels like a good day to put something back where it belongs and call that a victory.",
  "I'm glad you're here. I was saving a little bit of sunshine to share with you.",
  "Do you want to help me decide which path to wander today? I always like adventures better with you.",
  "I saw something lovely by the garden and immediately thought, 'I wish my friend were here to see this!'",
  "Would you sit with me for a moment? The breeze is telling a very long story, and I'd love some company.",
  "You make Hearthstead feel like home, you know. Not because everything is tidy, but because you're here.",
  "I've been wondering what your favorite corner of the cottage is. Mine changes every time you decorate!",
  "Look at what we've made together! Even the smallest improvements feel special when we share them.",
  "If you've had a long day, I saved you a cozy spot by the fire. I'll keep you company.",
  "Shall we check on the garden together? I think the seedlings like hearing your footsteps.",
  "Sometimes I get a little nervous before an adventure. It helps knowing you're coming along.",
  "I was hoping you'd stop by! I have a very important question: tea first, or a little exploring?",
  "Did you notice how the lanterns glow when we come home? I like to imagine they're welcoming you.",
  "You've been doing so much for the Grove. I hope you'll let it take care of you sometimes, too.",
  "Could you help me choose a name for that cloud? I was thinking 'Fluffy Turnip,' but I'm open to suggestions.",
  "Every time you visit, I wonder what little story we'll add to Hearthstead today.",
  "Do you remember when this place felt new? Look how much we've discovered together.",
  "I'd love to show you the flowers I found, but I might need your help remembering which path they're on.",
  "If you'd rather rest than quest today, I'll happily sit beside you and watch the butterflies.",
  "I think Fern wants to show you something, but she's being terribly mysterious about it.",
  "You're just in time! I was about to take a tiny walk and could use a very good walking companion.",
  "I found a smooth pebble for you. It isn't magical, as far as I know, but it is exceptionally smooth.",
  "I like that we can make plans together and still change our minds when a butterfly passes by.",
  "Would you like to hear my latest theory? I think the birds sing a little louder when you're around.",
  "Thank you for helping care for this little place. I notice the love you put into it.",
  "Shall we do one small thing together and then find ourselves a nice place to rest?",
  "I hope you find one lovely, unexpected thing today. I'll be looking for one too.",
  "Do you hear that? The wind in the branches sounds like the Grove humming us a welcome-home song."
 ];
 let state={};
 try{state=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){}
 const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}};
 const css=document.createElement('style');css.textContent='.eg-pip-welcome[hidden]{display:none!important}.eg-pip-welcome{position:fixed;z-index:55;left:16px;bottom:18px;width:min(380px,calc(100vw - 32px));display:flex;gap:11px;padding:13px;background:#fff8e9f7;border:2px solid #c5a46a;border-radius:18px;box-shadow:0 9px 30px #1b291b70;color:#3d4b34}.eg-pip-welcome img{width:65px;height:65px;flex:none;object-fit:cover;border-radius:16px;border:2px solid #d5bd84}.eg-pip-welcome b{font:700 15px Georgia}.eg-pip-welcome p{font:12px/1.5 Arial;margin:6px 0 10px}.eg-pip-welcome button{padding:7px 10px;border-radius:10px;background:#496b45;color:white;font:700 11px Arial}.eg-pip-welcome .eg-pip-close{float:right;background:transparent;color:#536044;padding:0 4px;font-size:18px}@media(max-width:600px){.eg-pip-welcome{bottom:76px;width:min(340px,calc(100vw - 20px));left:10px;padding:10px}.eg-pip-welcome img{width:48px;height:48px}}';document.head.append(css);
 const panel=document.createElement('section');panel.className='eg-pip-welcome';panel.hidden=true;panel.setAttribute('aria-label','A message from Pip');
 panel.innerHTML='<img src="assets/characters/pixel/pip-pixel.png" alt="Pip"><div style="flex:1"><button class="eg-pip-close" aria-label="Dismiss Pip message">×</button><b>🌿 Pip</b><p></p><button class="eg-pip-action">Thanks, Pip!</button></div>';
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
 function gift(){
  if(typeof egWorld==='undefined'||typeof keeper==='undefined')return false;
  const keys=['Acorns','Moonwood','MoonpetalSilk','Riverglass','Frostcrystal','Sunpetal','Sticks','Brambleberry','Swiftberry','Moonberry','Heartberry','Starberry'];
  // Reserve 2% of gifts for gemstones. Split the rest evenly.
  const key=Math.random()<0.02?'Gemstones':keys[Math.floor(Math.random()*keys.length)];
  const amount=key==='Acorns'?25:1;
  const label=({MoonpetalSilk:'Moonpetal Silk',Acorns:'Acorns',Sticks:'Stick',Gemstones:'Gemstone'})[key]||key;
  const general=["Look what I found on my little walk! I thought you might like it.","I tucked a little treasure away just for you.","A tiny surprise for my favorite Keeper!","I brought you a little something. No quest required!","I nearly forgot what was in my pocket. Good thing I remembered!","Some treasures are much nicer when shared.","I thought today could use a little extra magic.","Close your eyes! Oh, wait. You'll need them to open your present."];
  const tailored={
   Acorns:["I've been saving these acorns in my little pouch. Here, they're for you!","The oak trees were especially generous today. Let's share their bounty."],
   Moonwood:["I found a lovely piece of Moonwood beneath the trees. Imagine what we could make!"],
   MoonpetalSilk:["This silk is as soft as a cloud. I wrapped it carefully so it wouldn't catch on my prickles."],
   Riverglass:["Look how the light dances through this little piece of Riverglass! I saved it for you."],
   Frostcrystal:["A tiny piece of winter, just for you! Don't worry, it won't melt in your pocket."],
   Sunpetal:["I found a petal that looks like a little piece of sunshine. Here, brighten your day with it!"],
   Sticks:["I found a particularly splendid stick. Straight, sturdy, and absolutely worthy of the Workshop."],
   Gemstones:["Oh, Keeper! Look what I found tucked beneath the roots of an ancient oak! A rare gemstone! I nearly kept it in my little treasure box, but I think it belongs in something wonderful you’ll make."],
   Brambleberry:["I picked a Brambleberry for you. It looks like a very brave little berry, doesn't it?"],
   Swiftberry:["I found a Swiftberry! I carried it home as quickly as my little legs could manage."],
   Moonberry:["I found this little berry glowing beneath the moonlight last night. I saved it especially for you!"],
   Heartberry:["This Heartberry reminded me of all the kindness you bring to our Grove."],
   Starberry:["I found a berry that looks as though it swallowed a star. Isn't it wonderful?"]
  };
  const specific=tailored[key]||[];
  const lines=key==='Gemstones'?specific:specific.length&&Math.random()<0.75?specific:general;
  say(lines[Math.floor(Math.random()*lines.length)]+' 🎁 '+amount+' '+label);
  const btn=panel.querySelector('.eg-pip-action');
  btn.textContent='🎁 Claim Gift';
  let claimed=false;
  btn.onclick=()=>{
   if(claimed)return;
   claimed=true;btn.disabled=true;
   if(key==='Acorns'){keeper.acorns=(Number(keeper.acorns)||0)+amount;saveKeeper();renderKeeper();}
   else{egWorld.resources=egWorld.resources||{};egWorld.resources[key]=(Number(egWorld.resources[key])||0)+amount;egSave();}
   close();btn.disabled=false;
   if(typeof showToast==='function')showToast('Pip gifted you '+amount+' '+label+'! 🎁');
  };
  return true;
 }
 function isHearthstead(){
  const main=document.getElementById('viewport');if(!main)return false;
  const blockers=['.woods-scene.open','.meadow-scene.open','.crystalbrook-scene.open','#homeInteriorScreen.open','#greatLibraryScreen.open','#hearthsteadGardenScreen.open','#worldMapDrawer.open','#frostfallScene.open','#suncrestScene.open'];
  return !blockers.some(s=>document.querySelector(s));
 }
 let lastLevel=getLevel(),wasHere=false,lastGreeting=-1;
 function greet(){
  const n=getLevel();
  if(!state.introduced){
   state.introduced=true;save();
   say("Oh, hello! I'm Pip, and I'm so glad you're here in Hearthstead! This is our little home in the Grove. There are plenty of adventures ahead, but first, why not peek at the Quest Log? I think a few corners of Hearthstead could use some tidying. Every small act of care helps our home flourish!",true);return;
  }
  if(n>Number(state.lastMilestone||1)){
   const eligible=Object.keys(milestones).map(Number).filter(x=>x<=n&&x>Number(state.lastMilestone||1));
   state.lastMilestone=n;save();
   if(eligible.length){say(eligible.map(x=>milestones[x]).join(' '));return}
  }
  // Ordinary return greetings are occasional; first-time guidance and unlock notices are guaranteed.
  if(Math.random()>=0.35)return;
  if(Math.random()<0.20&&gift())return;
  const available=greetings.map((_,i)=>i).filter(i=>i!==lastGreeting && !(state.recentGreetings||[]).includes(i));
  const pool=available.length?available:greetings.map((_,i)=>i).filter(i=>i!==lastGreeting);
  lastGreeting=pool[Math.floor(Math.random()*pool.length)];
  state.recentGreetings=[...(state.recentGreetings||[]),lastGreeting].slice(-Math.min(12,greetings.length-1));save();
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
