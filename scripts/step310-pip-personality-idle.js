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
 .spatial-object[data-type="companion"] img[src*="fern-pixel.png"]{animation:egFernIdle 9s ease-in-out infinite!important;transform-origin:50% 95%}
 .spatial-object[data-type="companion"] img[src*="clover-pixel.png"]{animation:egCloverIdle 11s ease-in-out infinite!important;transform-origin:50% 95%}
 .spatial-object[data-type="companion"] img[src*="brook-pixel.png"]{animation:egBrookIdle 13s ease-in-out infinite!important;transform-origin:50% 95%}
 .spatial-object[data-type="companion"] img[src*="tansy-pixel.png"]{animation:egTansyIdle 15s ease-in-out infinite!important;transform-origin:50% 95%}
 .spatial-object[data-type="companion"] img[src*="marigold-pixel.png"]{animation:egMarigoldIdle 14s ease-in-out infinite!important;transform-origin:50% 95%}
 @keyframes egFernIdle{
  0%,18%,100%{translate:0 0;scale:1;rotate:0deg}
  22%{translate:0 0;scale:1.12 .85}
  27%{translate:4px -10px;scale:.94 1.08}
  32%,43%{translate:7px 0;scale:1}
  47%{translate:7px 0;scale:1.1 .88}
  52%{translate:3px -8px;scale:.95 1.06}
  57%,95%{translate:0 0;scale:1}
 }
 @keyframes egCloverIdle{
  0%,12%,100%{translate:0 0;rotate:0deg;scale:1}
  17%{rotate:-7deg}
  22%{rotate:6deg}
  27%,35%{rotate:0deg}
  39%{translate:0 -8px;scale:.98 1.04}
  43%{translate:0 0;scale:1.06 .94}
  48%{translate:0 -5px;scale:.98 1.03}
  53%,90%{translate:0 0;scale:1}
 }
 @keyframes egBrookIdle{
  0%,100%{translate:0 0;rotate:0deg;scale:1}
  15%,25%{rotate:-4deg;scale:1 .98}
  35%,45%{rotate:4deg;scale:1 1.02}
  55%,65%{rotate:0deg;scale:1}
  72%{translate:0 2px;scale:1.04 .94}
  82%,95%{translate:0 0;scale:1}
 }
 @keyframes egTansyIdle{
  0%,10%,100%{translate:0 0;rotate:0deg;scale:1}
  18%{translate:3px -1px}
  25%,34%{translate:6px 0;rotate:4deg}
  42%,49%{translate:6px 0;rotate:-4deg}
  56%{translate:3px -1px;rotate:0deg}
  64%,70%{translate:0 0;scale:1}
  78%,88%{scale:1.06 .9;rotate:-3deg}
  95%{scale:1;rotate:0deg}
 }
 @keyframes egMarigoldIdle{
  0%,10%,100%{translate:0 0;rotate:0deg;scale:1}
  18%{rotate:-6deg;translate:-2px -2px}
  27%{rotate:6deg;translate:2px -3px}
  36%{rotate:-5deg;translate:-2px -2px}
  45%,60%{rotate:0deg;translate:0 0}
  68%{scale:1.04 .9;rotate:4deg}
  76%{scale:1;rotate:0deg}
 }
 .spatial-object[data-type="companion"]:has(img[src*="marigold-pixel.png"])::after{
  content:'♪';position:absolute;top:-12%;right:-8%;color:#d4a64e;text-shadow:0 0 5px #fff3bc;pointer-events:none;opacity:0;animation:egMarigoldNote 14s linear infinite;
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
