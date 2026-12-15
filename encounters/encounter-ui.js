/* Reusable illustrated companion encounter popup. Quest triggers remain disabled. */
(function(g){
 'use strict';
 const api=g.EGEncounters=g.EGEncounters||{};
 const names={pip:'Pip',fern:'Fern',clover:'Clover',brook:'Brook',tansy:'Tansy',marigold:'Marigold'};
 const escape=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 api.getViewModel=function(){
  const p=api.pending&&api.pending();if(!p)return null;
  return {id:p.event.id,title:p.event.title,rarity:p.event.rarity||'common',text:p.event.text,art:p.event.art,companions:p.event.companions,rewards:api.rewardsFor(p.event)};
 };
 function mount(){
  if(document.getElementById('egEncounterOverlay'))return;
  const css=document.createElement('style');
  css.textContent=`
  #egEncounterOverlay{position:fixed;inset:0;z-index:2147483647!important;isolation:isolate;background:#111d19c9;display:none;align-items:center;justify-content:center;padding:18px}
  #egEncounterOverlay.open{display:flex}
  .eg-enc-card{width:min(540px,100%);max-height:95vh;overflow:auto;background:#fff8e9;border:3px solid #ba995c;border-radius:22px;box-shadow:0 22px 70px #08181099;padding:20px;text-align:center;color:#334c38}
  .eg-enc-rarity{display:inline-flex;align-items:center;justify-content:center;margin:12px 0 5px;padding:9px 20px;border-radius:999px;font:800 13px Arial,sans-serif;letter-spacing:1.7px;background:#dcebd6;color:#285f38;border:2px solid #7cab79;box-shadow:0 3px 9px #213a2520}
  .eg-enc-rarity.rare{background:#dcefff;color:#245a91;border-color:#73a9d6;box-shadow:0 0 14px #7dbde866}
  .eg-enc-rarity.legendary{background:linear-gradient(120deg,#f5d27b,#fff4c5,#edbf5d);color:#75460d;border-color:#bd8a2d;box-shadow:0 0 18px #e9b74488}
  .eg-enc-card h2{font:700 27px Georgia,serif;margin:8px 0}.eg-enc-card p{font:15px/1.6 Georgia,serif;margin:12px 0}
  .eg-enc-art{width:100%;aspect-ratio:16/10;object-fit:contain;image-rendering:pixelated;background:#e9e6ce;border-radius:14px}
  .eg-enc-fallback{display:none;min-height:190px;align-items:center;justify-content:center;font-size:64px;background:#e9e6ce;border-radius:14px}
  .eg-enc-rewards{display:flex;justify-content:center;flex-wrap:wrap;gap:8px;margin:16px 0}
  .eg-enc-rewards span{padding:8px 12px;background:#e5ecd9;border-radius:20px;font:700 13px Arial}
  .eg-enc-claim{background:#456b4a;color:white;border:0;border-radius:12px;padding:12px 22px;font:700 15px Arial;cursor:pointer}
  .eg-enc-claim:disabled{opacity:.55;cursor:wait}
  .eg-enc-kicker{font:700 11px Arial;letter-spacing:2px;color:#8a724a}
  .eg-enc-test{font:700 12px Arial;padding:7px 10px;border-radius:10px;border:1px solid #a9bd9c;background:#f5f1e2;color:#36563a;cursor:pointer;margin-left:8px}
  `;
  document.head.appendChild(css);
  const el=document.createElement('div');el.id='egEncounterOverlay';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Companion encounter');
  el.innerHTML='<div class="eg-enc-card"><div class="eg-enc-kicker">A GROVE ENCOUNTER</div><div id="egEncRarity" class="eg-enc-rarity">COMMON</div><h2 id="egEncTitle"></h2><img id="egEncArt" class="eg-enc-art" alt="Encounter illustration"><div id="egEncFallback" class="eg-enc-fallback" aria-label="Artwork coming soon">🌿</div><p id="egEncParticipants"></p><p id="egEncStory"></p><div class="eg-enc-rewards" id="egEncRewards"></div><button type="button" class="eg-enc-claim" id="egEncClaim">Claim rewards</button></div>';
  document.documentElement.appendChild(el); // Outside the app's stacking contexts and dimmed quest drawer.
  document.getElementById('egEncClaim').addEventListener('click',()=>{
   const button=document.getElementById('egEncClaim');button.disabled=true;
   const result=api.claimPending&&api.claimPending();
   if(result){el.classList.remove('open');if(typeof showToast==='function')showToast('Encounter rewards added to your satchel!');}
   else {button.disabled=false;if(typeof showToast==='function')showToast('Could not claim encounter rewards. Please try again.');}
  });
  const img=document.getElementById('egEncArt');
  img.addEventListener('error',()=>{img.style.display='none';document.getElementById('egEncFallback').style.display='flex'});
 }
 api.showPending=function(){
  mount();const v=api.getViewModel();if(!v)return false;
  document.getElementById('egEncTitle').textContent=v.title;
  const rarity=document.getElementById('egEncRarity');rarity.className='eg-enc-rarity '+v.rarity;rarity.textContent=v.rarity==='legendary'?'✦ LEGENDARY ENCOUNTER ✦':v.rarity==='rare'?'✧ RARE ENCOUNTER ✧':'✿ COMMON ENCOUNTER ✿';
  document.getElementById('egEncParticipants').textContent=v.companions.map(id=>names[id]||id).join(' & ');
  document.getElementById('egEncStory').textContent=v.text;
  document.getElementById('egEncRewards').innerHTML=v.rewards.map(r=>'<span>'+escape(r.kind==='acorns'?'🌰 '+r.amount+' Acorns':'🎁 '+r.amount+' '+r.label)+'</span>').join('');
  const img=document.getElementById('egEncArt');img.style.display='block';img.removeAttribute('src');
  document.getElementById('egEncFallback').style.display='none';
  document.getElementById('egEncFallback').textContent=v.companions.length===2?'🌿✨🌿':'🌿✨';
  img.alt=v.title;img.src=v.art;
  document.getElementById('egEncClaim').disabled=false;
  document.getElementById('egEncounterOverlay').classList.add('open');
  return true;
 };
 api.showMemory=function(id){
  const e=(api.catalog||[]).find(x=>x.id===id);
  const seen=api.discovered?api.discovered():(api.history?api.history().map(x=>x.eventId):[]);
  if(!e||!seen.includes(id))return false;
  mount();document.getElementById('egEncounterMemory')?.remove();
  const overlay=document.createElement('div');overlay.id='egEncounterMemory';overlay.setAttribute('role','dialog');overlay.setAttribute('aria-modal','true');overlay.setAttribute('aria-label','Encounter memory');
  overlay.style.cssText='position:fixed;inset:0;z-index:2147483646;background:#111d19c9;display:flex;align-items:center;justify-content:center;padding:18px;box-sizing:border-box';
  const tier=e.rarity||'common';
  overlay.innerHTML='<div class="eg-enc-card"><div class="eg-enc-kicker">A REMEMBERED GROVE ENCOUNTER</div><div class="eg-enc-rarity '+escape(tier)+'">'+escape(tier.toUpperCase())+' ENCOUNTER</div><h2>'+escape(e.title)+'</h2><img class="eg-enc-art" alt="'+escape(e.title)+'"><p>'+escape(e.companions.map(id=>names[id]||id).join(' & '))+'</p><p>'+escape(e.text)+'</p><button type="button" class="eg-enc-claim">Close</button></div>';
  const img=overlay.querySelector('img');img.onerror=()=>{img.hidden=true};img.src=e.art;
  const previous=document.activeElement;const close=()=>{overlay.remove();previous?.focus();};const btn=overlay.querySelector('button');btn.onclick=close;overlay.onclick=ev=>{if(ev.target===overlay)close()};overlay.onkeydown=ev=>{if(ev.key==='Escape')close();if(ev.key==='Tab'){ev.preventDefault();btn.focus()}};
  document.documentElement.appendChild(overlay);btn.focus();return true;
 };
 api.preview=function(){const result=api.test&&api.test();return result?api.showPending():false};
})(window);
