/* Step 178 — Region hub navigation: enter a region scene first, then choose activities from its HUD. */
(function(){
 const css=document.createElement('style');
 css.id='step178-region-hub-style';
 css.textContent=`
 .eg-region-hud{display:flex;align-items:center;justify-content:flex-end;gap:7px;flex-wrap:wrap}
 .eg-region-hud button{border:1px solid #c5ae78!important;border-radius:18px!important;padding:8px 12px!important;background:linear-gradient(145deg,#fff8e8,#eadfbe)!important;color:#43533d!important;font:700 11px Arial!important;box-shadow:0 2px 5px #25351d22;white-space:nowrap;cursor:pointer}
 .eg-region-hud button.eg-hud-primary{background:linear-gradient(145deg,#557b70,#355d54)!important;color:#fff8e8!important;border-color:#a9c8b6!important}
 .eg-region-hud button:disabled{opacity:.6}
 #brookTrainingScreen{position:fixed;inset:0;z-index:10080;display:none;flex-direction:column;overflow:auto;background:linear-gradient(160deg,#e8f2e9,#d7e9e5 55%,#edf0df);color:#31554e}
 #brookTrainingScreen.open{display:flex}
 .brook-training-screen-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:calc(12px + env(safe-area-inset-top)) 16px 12px;background:linear-gradient(90deg,#214d4b,#477d78);color:#fff7df;border-bottom:2px solid #b7c58d}
 .brook-training-screen-head h2{font:700 21px Georgia;margin:0}.brook-training-screen-head p{font:11px Arial;margin:4px 0 0;color:#e0eddf}
 .brook-training-screen-head button{border:1px solid #c4d4b6;border-radius:18px;padding:9px 13px;background:#f3edcf;color:#284b49;font-weight:bold;white-space:nowrap}
 #brookTrainingScreen .brook-training-region-panel{display:block!important;width:min(1120px,calc(100% - 24px));margin:18px auto;padding:16px;border:1px solid #a9c9c2;border-radius:17px;background:linear-gradient(145deg,#f8fbef,#e1f0ec)}
 #brookTrainingScreen .brook-training-region-panel .brook-keepsake-heading{margin-bottom:10px}
 @media(max-width:620px){.eg-region-hud{gap:5px}.eg-region-hud button{font-size:10px!important;padding:7px 9px!important}.brook-training-screen-head h2{font-size:17px}.brook-training-screen-head{padding-left:10px;padding-right:10px}}
 `;
 document.head.appendChild(css);
 function addHud(sceneId,headerSelector,items,backSelector){
  const scene=document.getElementById(sceneId);if(!scene)return;
  const header=scene.querySelector(headerSelector);if(!header)return;
  let actions=header.querySelector('.eg-region-hud');
  if(!actions){actions=document.createElement('nav');actions.className='eg-region-hud';actions.setAttribute('aria-label','Region activities');const old=header.querySelector(backSelector);if(old)old.insertAdjacentElement('beforebegin',actions);else header.appendChild(actions);}
  items.forEach(item=>{if(actions.querySelector('[data-hub-action="'+item.id+'"]'))return;const b=document.createElement('button');b.type='button';b.dataset.hubAction=item.id;b.textContent=item.label;if(item.primary)b.classList.add('eg-hud-primary');b.addEventListener('click',item.run);actions.appendChild(b)});
 }
 function moveTrainingToScreen(){
  const panel=document.getElementById('brookTrainingPanel'),scene=document.getElementById('crystalbrookScene');if(!panel||!scene)return;
  let screen=document.getElementById('brookTrainingScreen');
  if(!screen){screen=document.createElement('section');screen.id='brookTrainingScreen';screen.setAttribute('aria-label','Crystalbrook training pools');screen.innerHTML='<header class="brook-training-screen-head"><div><h2>💧 Crystalbrook Training Pools</h2><p>Practice beside the falls. Training is free.</p></div><button type="button" id="brookTrainingBack">← Back to Crystalbrook</button></header><div id="brookTrainingScreenContent"></div>';document.body.appendChild(screen);screen.querySelector('#brookTrainingBack').addEventListener('click',()=>screen.classList.remove('open'));}
  const content=screen.querySelector('#brookTrainingScreenContent');if(panel.parentElement!==content)content.appendChild(panel);panel.classList.add('brook-training-region-panel');panel.style.display='block';
  window.openBrookTraining=function(){if(typeof window.egRenderCrystalbrookTraining==='function')window.egRenderCrystalbrookTraining();screen.classList.add('open')};
 }
 function install(){
  moveTrainingToScreen();
  document.querySelector('#crystalbrookScene .crystalbrook-head button[onclick="openBrookNook()"]')?.remove();
  document.querySelector('#woodsScene .woods-head button[onclick="visitFernWoods()"]')?.remove();
  document.querySelector('#woodsScene .woods-head button[onclick="openFernCottage()"]')?.remove();
  document.querySelector('#meadowScene .meadow-head button[onclick="openCloverCottage()"]')?.remove();
  addHud('crystalbrookScene','.crystalbrook-head',[{id:'brook-shop',label:'🫖 Riverside Curios',run:()=>window.openBrookShop?.()},{id:'brook-training',label:'💧 Training Pools',primary:true,run:()=>window.openBrookTraining?.()},{id:'brook-visit',label:'🦦 Visit Brook',run:()=>window.openBrookNook?.()}],'button[onclick="closeCrystalbrookScene()"]');
  addHud('woodsScene','.woods-head',[{id:'woods-shop',label:'🧵 Woodland Weavery',run:()=>window.openWoodsShop?.()},{id:'woods-friend',label:'🍃 Visit Fern',run:()=>window.visitFernWoods?.()},{id:'woods-cottage',label:'🏡 Fern’s Cottage',run:()=>window.openFernCottage?.()}],'button[onclick="closeWhisperingWoodsScene()"]');
  addHud('meadowScene','.meadow-head',[{id:'meadow-shop',label:'🌼 Meadow Mercantile',run:()=>window.openMeadowShop?.()},{id:'meadow-archive',label:'📜 Forgotten Archive',run:()=>window.openCloverArchive?.()},{id:'meadow-cottage',label:'🏡 Clover’s Cottage',run:()=>window.openCloverCottage?.()}],'button[onclick="closeMeadowScene()"]');
  const frost=document.getElementById('frostfallScene');if(frost){const meet=frost.querySelector('#frostfallMeetTansy');const shop=frost.querySelector('#frostfallShop');const visit=frost.querySelector('#frostfallVisitTansy');if(meet||shop||visit){const hud=frost.querySelector('.frostfall-hud');if(hud)hud.classList.add('eg-region-hud')}}
  addHud('suncrestScene','.suncrest-copy',[{id:'suncrest-shop',label:'🌻 Suncrest Conservatory',run:()=>window.openMarigoldShop?.()},{id:'suncrest-meet',label:'🌼 Meet Marigold',primary:true,run:()=>window.meetMarigold?.()}],'button[onclick="closeSuncrestScene()"]');
 }
 const run=()=>{try{install()}catch(e){console.warn('Step 178 region HUD setup:',e)}};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run();
 ['openCrystalbrookScene','openWhisperingWoodsScene','openMeadowScene','openFrostfallScene','openSuncrestScene'].forEach(name=>{const old=window[name];if(typeof old==='function'&&!old.__step178Wrapped){const wrapped=function(){const r=old.apply(this,arguments);run();return r};wrapped.__step178Wrapped=true;window[name]=wrapped}});
})();
