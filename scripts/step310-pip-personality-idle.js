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
   animation:egPipCuriousIdle 9s ease-in-out infinite!important;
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
   animation:egPipHappySparkle 9s ease-in-out infinite;
 }
 @keyframes egPipCuriousIdle{
   0%,8%,17%,25%,47%,76%,100%{translate:0 0;rotate:0deg;scale:1}
   12%{translate:0 -2px;rotate:-4deg;scale:1.02}
   21%{translate:0 -2px;rotate:4deg;scale:1.02}
   34%{translate:0 -3px;rotate:-8deg;scale:1.04}
   41%{translate:0 0;rotate:5deg;scale:1}
   53%{translate:0 -12px;rotate:-5deg;scale:1.04}
   58%{translate:0 0;rotate:0deg;scale:0.96}
   64%{translate:0 -9px;rotate:6deg;scale:1.04}
   70%{translate:0 0;rotate:0deg;scale:1}
   84%{translate:0 -2px;rotate:-3deg;scale:1.02}
   91%{translate:0 0;rotate:0deg;scale:1}
 }
 @keyframes egPipHappySparkle{
   0%,48%,55%,60%,67%,100%{opacity:0;translate:0 4px;scale:.5}
   52%,63%{opacity:1;translate:0 -4px;scale:1.15}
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
