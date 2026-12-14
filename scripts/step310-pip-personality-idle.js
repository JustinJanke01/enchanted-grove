/* Step 310 — Pip's cottage idle personality.
   CSS-only animation, compatible with both room view and Decorate.
   The existing pixel artwork remains unchanged. */
(function(){
 'use strict';
 const style=document.createElement('style');
 style.id='eg-pip-personality-idle';
 style.textContent=`
 /* Target Pip's pixel artwork in either cottage renderer. */
 .spatial-object[data-type="companion"]:has(img[src*="pixel-pip.png"]) img{
   animation:egPipCuriousIdle 12s linear infinite!important;
   transform-origin:50% 90%!important;
   image-rendering:pixelated!important;
 }
 .spatial-object[data-type="companion"]:has(img[src*="pixel-pip.png"])::after{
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
 @media(prefers-reduced-motion:reduce){
   .spatial-object[data-type="companion"]:has(img[src*="pixel-pip.png"]) img,
   .spatial-object[data-type="companion"]:has(img[src*="pixel-pip.png"])::after{
     animation:none!important;
   }
 }
 `;
 document.head.appendChild(style);
})();
