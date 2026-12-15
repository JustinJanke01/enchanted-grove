/* Step 310 — Pip's cottage idle personality.
   CSS-only animation, compatible with both room view and Decorate.
   The existing pixel artwork remains unchanged. */
(function(){
 'use strict';
 const style=document.createElement('style');
 style.id='eg-pip-personality-idle';
 style.textContent=`
 /* Target Pip's pixel artwork in either cottage renderer. */
 .spatial-object[data-type="companion"]:has(img[src*="pip-pixel.png"]) img{
   animation:egPipCuriousIdle 12s linear infinite!important;
   transform-origin:50% 90%!important;
   image-rendering:pixelated!important;
 }
 .spatial-object[data-type="companion"]:has(img[src*="pip-pixel.png"])::after{
   content:'✦';
   position:absolute;
   top:-12%;right:-8%;
   color:#ffe39a;
   font-size:clamp(11px,1.5vw,19px);
   text-shadow:0 0 6px #fff1b3,0 0 13px #f9cb68;
   pointer-events:none;
   opacity:0;
   animation:egPipHappySparkle 12s linear infinite;
 }
 /* The image moves only 6px from its original position. Facing changes happen
    during pauses, not mid-step. CSS scale flips the sprite without altering saved
    placement coordinates or the editor's drag positioning. */
 @keyframes egPipCuriousIdle{
   0%,5%{translate:0 0;rotate:0deg;scale:1 1}
   9%{translate:2px -2px;rotate:-2deg;scale:1 1}
   13%{translate:4px 0;rotate:0deg;scale:1 1}
   17%,26%{translate:6px 0;rotate:0deg;scale:1 1}
   29%,36%{translate:6px 0;rotate:0deg;scale:-1 1}
   40%{translate:4px -2px;rotate:2deg;scale:-1 1}
   44%{translate:2px 0;rotate:0deg;scale:-1 1}
   48%,59%{translate:0 0;rotate:0deg;scale:-1 1}
   62%,68%{translate:0 0;rotate:0deg;scale:1 1}
   72%{translate:0 -7px;rotate:-6deg;scale:1.04 1.04}
   76%{translate:0 0;rotate:3deg;scale:0.97 0.97}
   80%{translate:0 -5px;rotate:5deg;scale:1.03 1.03}
   84%{translate:0 0;rotate:0deg;scale:1 1}
   90%,100%{translate:0 0;rotate:0deg;scale:1 1}
 }
 @keyframes egPipHappySparkle{
   0%,70%,74%,78%,83%,100%{opacity:0;translate:0 4px;scale:.5}
   72%,80%{opacity:1;translate:0 -4px;scale:1.15}
 }

 /* Individual idle loops stay anchored to the saved cottage position. */
 .spatial-object[data-type="companion"] img[src*="fern-pixel.png"]{animation:egFernIdle 4.5s ease-in-out infinite!important;transform-origin:50% 95%}
 .spatial-object[data-type="companion"] img[src*="clover-pixel.png"]{animation:egCloverIdle 5s ease-in-out infinite!important;transform-origin:50% 95%}
 .spatial-object[data-type="companion"] img[src*="brook-pixel.png"]{animation:egBrookIdle 5.5s ease-in-out infinite!important;transform-origin:50% 95%}
 .spatial-object[data-type="companion"] img[src*="tansy-pixel.png"]{animation:egTansyIdle 6s ease-in-out infinite!important;transform-origin:50% 95%}
 .spatial-object[data-type="companion"] img[src*="marigold-pixel.png"]{animation:egMarigoldIdle 5.8s ease-in-out infinite!important;transform-origin:50% 95%}

 @keyframes egFernIdle{
  0%,8%,100%{translate:0 0;scale:1;rotate:0deg}
  14%{translate:0 0;scale:1.18 .76}
  24%{translate:12px -23px;scale:.9 1.13;rotate:-7deg}
  34%,42%{translate:24px 0;scale:1.13 .87;rotate:0deg}
  48%{translate:24px 0;scale:1}
  58%{translate:12px -20px;scale:-.94 1.1;rotate:7deg}
  69%{translate:0 0;scale:-1.12 .88;rotate:0deg}
  76%,88%{translate:0 0;scale:-1 1}
 }
 @keyframes egCloverIdle{
  0%,8%,100%{translate:0 0;rotate:0deg;scale:1}
  15%{rotate:-12deg;scale:1.06 .92}
  25%{translate:9px -19px;rotate:7deg;scale:.96 1.08}
  35%{translate:18px 0;rotate:0deg;scale:1.1 .88}
  45%{translate:18px 0;scale:-1 1}
  55%{translate:9px -17px;rotate:-8deg;scale:-.96 1.08}
  65%{translate:0 0;rotate:0deg;scale:-1.08 .92}
  78%{translate:0 -9px;scale:1 1.05}
  88%{translate:0 0;scale:1}
 }
 @keyframes egBrookIdle{
  0%,100%{translate:0 0;rotate:0deg;scale:1}
  12%{translate:-7px -4px;rotate:-12deg;scale:1.05 .95}
  25%{translate:-14px 0;rotate:0deg;scale:1}
  38%{translate:0 -8px;rotate:9deg;scale:1 1.08}
  50%{translate:14px 0;rotate:12deg;scale:1}
  62%{translate:14px 3px;rotate:0deg;scale:1.12 .85}
  75%{translate:7px -7px;rotate:-7deg;scale:1}
  88%{translate:0 0;rotate:0deg;scale:1}
 }
 @keyframes egTansyIdle{
  0%,6%,100%{translate:0 0;rotate:0deg;scale:1}
  14%{translate:7px -5px;rotate:-5deg}
  22%{translate:14px 0;rotate:0deg}
  30%{translate:21px -5px;rotate:-5deg}
  38%,44%{translate:28px 0;rotate:8deg;scale:1}
  48%{translate:28px 0;rotate:0deg;scale:-1 1}
  56%{translate:21px -5px;scale:-1 1}
  64%{translate:14px 0;scale:-1 1}
  72%{translate:7px -5px;scale:-1 1}
  80%{translate:0 0;scale:-1 1}
  90%{translate:0 2px;scale:1.1 .85}
 }
 @keyframes egMarigoldIdle{
  0%,100%{translate:0 0;rotate:0deg;scale:1}
  12%{translate:-8px -5px;rotate:-14deg}
  24%{translate:8px -8px;rotate:14deg}
  36%{translate:-8px -5px;rotate:-14deg}
  48%{translate:8px -8px;rotate:14deg}
  60%{translate:0 -14px;rotate:0deg;scale:1.05 1.08}
  72%{translate:0 0;rotate:8deg;scale:1.1 .83}
  85%{translate:0 0;rotate:0deg;scale:1}
 }
 .spatial-object[data-type="companion"]:has(img[src*="marigold-pixel.png"])::after{
  content:'♪';position:absolute;top:-12%;right:-8%;color:#d4a64e;text-shadow:0 0 5px #fff3bc;pointer-events:none;opacity:0;animation:egMarigoldNote 5.8s linear infinite;
 }
 @keyframes egMarigoldNote{0%,12%,48%,100%{opacity:0;translate:0 3px}20%,36%{opacity:1;translate:3px -8px}}
 @media(prefers-reduced-motion:reduce){
   .spatial-object[data-type="companion"] img,
   .spatial-object[data-type="companion"]::after{
     animation:none!important;
   }
 }
 `;
 document.head.appendChild(style);
})();
