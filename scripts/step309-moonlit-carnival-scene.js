/* Step 309: Hearthstead ruins gateway and a future carnival destination.
   Visual-only destination: no currencies, games, rewards or progression changes. */
(function(){
 'use strict';
 const style=document.createElement('style');
 style.textContent=`
 .hotspot.carnival-ruins{left:77%;top:12%}
 .eg-carnival-overlay{position:fixed;inset:0;z-index:1800;display:none;align-items:center;justify-content:center;background:#12251fdc;padding:16px;overflow:auto}
 .eg-carnival-overlay.open{display:flex}
 .eg-carnival-card{position:relative;width:min(980px,100%);border:3px solid #c9a86c;border-radius:22px;overflow:hidden;background:#f9edd4;box-shadow:0 22px 65px #0009;color:#38513e}
 .eg-carnival-header{display:flex;justify-content:space-between;align-items:center;padding:14px 20px;background:#f8e8c6;gap:10px}
 .eg-carnival-header h2{font:700 clamp(22px,3vw,32px) Georgia;margin:3px 0}
 .eg-carnival-header small{letter-spacing:2px;font-weight:700}
 .eg-carnival-header button,.eg-ruins-gateway button{border:1px solid #b69a66;border-radius:12px;background:#fff8e7;color:#38513e;padding:10px 16px;font-weight:700;cursor:pointer}
 .eg-carnival-landscape{height:clamp(300px,52vw,520px);position:relative;overflow:hidden;background:linear-gradient(#283d60 0%,#74648b 42%,#dba985 69%,#7d9d77 70%,#405e4e 100%)}
 .eg-carnival-landscape:before{content:'✦　✧　　 ✦　　 ✧　　 ✦　　 ✧　　 ✦';position:absolute;top:9%;left:8%;color:#fff5c4;font-size:22px;letter-spacing:15px;opacity:.85}
 .eg-carnival-moon{position:absolute;right:12%;top:11%;width:65px;height:65px;border-radius:50%;background:#ffe6a0;box-shadow:0 0 45px #ffdc89aa}
 .eg-carnival-wheel{position:absolute;left:9%;top:18%;width:clamp(135px,25vw,250px);aspect-ratio:1;border:10px dotted #ffe5a4;border-radius:50%;box-shadow:0 0 0 5px #6d4b79,0 0 24px #fce5a8;animation:egWheelTurn 60s linear infinite}
 .eg-carnival-wheel:before,.eg-carnival-wheel:after{content:'';position:absolute;background:#ffdda2;left:49%;top:0;width:3px;height:100%}
 .eg-carnival-wheel:after{transform:rotate(90deg)}
 .eg-carnival-wheel i{position:absolute;inset:0;display:grid;place-items:center;font-size:37px;font-style:normal;color:#ffdd8d}
 .eg-carnival-wheel-stand{position:absolute;left:calc(9% + clamp(67px,12.5vw,125px));top:54%;height:29%;border-left:8px solid #604b63;transform:rotate(16deg);transform-origin:top}
 .eg-carnival-tent{position:absolute;bottom:16%;width:30%;height:42%;background:repeating-linear-gradient(90deg,#b96569 0 20%,#f3dba4 20% 40%);clip-path:polygon(50% 0,100% 38%,100% 100%,0 100%,0 38%);filter:drop-shadow(0 5px 6px #0004)}
 .eg-carnival-tent.main{left:37%;width:33%;height:55%;background:repeating-linear-gradient(90deg,#8b638d 0 20%,#f4dca7 20% 40%)}
 .eg-carnival-tent.small{right:4%}
 .eg-carnival-tent:after{content:'';position:absolute;bottom:0;left:39%;width:22%;height:34%;background:#2e2a45;border-radius:40% 40% 0 0}
 .eg-carnival-path{position:absolute;bottom:-12%;left:30%;width:45%;height:35%;border-radius:50% 50% 0 0;background:#cfad7d;transform:perspective(180px) rotateX(35deg)}
 .eg-carnival-sign{position:absolute;top:8%;left:36%;padding:12px 22px;border-radius:50%;border:3px solid #f5d78f;background:#604b72;color:#fff2c8;font:700 clamp(16px,3vw,30px) Georgia;text-align:center;box-shadow:0 0 20px #fbe3a799}
 .eg-carnival-copy{padding:16px 22px 20px;text-align:center;font:15px/1.6 Georgia}
 .eg-ruins-gateway{position:fixed;inset:0;z-index:1750;display:none;align-items:center;justify-content:center;background:#14231ddc;padding:18px}
 .eg-ruins-gateway.open{display:flex}
 .eg-ruins-gateway article{width:min(480px,100%);background:#f7ebd2;border:2px solid #baa073;border-radius:20px;padding:25px;text-align:center;color:#38513e}
 .eg-ruins-gateway h2{font:700 30px Georgia;margin:8px 0}
 .eg-ruins-gateway p{line-height:1.55}
 .eg-ruins-gateway .actions{display:flex;justify-content:center;flex-wrap:wrap;gap:9px}
 @keyframes egWheelTurn{to{transform:rotate(360deg)}}
 @media(prefers-reduced-motion:reduce){.eg-carnival-wheel{animation:none}}
 `;
 document.head.appendChild(style);
 const hotspot=document.querySelector('#world .hotspot.market');
 if(hotspot){
  const button=document.createElement('button');
  button.className='hotspot carnival-ruins';
  button.innerHTML='<span>🏛️</span>Old Ruins';
  button.onclick=()=>window.egOpenCarnivalRuins();
  hotspot.parentNode.insertBefore(button,hotspot);
 }
 const gateway=document.createElement('section');
 gateway.className='eg-ruins-gateway';gateway.id='egCarnivalRuinsGateway';
 gateway.setAttribute('aria-label','Old Ruins destinations');
 gateway.innerHTML='<article><small>HEARTHSTEAD · THE OLD RUINS</small><h2>🏛️ The Old Ruins</h2><p>Beyond the weathered stones, a trail of lanterns leads to a colorful clearing. Somewhere in the distance, music and laughter seem to drift through the trees.</p><div class="actions"><button type="button" onclick="egOpenCarnival()">🎪 Visit the Carnival</button><button type="button" onclick="egCloseCarnivalRuins()">← Back to Hearthstead</button></div></article>';
 document.body.appendChild(gateway);
 const scene=document.createElement('section');scene.className='eg-carnival-overlay';scene.id='egCarnivalScene';scene.setAttribute('aria-label','Enchanted Grove Carnival');
 scene.innerHTML='<div class="eg-carnival-card"><header class="eg-carnival-header"><div><small>THE ENCHANTED GROVE</small><h2>🎠 The Moonlit Carnival</h2></div><button type="button" onclick="egCloseCarnival()">← Back to Ruins</button></header><div class="eg-carnival-landscape" role="img" aria-label="A magical twilight carnival with a glowing Ferris wheel, striped tents, stars, and lantern light"><div class="eg-carnival-moon"></div><div class="eg-carnival-wheel"><i>✦</i></div><div class="eg-carnival-wheel-stand"></div><div class="eg-carnival-tent main"></div><div class="eg-carnival-tent small"></div><div class="eg-carnival-path"></div><div class="eg-carnival-sign">Moonlit Carnival</div></div><div class="eg-carnival-copy">The lanterns are lit, the tents are waiting, and a little magic hangs in the evening air.<br><strong>More wonders are coming soon.</strong></div></div>';
 document.body.appendChild(scene);
 // When the artwork is uploaded, replace the CSS placeholder with the actual scene.
 const sceneArt=new Image();
 sceneArt.onload=()=>{
  const landscape=scene.querySelector('.eg-carnival-landscape');
  if(!landscape)return;
  landscape.style.background='url("assets/world-and-regions/moonlit-carnival/moonlit-carnival.png") center / cover no-repeat';
  landscape.querySelectorAll(':scope > div').forEach(el=>el.remove());
 };
 sceneArt.src='assets/world-and-regions/moonlit-carnival/moonlit-carnival.png';
 window.egOpenCarnivalRuins=()=>gateway.classList.add('open');
 window.egCloseCarnivalRuins=()=>gateway.classList.remove('open');
 window.egOpenCarnival=()=>{gateway.classList.remove('open');scene.classList.add('open')};
 window.egCloseCarnival=()=>{scene.classList.remove('open');gateway.classList.add('open')};
})();
