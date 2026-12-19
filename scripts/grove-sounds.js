/* Original short Web Audio cues. One context, created on first interaction. */
(function(){
 'use strict';
 const key='groveSoundPreferencesV1';
 let prefs={};
 try{prefs=JSON.parse(localStorage.getItem(key))||{}}catch{}
 let enabled=prefs.enabled!==false,volume=Number.isFinite(prefs.volume)?Math.max(0,Math.min(100,prefs.volume)):35;
 let ctx,master,pending='',timer,lastTap=-Infinity;
 const notes={
  tap:[[0,660,.075,.16],[.018,990,.05,.06]],
  reward:[[0,784,.18,.3],[.075,1174.66,.29,.23]],
  quest:[[0,523.25,.23,.31],[.1,659.25,.27,.28],[.2,784,.44,.27]],
  level:[[0,392,.35,.27],[.09,523.25,.36,.29],[.18,659.25,.36,.26],[.27,784,.4,.23],[.4,1046.5,.68,.24],[.4,523.25,.65,.15]]
 };
 const rank={tap:1,reward:2,quest:3,level:4};
 function gain(){if(master)master.gain.setTargetAtTime(enabled?volume/100:0,ctx.currentTime,.012)}
 function unlock(){
  if(!enabled||!volume)return;
  try{
   const Audio=window.AudioContext||window.webkitAudioContext;
   if(!Audio)return;
   if(!ctx||ctx.state==='closed'){
    ctx=new Audio();master=ctx.createGain();master.gain.value=volume/100;master.connect(ctx.destination);
   }
   if(ctx.state==='suspended'||ctx.state==='interrupted')ctx.resume().catch(()=>{});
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
 card.innerHTML='<h3>Sound effects</h3><label><input type="checkbox"> Play game sounds</label><label style="display:flex;align-items:center;gap:10px;margin:12px 0">Volume <input type="range" min="0" max="100" step="1" style="min-width:0;flex:1;accent-color:#506b47"><output></output></label><div class="settings-actions"><button type="button">Preview chime</button></div>';
 const toggle=card.querySelector('input'),slider=card.querySelector('input[type=range]'),preview=card.querySelector('button');
 toggle.checked=enabled;slider.value=volume;
 function sync(){
  slider.disabled=!enabled;preview.disabled=!enabled||!volume;
  card.querySelector('output').textContent=volume+'%';
 }
 function update(){
  enabled=toggle.checked;volume=Number(slider.value);sync();
  try{localStorage.setItem(key,JSON.stringify({enabled,volume}))}catch{}
  unlock();gain();
 }
 toggle.onchange=()=>{update();cue('tap')};
 slider.oninput=update;slider.onchange=()=>cue('reward');
 preview.onclick=()=>{unlock();cue('quest')};
 sync();document.querySelector('#settingsDrawer .intro').after(card);
})();