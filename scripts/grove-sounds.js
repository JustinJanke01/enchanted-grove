/* Original short Web Audio cues. One context, created on first interaction. */
(function(){
 'use strict';
 const key='groveSoundPreferencesV1';
 let prefs={};
 try{prefs=JSON.parse(localStorage.getItem(key))||{}}catch{}
 let enabled=prefs.enabled!==false,volume=Number.isFinite(prefs.volume)?Math.max(0,Math.min(100,prefs.volume)):35;
 let ctx,master,pending='',timer,lastTap=-Infinity;
 // Hearthstead only. Short, non-looping sounds with quiet spaces between them.
 let ambient=Number.isFinite(prefs.ambient)?Math.max(0,Math.min(100,prefs.ambient)):50;
 let scene,waterTimer,birdTimer,cleanup,away=false;
 const screens='worldMapDrawer woodsScene meadowScene crystalbrookScene suncrestScene frostfallScene greatLibraryScreen hearthsteadGardenScreen homeInteriorScreen spatialDecor moonlitCarnivalScreen groveGatheringScreen egWorkshopScene secretArchiveScreen keeperChamberScreen keepsakeGalleryScreen'.split(' ');
 function atHome(){
  return !away&&!document.hidden&&document.getElementById('viewport')&&!screens.some(id=>document.getElementById(id)?.classList.contains('open'));
 }
 function makeScene(){
  const bus=ctx.createGain();
  bus.gain.value=0;bus.connect(ctx.destination);
  return {bus,sources:new Set()};
 }
 function woods(){
  waterTimer=null;
  if(!scene||!enabled||!ambient||!atHome()||ctx.state!=='running')return;
  const {bus,sources}=scene;
  const rate=ctx.sampleRate;
  const leaves=Math.random()<.35;
  const length=leaves?2.4:1.8;
  const buffer=ctx.createBuffer(1,Math.ceil(rate*length),rate);
  const data=buffer.getChannelData(0);
  // Scatter individual rustles or softly rising, damped water bubbles.
  const count=leaves?48:15;
  for(let j=0;j<count;j++){
   const start=Math.random()*(length-.35);
   const duration=leaves ? .08+Math.random()*.24:.045+Math.random()*.09;
   const level=(leaves ? .036:.027)*(.3+.7*Math.random())*Math.sin(Math.PI*start/length);
   const freq=320+Math.random()*790;
   let phase=0,soft=0;
   for(let i=0;i<duration*rate;i++){
    const t=i/(duration*rate);
    let sample;
    if(leaves){
     soft+=.23*(Math.random()*2-1-soft);
     sample=soft*Math.sin(Math.PI*t)**2;
    }else{
     phase+=2*Math.PI*freq*(1+.38*t)/rate;
     sample=Math.sin(phase)*Math.min(1,t*16)*Math.exp(-5*t);
    }
    data[Math.floor(start*rate)+i]+=sample*level;
   }
  }
  const src=ctx.createBufferSource();
  src.buffer=buffer;src.connect(bus);sources.add(src);
  src.onended=()=>{sources.delete(src);src.disconnect()};
  src.start();
  waterTimer=setTimeout(woods,4100+Math.random()*5500);
 }
 function birds(){
  if(!scene||!enabled||!ambient||!atHome())return;
  const base=1450+Math.random()*500;
  const song=Math.random()<.5?[1,1.16,.94]:[1.15,1];
  song.forEach((pitch,i)=>{
   const voice=ctx.createOscillator(),amp=ctx.createGain(),t=ctx.currentTime+i*.185;
   const f=base*pitch;
   voice.frequency.setValueAtTime(f*.83,t);
   voice.frequency.exponentialRampToValueAtTime(f*1.17,t+.045);
   voice.frequency.exponentialRampToValueAtTime(f*.95,t+.13);
   amp.gain.setValueAtTime(0,t);amp.gain.linearRampToValueAtTime(.043,t+.025);
   amp.gain.exponentialRampToValueAtTime(.0001,t+.15);
   voice.connect(amp);amp.connect(scene.bus);voice.start(t);voice.stop(t+.16);
   voice.onended=()=>{voice.disconnect();amp.disconnect()};
  });
  birdTimer=setTimeout(birds,12000+Math.random()*17000);
 }
 function dispose(){
  clearTimeout(waterTimer);waterTimer=null;clearTimeout(birdTimer);clearTimeout(cleanup);birdTimer=cleanup=null;
  if(scene){scene.sources.forEach(src=>{src.stop();src.disconnect()});scene.bus.disconnect();scene=null;}
 }
 function refreshScene(){
  if(!ctx)return;
  if(ctx.state==='closed'){dispose();return;}
  if(!enabled||!ambient||!atHome()||ctx.state!=='running'){
   if(!scene||cleanup!=null)return;
   clearTimeout(waterTimer);waterTimer=null;clearTimeout(birdTimer);birdTimer=null;
   scene.bus.gain.setTargetAtTime(0,ctx.currentTime,.055);
   cleanup=setTimeout(dispose,350);return;
  }
  clearTimeout(cleanup);cleanup=null;
  if(!scene)scene=makeScene();
  scene.bus.gain.setTargetAtTime(ambient/160,ctx.currentTime,.22);
  if(waterTimer==null)waterTimer=setTimeout(woods,900+Math.random()*1300);
  if(birdTimer==null)birdTimer=setTimeout(birds,4000+Math.random()*4000);
 }
 const observe=new MutationObserver(refreshScene);
 function watch(el){if(el)observe.observe(el,{attributes:true,attributeFilter:['class']})}
 screens.forEach(id=>watch(document.getElementById(id)));
 new MutationObserver(records=>{
  for(const r of records)for(const el of r.addedNodes)if(screens.includes(el.id)){watch(el);refreshScene()}
 }).observe(document.body,{childList:true});
 document.addEventListener('visibilitychange',refreshScene);
 window.addEventListener('pagehide',()=>{away=true;dispose()});
 window.addEventListener('pageshow',()=>{away=false;refreshScene()});
 const notes={
  tap:[[0,660,.075,.16],[.018,990,.05,.06]],
  reward:[[0,784,.18,.3],[.075,1174.66,.29,.23]],
  quest:[[0,523.25,.23,.31],[.1,659.25,.27,.28],[.2,784,.44,.27]],
  level:[[0,392,.35,.27],[.09,523.25,.36,.29],[.18,659.25,.36,.26],[.27,784,.4,.23],[.4,1046.5,.68,.24],[.4,523.25,.65,.15]]
 };
 const rank={tap:1,reward:2,quest:3,level:4};
 function gain(){if(master)master.gain.setTargetAtTime(enabled?volume/100:0,ctx.currentTime,.012)}
 let music=Number.isFinite(prefs.music)?Math.max(0,Math.min(100,prefs.music)):10;
 const tracks=['woodland-fairytale','woodland-fairytale-2','small-white-flowers'];
 let player,bus,musicContext,current='',index=Math.floor(Math.random()*2),failed=0;
 const cottageTracks=['woodland-quest','enchanted-village-waltz'];
 let cottageIndex=Math.floor(Math.random()*cottageTracks.length);
 const positions=new Map();
 function advanceSong(){
  if(cottageTracks.includes(current))cottageIndex=(cottageIndex+1)%cottageTracks.length;
  else index=(index+1)%tracks.length;
  current='';
  syncMusic();
 }
 function syncMusic(){
  if(!enabled||!music||document.hidden||!ctx||ctx.state==='closed'){
   player?.pause();return;
  }
  if(musicContext!==ctx){
   player?.pause();
   player=new window.Audio();
   bus=ctx.createGain();bus.gain.value=0;bus.connect(ctx.destination);
   ctx.createMediaElementSource(player).connect(bus);
   musicContext=ctx;current='';
   player.onloadedmetadata=()=>{
    const time=positions.get(current);
    if(time && time<player.duration)player.currentTime=time;
   };
   player.onplaying=()=>{failed=0};
   player.onended=()=>{
    positions.delete(current);
    advanceSong();
   };
   player.onerror=()=>{
    if(!player.error||++failed>=(cottageTracks.includes(current)?cottageTracks:tracks).length)return;
    advanceSong();
   };
  }
  const inCottage=!!document.querySelector('#homeInteriorScreen.open, #spatialDecor.open');
  const next=inCottage?cottageTracks[cottageIndex]:tracks[index];
  if(current!==next||player.error){
   if(current&&player.currentTime)positions.set(current,player.currentTime);
   current=next;
   player.src='assets/music/'+next+'.mp3';
   bus.gain.cancelScheduledValues(ctx.currentTime);
   bus.gain.value=0;
  }
  bus.gain.setTargetAtTime(music/100,ctx.currentTime,.12);
  if(player.paused)player.play().catch(()=>{});
 }
 const musicObserver=new MutationObserver(syncMusic);
 for(const id of ['homeInteriorScreen','spatialDecor']){
  const screen=document.getElementById(id);
  if(screen)musicObserver.observe(screen,{attributes:true,attributeFilter:['class']});
 }
 document.addEventListener('visibilitychange',syncMusic);
 function unlock(){
  if(!enabled||(!volume&&!ambient&&!music)){player?.pause();return;}
  try{
   const Audio=window.AudioContext||window.webkitAudioContext;
   if(!Audio)return;
   if(!ctx||ctx.state==='closed'){
    dispose();ctx=new Audio();ctx.onstatechange=refreshScene;master=ctx.createGain();master.gain.value=volume/100;master.connect(ctx.destination);refreshScene();
   }
   if(ctx.state==='suspended'||ctx.state==='interrupted')ctx.resume().catch(()=>{});
   syncMusic();
  }catch{}
 }
 function play(name){
  if(!enabled||!volume||!master||document.hidden||ctx.state!=='running')return;
  const now=ctx.currentTime;
  if(name==='tap'&&now-lastTap<.085)return;
  if(name==='tap')lastTap=now;
  for(const [delay,hz,length,peak] of notes[name]){
   const t=now+delay;
   const tone=ctx.createOscillator(),amp=ctx.createGain();
   tone.type='sine';tone.frequency.value=hz;
   amp.gain.setValueAtTime(0,t);
   amp.gain.linearRampToValueAtTime(peak,t+.007);
   amp.gain.exponentialRampToValueAtTime(.0001,t+length);
   tone.connect(amp);amp.connect(master);
   tone.onended=()=>{tone.disconnect();amp.disconnect()};
   tone.start(t);tone.stop(t+length+.01);
  }
 }
 function cue(name){
  if(!enabled||!volume||!rank[name]||document.hidden)return;
  if(rank[name]>(rank[pending]||0))pending=name;
  if(timer==null)timer=setTimeout(()=>{
   const sound=pending;pending='';timer=null;
   try{play(sound)}catch{}
  },20);
 }
 window.egSound=cue;
 document.addEventListener('pointerdown',unlock,{capture:true,passive:true});
 document.addEventListener('keydown',unlock,true);
 document.addEventListener('click',e=>{
  if(e.target.closest('#egSoundSettings'))return;
  if(e.target.closest('button:not(:disabled),summary,[role="button"]')){unlock();cue('tap')}
 },true);
 const card=document.createElement('div');
 card.className='settings-card';card.id='egSoundSettings';
 card.innerHTML='<h3>Sound</h3><label><input type="checkbox"> Play game sounds</label><label style="display:flex;align-items:center;gap:10px;margin:12px 0">Effects <input type="range" min="0" max="100" step="1" style="min-width:0;flex:1;accent-color:#506b47"><output></output></label><label style="display:flex;align-items:center;gap:8px;margin:12px 0">Hearthstead ambience <input id="egAmbience" type="range" min="0" max="100" style="min-width:0;flex:1;accent-color:#506b47"><output id="egAmbienceValue"></output></label><label style="display:flex;align-items:center;gap:8px;margin:12px 0">Music <input id="egMusic" type="range" min="0" max="100" style="min-width:0;flex:1;accent-color:#506b47"><output id="egMusicValue"></output></label><div class="settings-actions"><button type="button">Preview chime</button></div>';
 const toggle=card.querySelector('input'),slider=card.querySelector('input[type=range]'),preview=card.querySelector('button');
 const ambience=card.querySelector('#egAmbience');
 const song=card.querySelector('#egMusic');
 song.value=music;song.oninput=update;
 ambience.value=ambient;ambience.oninput=update;
 toggle.checked=enabled;slider.value=volume;
 function sync(){
  song.disabled=!enabled;card.querySelector("#egMusicValue").textContent=music+"%";
  ambience.disabled=!enabled;card.querySelector('#egAmbienceValue').textContent=ambient+'%';
  slider.disabled=!enabled;preview.disabled=!enabled||!volume;
  card.querySelector('output').textContent=volume+'%';
 }
 function update(){
  enabled=toggle.checked;volume=Number(slider.value);ambient=Number(ambience.value);music=Number(song.value);sync();
  try{localStorage.setItem(key,JSON.stringify({enabled,volume,ambient,music}))}catch{}
  unlock();gain();refreshScene();
 }
 toggle.onchange=()=>{update();cue('tap')};
 slider.oninput=update;slider.onchange=()=>cue('reward');
 preview.onclick=()=>{unlock();cue('quest')};
 sync();document.querySelector('#settingsDrawer .intro').after(card);
})();