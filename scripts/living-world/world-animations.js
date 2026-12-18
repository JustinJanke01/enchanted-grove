/* Artwork-relative ambient effects. Visual only; no game state changes. */
(function () {
  'use strict';
  const world = document.getElementById('world');
  if (!world || !world.classList.contains('eg-living-hearthstead') ||
      world.querySelector('.eg-ambient-fireflies')) return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const layer = document.createElement('div');
  layer.className = 'eg-ambient-fireflies';
  layer.setAttribute('aria-hidden', 'true');
  layer.dataset.version = '18';
  layer.style.cssText = 'position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:2';
  const style = document.createElement('style');
  style.textContent = `
    /* Warm translucent light, behind the foreground ambient effects. */
    .eg-ambient-fireflies .eg-canopy-light {
      position:absolute; inset:0; pointer-events:none; overflow:hidden;
    }
    .eg-canopy-light .eg-sunbeam {
      position:absolute; pointer-events:none;
      transform-origin:var(--source-x) var(--source-y);
      filter:blur(8px); opacity:0;
      animation:egSunbeamSway var(--duration) ease-in-out var(--delay) infinite paused;
    }
    .eg-sunbeam .eg-sunbeam-core {
      position:absolute; inset:0; pointer-events:none;
      background:linear-gradient(205deg,#fff5d40a 0%,#fff3c64d 22%,#fff0ad35 47%,#ffecad1c 70%,#ffe6a600 100%);
    }
    .eg-canopy-light .eg-sun-dapple {
      position:absolute; pointer-events:none;
      width:var(--width); height:var(--height);
      border-radius:50%;
      background:radial-gradient(ellipse,#fff4bf52 0%,#ffeabf25 38%,transparent 73%);
      filter:blur(3px);
      transform:translate(-50%,-50%);
      opacity:0;
      animation:egSunDapple var(--duration) ease-in-out var(--delay) infinite paused;
    }
    .eg-ambient-fireflies.eg-running .eg-sunbeam,
    .eg-ambient-fireflies.eg-running .eg-sun-dapple {animation-play-state:running;}
    @keyframes egSunbeamSway {
      0%,100% {transform:rotate(-.5deg) scaleX(.94);opacity:.26;}
      27% {transform:rotate(.7deg) scaleX(1.03);opacity:.64;}
      54% {transform:rotate(.05deg) scaleX(.98);opacity:.42;}
      79% {transform:rotate(-.8deg) scaleX(1.06);opacity:.55;}
    }
    @keyframes egSunDapple {
      0%,100% {transform:translate(-50%,-50%) scale(.84,.91);opacity:.22;}
      35% {transform:translate(-49%,-52%) scale(1.12,1);opacity:.68;}
      62% {transform:translate(-52%,-49%) scale(.98,.86);opacity:.36;}
      84% {transform:translate(-47%,-50%) scale(1.04,1.08);opacity:.55;}
    }
    .eg-ambient-fireflies .eg-firefly {
      position:absolute; width:11px; height:11px; border-radius:50%;
      background:#fffbe0; box-shadow:0 0 0 1px #836b38,0 0 8px 4px #ffe894,0 0 22px 8px #e6b84499;
      pointer-events:none; opacity:0;
      animation:egFireflyDrift var(--duration) ease-in-out var(--delay) infinite;
      animation-play-state:paused;
    }
    .eg-ambient-fireflies.eg-running .eg-firefly { animation-play-state:running; }
    @keyframes egFireflyDrift {
      0%,100% { transform:translate(0,0); opacity:0; }
      25% { transform:translate(25px,-34px); opacity:1; }
      50% { transform:translate(-12px,-55px); opacity:.55; }
      75% { transform:translate(-38px,-18px); opacity:.95; }
    }
    .eg-ambient-fireflies .eg-chimney-smoke {
      position:absolute; width:24px; height:21px; border-radius:50%;
      pointer-events:none; opacity:0;
      background:radial-gradient(ellipse, #e5e0d5c9 0%, #bfbeb2a0 35%, transparent 74%);
      animation:egChimneyRise var(--duration) linear var(--delay) infinite;
      animation-play-state:paused;
    }
    .eg-ambient-fireflies.eg-running .eg-chimney-smoke { animation-play-state:running; }
    @keyframes egChimneyRise {
      0% { transform:translate(-50%,-50%) scale(.45); opacity:0; }
      12% { opacity:.78; }
      40% { transform:translate(-12px,-42px) scale(1.15); opacity:.68; }
      75% { transform:translate(20px,-83px) scale(1.9); opacity:.32; }
      100% { transform:translate(45px,-125px) scale(2.6); opacity:0; }
    }
    /* Individual tapered highlights follow the shapes of the painted cascades. */
    .eg-ambient-fireflies .eg-waterfall {
      position:absolute; pointer-events:none; overflow:hidden; contain:layout paint;
    }
    .eg-waterfall .eg-waterfall-streak {
      position:absolute; pointer-events:none; border-radius:50%;
      left:var(--from-x); top:var(--from-y);
      width:var(--streak-width); height:var(--streak-height);
      background:linear-gradient(to bottom,transparent,#d3f5ff99 28%,#ffffffec 72%,transparent);
      transform:translate(-50%,-50%) rotate(var(--tilt));
      opacity:0;
      animation:egWaterfallFlow var(--duration) linear var(--delay) infinite paused;
    }
    .eg-ambient-fireflies.eg-running .eg-waterfall-streak,
    .eg-ambient-fireflies.eg-running .eg-waterfall-foam {animation-play-state:running;}
    @keyframes egWaterfallFlow {
      0% { transform:translate(-50%,-50%) rotate(var(--tilt)); opacity:0; }
      18% {opacity:var(--strength);}
      75% {opacity:var(--strength);}
      100% { transform:translate(var(--end-x),var(--end-y)) rotate(var(--tilt)); opacity:0; }
    }
    .eg-ambient-fireflies .eg-waterfall-foam {
      position:absolute; pointer-events:none; border-radius:50%;
      width:var(--width); height:var(--height);
      background:radial-gradient(ellipse,#faffffe0 0%,#b9edff99 36%,transparent 72%);
      opacity:0; transform:translate(-50%,-50%);
      animation:egWaterfallFoam var(--duration) ease-in-out var(--delay) infinite paused;
    }
    @keyframes egWaterfallFoam {
      0%,100% {transform:translate(-50%,-50%) scale(.55);opacity:0;}
      25% {opacity:.72;}
      75% {transform:translate(-50%,-50%) scale(1.3,.85);opacity:.25;}
    }
    .eg-ambient-fireflies .eg-water-ripple {
      position:absolute; width:var(--width); height:var(--height);
      box-sizing:border-box; border-radius:50%; border:2.2px solid #eaffffeb;
      box-shadow:0 0 3px #2d799d99,0 0 7px #b2e8e98c;
      pointer-events:none; opacity:0;
      animation:egWaterRipple var(--duration) ease-out var(--delay) infinite;
      animation-play-state:paused;
    }
    .eg-ambient-fireflies .eg-water-ripple::after {
      content:''; position:absolute; inset:16% 12%; border-radius:50%;
      border:1.1px solid #c9f5ffb8; pointer-events:none;
    }
    .eg-ambient-fireflies .eg-water-glint {
      position:absolute; width:var(--width); height:var(--height);
      border-radius:50%;
      background:linear-gradient(90deg,transparent,#f4ffff 48%,transparent);
      box-shadow:0 0 3px #c5f8ff66;
      pointer-events:none; opacity:0;
      animation:egWaterGlint var(--duration) ease-in-out var(--delay) infinite;
      animation-play-state:paused;
    }
    .eg-ambient-fireflies.eg-running .eg-water-ripple,
    .eg-ambient-fireflies.eg-running .eg-water-glint { animation-play-state:running; }
    @keyframes egWaterRipple {
      0% { transform:translate(-50%,-50%) scale(.36); opacity:0; }
      13% { opacity:.95; }
      38% { opacity:1; }
      66% { opacity:.76; }
      100% { transform:translate(-50%,-50%) scale(1.5); opacity:0; }
    }
    @keyframes egWaterGlint {
      0%,100% { transform:translate(-50%,-50%) scaleX(.45); opacity:0; }
      35% { transform:translate(-50%,-50%) scaleX(1.06); opacity:1; }
      70% { transform:translate(-50%,-50%) scaleX(.76); opacity:.72; }
    }
    .eg-ambient-fireflies .eg-warm-light {
      position:absolute; width:var(--width); height:var(--height);
      border-radius:50%; pointer-events:none; opacity:0;
      background:radial-gradient(ellipse, #fff4bdad 0%, #ffe19a85 22%, #ffb44955 40%, #e989341c 60%, transparent 75%);
      mix-blend-mode:screen;
      animation:egWarmLight var(--duration) ease-in-out var(--delay) infinite;
      animation-play-state:paused;
    }
    .eg-ambient-fireflies.eg-running .eg-warm-light { animation-play-state:running; }
    @keyframes egWarmLight {
      0%,100% { transform:translate(-50%,-50%) scale(.94); opacity:.28; }
      22% { transform:translate(-50%,-50%) scale(1.04); opacity:.86; }
      41% { transform:translate(-50%,-50%) scale(.98); opacity:.46; }
      63% { transform:translate(-50%,-50%) scale(1.08); opacity:.96; }
      81% { transform:translate(-50%,-50%) scale(1); opacity:.58; }
    }
    .eg-ambient-fireflies .eg-lantern-light {
      background:radial-gradient(ellipse,#fffbd6ec 0%,#ffeabcb8 20%,#ffc36c86 38%,#f3944045 56%,transparent 77%);
      animation-name:egLanternFlicker;
    }
    @keyframes egLanternFlicker {
      0%,100% {transform:translate(-50%,-50%) scale(.86);opacity:.18;}
      15% {transform:translate(-50%,-50%) scale(1.08);opacity:.94;}
      29% {transform:translate(-50%,-50%) scale(.96);opacity:.43;}
      41% {transform:translate(-50%,-50%) scale(1.14);opacity:1;}
      57% {transform:translate(-50%,-50%) scale(.90);opacity:.33;}
      77% {transform:translate(-50%,-50%) scale(1.10);opacity:.90;}
      90% {transform:translate(-50%,-50%) scale(.96);opacity:.58;}
    }
    /* A small petal travels inside an artwork-relative flight box. The box
       supplies the translation distances without touching the camera. */
    .eg-ambient-fireflies .eg-petal-flight {
      position:absolute; pointer-events:none; opacity:0;
      animation:egPetalDrift var(--duration) linear var(--delay) infinite paused;
    }
    .eg-petal-flight .eg-blossom-petal {
      position:absolute; left:0; top:0;
      width:var(--petal-width); height:var(--petal-height);
      border-radius:75% 32% 68% 34% / 65% 38% 62% 35%;
      background:radial-gradient(ellipse at 28% 18%,#fff6f4 0%,var(--petal-light) 27%,var(--petal-color) 75%,var(--petal-edge) 100%);
      box-shadow:0 .3px 1px #743b5b55,inset .6px .6px 1px #fff8f6a6;
      transform-origin:50% 50%;
      animation:egPetalFlutter var(--flutter) ease-in-out var(--flutter-delay) infinite paused;
    }
    .eg-ambient-fireflies.eg-running .eg-petal-flight,
    .eg-ambient-fireflies.eg-running .eg-blossom-petal {animation-play-state:running;}
    @keyframes egPetalDrift {
      0% {transform:translate(0,0);opacity:0;}
      10% {opacity:.87;}
      22% {transform:translate(calc(var(--direction)*18%),15%);}
      42% {transform:translate(calc(var(--direction)*8%),35%);}
      62% {transform:translate(calc(var(--direction)*62%),57%);}
      78% {transform:translate(calc(var(--direction)*44%),76%);opacity:.86;}
      94% {opacity:.32;}
      100% {transform:translate(calc(var(--direction)*100%),100%);opacity:0;}
    }
    @keyframes egPetalFlutter {
      0% {transform:rotate(-35deg) scaleX(.8);}
      25% {transform:rotate(31deg) scaleX(1);}
      50% {transform:rotate(108deg) scaleX(.28);}
      75% {transform:rotate(208deg) scaleX(.92);}
      100% {transform:rotate(325deg) scaleX(.8);}
    }
    /* The boat is baked into the painting. A stationary feathered mask
       blends a slightly moving crop back into the unchanged artwork. */
    .eg-ambient-fireflies .eg-boat-window {
      position:absolute; pointer-events:none; overflow:hidden;
      mask-repeat:no-repeat; mask-size:100% 100%;
      -webkit-mask-repeat:no-repeat; -webkit-mask-size:100% 100%;
    }
    .eg-boat-window .eg-boat-art {
      position:absolute; pointer-events:none; background-repeat:no-repeat;
      transform-origin:51% 68%;
      animation:egBoatRock 6.6s ease-in-out infinite paused;
    }
    .eg-ambient-fireflies.eg-running .eg-boat-art,
    .eg-ambient-fireflies.eg-running .eg-boat-wake {animation-play-state:running;}
    @keyframes egBoatRock {
      0%,100% {transform:translateY(0) rotate(0deg);}
      25% {transform:translateY(-2.1%) rotate(-1.4deg);}
      50% {transform:translateY(1.0%) rotate(.24deg);}
      75% {transform:translateY(2.1%) rotate(1.4deg);}
    }
    .eg-ambient-fireflies .eg-boat-wake {
      position:absolute; pointer-events:none; box-sizing:border-box;
      width:var(--width); height:var(--height); border-radius:50%;
      border-bottom:2px solid #e5fcffe8;
      transform:translate(-50%,-50%); opacity:0;
      animation:egBoatWake var(--duration) ease-out var(--delay) infinite paused;
    }
    @keyframes egBoatWake {
      0% {transform:translate(-50%,-55%) scale(.72,.7);opacity:0;}
      25% {opacity:.9;}
      75% {opacity:.5;}
      100% {transform:translate(-50%,-15%) scale(1.5,1.25);opacity:0;}
    }
    .eg-ambient-fireflies .eg-lily-window {
      position:absolute; pointer-events:none; overflow:hidden;
      mask-repeat:no-repeat; mask-size:100% 100%;
      -webkit-mask-repeat:no-repeat; -webkit-mask-size:100% 100%;
    }
    .eg-lily-window .eg-lily-art {
      position:absolute; pointer-events:none; background-repeat:no-repeat;
      transform-origin:50% 70%;
      animation:egLilyBob var(--duration) ease-in-out var(--delay) infinite paused;
    }
    .eg-ambient-fireflies.eg-running .eg-lily-art {animation-play-state:running;}
    @keyframes egLilyBob {
      0%,100% {transform:translateY(0) rotate(0deg);}
      28% {transform:translateY(calc(-1 * var(--bob))) rotate(calc(-1 * var(--tilt)));}
      54% {transform:translateY(.3%) rotate(0deg);}
      78% {transform:translateY(var(--bob)) rotate(var(--tilt));}
    }
    /* The painted dock bird keeps its body, head and wing aligned to
       the original pose. Each soft mask conceals the tiny local motion. */
    .eg-dock-bird-mask {
      position:absolute; pointer-events:none; overflow:hidden;
      mask-repeat:no-repeat; mask-size:100% 100%;
      -webkit-mask-repeat:no-repeat; -webkit-mask-size:100% 100%;
    }
    .eg-dock-bird-art {position:absolute;pointer-events:none;background-repeat:no-repeat;}
    .eg-dock-bird-body {animation:egDockBirdIdle 8.8s ease-in-out infinite paused;}
    .eg-dock-bird-head {animation:egDockBirdLook 7.0s ease-in-out -1.2s infinite paused;}
    .eg-dock-bird-wing {animation:egDockBirdFlutter 10.2s ease-in-out -3.2s infinite paused;}
    .eg-dock-bird-blink {
      position:absolute; pointer-events:none; border-radius:50%;
      background:#2877ae; box-shadow:inset 0 -.45px #24465a;
      opacity:0; animation:egDockBirdBlink 6.4s linear -2s infinite paused;
    }
    .eg-ambient-fireflies.eg-running .eg-dock-bird-body,
    .eg-ambient-fireflies.eg-running .eg-dock-bird-head,
    .eg-ambient-fireflies.eg-running .eg-dock-bird-wing,
    .eg-ambient-fireflies.eg-running .eg-dock-bird-blink {animation-play-state:running;}
    @keyframes egDockBirdIdle {
      0%,18%,36%,57%,78%,100% {transform:rotate(0);}
      12%,30% {transform:rotate(-2.3deg);}
      47%,67% {transform:rotate(1.9deg);}
      88% {transform:rotate(-1.2deg);}
    }
    @keyframes egDockBirdLook {
      0%,18%,42%,70%,100% {transform:rotate(0);}
      10% {transform:rotate(-6.2deg);}
      28%,34% {transform:rotate(5.7deg);}
      58% {transform:rotate(-4.6deg);}
      82%,88% {transform:rotate(4.4deg);}
    }
    @keyframes egDockBirdFlutter {
      0%,48%,64%,100% {transform:rotate(0) scale(1);}
      51%,57% {transform:rotate(-7.6deg) scale(1.10,1.045);}
      54%,60% {transform:rotate(2.5deg) scale(.96,1);}
    }
    @keyframes egDockBirdBlink {
      0%,41%,44%,87%,90%,100% {opacity:0;}
      42%,43%,88%,89% {opacity:1;}
    }
    .eg-rabbit-mask {
      position:absolute; pointer-events:none; overflow:hidden;
      mask-repeat:no-repeat; mask-size:100% 100%;
      -webkit-mask-repeat:no-repeat; -webkit-mask-size:100% 100%;
    }
    .eg-rabbit-art {position:absolute;pointer-events:none;background-repeat:no-repeat;}
    .eg-rabbit-body {animation:egRabbitBreathing 3.0s ease-in-out infinite paused;}
    .eg-rabbit-ears {animation:egRabbitEarTwitch 7.6s ease-in-out -2.1s infinite paused;}
    .eg-rabbit-nose {animation:egRabbitSniff 5.9s ease-in-out -1.1s infinite paused;}
    .eg-ambient-fireflies.eg-running .eg-rabbit-body,
    .eg-ambient-fireflies.eg-running .eg-rabbit-ears,
    .eg-ambient-fireflies.eg-running .eg-rabbit-nose {animation-play-state:running;}
    @keyframes egRabbitBreathing {
      0%,100% {transform:scale(1);}
      46% {transform:scale(1.027,1.043);}
      72% {transform:scale(1.014,1.02);}
    }
    @keyframes egRabbitEarTwitch {
      0%,27%,40%,65%,73%,100% {transform:rotate(0);}
      30%,36% {transform:rotate(-6deg);}
      33%,38% {transform:rotate(3.4deg);}
      68% {transform:rotate(4.8deg);}
      71% {transform:rotate(-3.0deg);}
    }
    @keyframes egRabbitSniff {
      0%,21%,40%,66%,82%,100% {transform:translateY(0) scale(1);}
      24%,30%,36%,69%,75% {transform:translateY(-5%) scale(.97,1.05);}
      27%,33%,38%,72%,78% {transform:translateY(1.8%) scale(1.03,.98);}
    }
    /* Keep the animated fire inside the original stone forge opening. */
    .eg-ambient-fireflies .eg-forge-fire {
      position:absolute; overflow:hidden; pointer-events:none; contain:layout paint;
    }
    .eg-forge-fire .eg-forge-bloom {
      position:absolute; inset:10% 2% 0;
      background:radial-gradient(ellipse at 50% 83%,#fff4c255 0%,#ffbf514d 22%,#ef641b33 45%,transparent 72%);
      transform-origin:50% 92%;
      animation:egForgeGlow 2.3s ease-in-out infinite paused;
    }
    .eg-forge-fire .eg-forge-flame {
      position:absolute; bottom:0; left:var(--flame-x);
      width:var(--flame-w); height:var(--flame-h);
      transform-origin:50% 97%;
      border-radius:72% 24% 47% 40% / 82% 70% 22% 18%;
      background:linear-gradient(to top,#fffbe5f0 0%,#fff09fcf 25%,#ffcc5a9e 51%,#ff8b397d 76%,#ff681a00 100%);
      opacity:.45;
      animation:egForgeFlame var(--duration) ease-in-out var(--delay) infinite paused;
    }
    .eg-forge-fire .eg-forge-ember {
      position:absolute; left:var(--ember-x); top:var(--ember-y);
      width:var(--ember-w); height:var(--ember-h);
      border-radius:50%;
      background:#fff3b1;
      box-shadow:0 0 2px 1px #ffac4d88;
      opacity:0; pointer-events:none;
      animation:egForgeEmber var(--duration) ease-out var(--delay) infinite paused;
    }
    .eg-ambient-fireflies.eg-running .eg-forge-bloom,
    .eg-ambient-fireflies.eg-running .eg-forge-flame,
    .eg-ambient-fireflies.eg-running .eg-forge-ember {animation-play-state:running;}
    @keyframes egForgeGlow {
      0%,100% {transform:scale(.92,.93);opacity:.28;}
      35% {transform:scale(1.06,1.06);opacity:.78;}
      65% {transform:scale(.97,1.02);opacity:.48;}
      82% {transform:scale(1.02,.97);opacity:.65;}
    }
    @keyframes egForgeFlame {
      0%,100% {transform:translateX(-50%) scale(.82,.73) skewX(-8deg);opacity:.28;}
      26% {transform:translateX(-50%) scale(1.04,1.06) skewX(7deg);opacity:.75;}
      52% {transform:translateX(-50%) scale(.89,.83) skewX(-5deg);opacity:.49;}
      76% {transform:translateX(-50%) scale(.95,1.12) skewX(9deg);opacity:.68;}
    }
    @keyframes egForgeEmber {
      0% {transform:translate(-50%,-50%) scale(.55);opacity:0;}
      15% {opacity:.95;}
      55% {opacity:.72;}
      100% {transform:translate(var(--ember-drift),var(--ember-rise)) scale(.4);opacity:0;}
    }
    .eg-ambient-fireflies .eg-butterfly,.eg-ambient-fireflies .eg-bird {
      position:absolute; pointer-events:none; opacity:0;
      animation-play-state:paused;
    }
    .eg-ambient-fireflies .eg-butterfly {
      width:25px;height:22px;
      animation:egButterflyFlight var(--duration) ease-in-out var(--delay) infinite paused;
    }
    .eg-butterfly i,.eg-bird i {
      position:absolute;top:0;width:50%;height:100%;
      animation:egWingBeat var(--beat) ease-in-out infinite alternate paused;
    }
    .eg-butterfly i:first-child,.eg-bird i:first-child {left:0;transform-origin:right center;}
    .eg-butterfly i:last-child,.eg-bird i:last-child {right:0;transform-origin:left center;}
    .eg-butterfly i {background:radial-gradient(ellipse at 65% 30%,#fff1bb,var(--wing) 65%);border-radius:75% 35% 65% 40%;box-shadow:inset 0 0 0 1px #67434088;}
    .eg-butterfly i:last-child {border-radius:35% 75% 40% 65%;}
    .eg-ambient-fireflies .eg-bird {
      left:0;width:34px;height:15px;
      animation:egBirdFlight var(--duration) linear var(--delay) infinite paused;
    }
    .eg-bird i {background:#504b44;clip-path:polygon(0 0,55% 25%,100% 85%,90% 100%,45% 52%,0 15%);}
    .eg-bird i:last-child {clip-path:polygon(100% 0,45% 25%,0 85%,10% 100%,55% 52%,100% 15%);}
    .eg-ambient-fireflies.eg-running .eg-butterfly,
    .eg-ambient-fireflies.eg-running .eg-bird,
    .eg-ambient-fireflies.eg-running .eg-butterfly i,
    .eg-ambient-fireflies.eg-running .eg-bird i {animation-play-state:running;}
    @keyframes egWingBeat {from{transform:scaleX(1)}to{transform:scaleX(.25)}}
    @keyframes egButterflyFlight {
      0%,100%{transform:translate(0,0) rotate(-12deg);opacity:0}
      12%{opacity:1}
      30%{transform:translate(70px,-45px) rotate(20deg);opacity:1}
      55%{transform:translate(110px,20px) rotate(-18deg);opacity:1}
      80%{transform:translate(35px,48px) rotate(12deg);opacity:.9}
      95%{opacity:0}
    }
    @keyframes egBirdFlight {
      0%{transform:translate(-60px,0);opacity:0}
      5%{opacity:.85}
      25%{transform:translate(380px,-38px);opacity:.85}
      50%{transform:translate(850px,18px);opacity:.85}
      72%{transform:translate(1280px,-55px);opacity:.85}
      92%,100%{transform:translate(1720px,-10px);opacity:0}
    }
    @media(prefers-reduced-motion:reduce) { .eg-ambient-fireflies { display:none!important; } }
  `;
  document.head.appendChild(style);
  // Normalized artwork coordinates, initially placed in open garden/green areas.
  const anchors = [[.44,.56],[.54,.65],[.34,.66],[.65,.57],[.24,.59],[.77,.66],[.48,.78],
    [.12,.59],[.19,.69],[.29,.74],[.60,.76],[.72,.43],[.85,.59],[.30,.39],[.63,.35],[.39,.82]];
  const count = matchMedia('(max-width: 600px)').matches ? 12 : anchors.length;
  anchors.slice(0,count).forEach(([x,y],i) => {
    const dot = document.createElement('span');
    dot.className = 'eg-firefly';
    dot.style.left = (x*100)+'%';
    dot.style.top = (y*100)+'%';
    dot.style.setProperty('--duration',(5.5+(i%5)*.8)+'s');
    dot.style.setProperty('--delay',(-i*1.37)+'s');
    layer.appendChild(dot);
  });
  // Provisional chimney anchors inferred from the existing building outlines.
  // Adjust these normalized coordinates after reviewing the live artwork.
  const chimneys = [{x:.405,y:.137},{x:.085,y:.185}];
  chimneys.forEach(({x,y}, chimney) => {
    for (let i=0;i<5;i++) {
      const puff = document.createElement('span');
      puff.className = 'eg-chimney-smoke';
      puff.style.left = (x*100)+'%';
      puff.style.top = (y*100)+'%';
      const duration = 7.5 + chimney;
      puff.style.setProperty('--duration',duration+'s');
      puff.style.setProperty('--delay',(-i*duration/5-chimney*.7)+'s');
      layer.appendChild(puff);
    }
  });
  // The source Hearthstead painting is 1672 × 941. Measure actual landmarks
  // in artwork pixels, then normalize both positions and sizes so the effects
  // stay registered to the painting through viewport changes and camera zoom.
  const artWidth = 1672, artHeight = 941;
  function placeOnArt(effect,x,y,width,height) {
    effect.style.left = (x/artWidth*100)+'%';
    effect.style.top = (y/artHeight*100)+'%';
    effect.style.setProperty('--width',(width/artWidth*100)+'%');
    effect.style.setProperty('--height',(height/artHeight*100)+'%');
  }
  // Sunlight follows openings in the golden and pink tree canopies.
  // Each narrow source feathers into a wider ray that fades before the
  // foreground. Coordinates are from the original painting, not the viewport.
  const sunlight = document.createElement('div');
  sunlight.className='eg-canopy-light';
  const sunbeams=[
    // Western canopy gap, toward the garden path.
    {outline:[[438,52],[454,57],[354,429],[286,418]],seconds:19.4,delay:-4.1},
    {outline:[[485,77],[494,79],[424,457],[380,446]],seconds:23.1,delay:-11},
    // Pink canopy gaps over the open plaza and right-hand path.
    {outline:[[1092,128],[1109,132],[1017,445],[940,433]],seconds:22.7,delay:-8.2},
    {outline:[[1502,104],[1517,108],[1339,500],[1248,487]],seconds:25.3,delay:-2.8},
    {outline:[[1576,118],[1589,124],[1453,532],[1384,521]],seconds:20.9,delay:-14}
  ];
  sunbeams.forEach(({outline,seconds,delay})=>{
    const xs=outline.map(p=>p[0]),ys=outline.map(p=>p[1]);
    const x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y;
    const ray=document.createElement('div');
    ray.className='eg-sunbeam';
    ray.style.left=(x/artWidth*100)+'%';
    ray.style.top=(y/artHeight*100)+'%';
    ray.style.width=(w/artWidth*100)+'%';
    ray.style.height=(h/artHeight*100)+'%';
    ray.style.setProperty('--source-x',(((outline[0][0]+outline[1][0])/2-x)/w*100)+'%');
    ray.style.setProperty('--source-y',(((outline[0][1]+outline[1][1])/2-y)/h*100)+'%');
    ray.style.setProperty('--duration',seconds+'s');
    ray.style.setProperty('--delay',delay+'s');
    const core=document.createElement('i');
    core.className='eg-sunbeam-core';
    const clip='polygon('+outline.map(([px,py])=>((px-x)/w*100)+'% '+((py-y)/h*100)+'%').join(',')+')';
    core.style.clipPath=core.style.webkitClipPath=clip;
    ray.appendChild(core);
    sunlight.appendChild(ray);
  });
  // Very soft dappled patches on the already sunlit cobblestones/grass,
  // not extra glowing points or lens flares.
  const dapples=[[420,466,76,32],[467,484,58,24],[770,457,86,30],
    [1119,472,107,32],[1256,503,93,33],[1469,529,84,28]];
  dapples.forEach(([x,y,w,h],i)=>{
    const dapple=document.createElement('span');
    dapple.className='eg-sun-dapple';
    placeOnArt(dapple,x,y,w,h);
    dapple.style.setProperty('--duration',(13.6+i*1.7)+'s');
    dapple.style.setProperty('--delay',(-i*2.4-1)+'s');
    sunlight.appendChild(dapple);
  });
  layer.prepend(sunlight);
  // Trace the visible water in the painting rather than animating rectangles.
  // Each strand follows an individual route between measured points.
  // Separate masks keep the moving highlights off rocks, foliage and the bridge.
  const cascades = [
    {
      name:'distant-upper', box:[483,145,80,111],
      outline:[[489,148],[517,147],[540,150],[548,160],[551,195],[552,218],[558,242],[555,251],[514,254],[486,244],[496,227],[494,194],[491,165]],
      strands:[
        [494,150,505,242,3,17,1.42,-6],[502,152,509,246,3,23,1.8,-4],
        [510,153,517,248,4,20,1.5,-4],[518,152,522,249,3,17,1.95,-2],
        [526,154,531,247,4,24,1.62,-3],[534,155,538,247,3,18,1.7,-2],
        [543,162,547,246,3,22,1.48,-3]
      ]
    },
    {
      name:'distant-lower', box:[482,240,78,87],
      outline:[[484,244],[506,247],[519,249],[540,246],[555,248],[549,265],[541,284],[543,299],[551,319],[540,325],[523,321],[513,308],[505,289],[498,276],[493,261]],
      strands:[
        [490,247,511,292,3,13,1.15,-24],[501,249,516,310,3,16,1.4,-13],
        [512,251,528,320,4,17,1.16,-13],[523,252,537,321,3,15,1.55,-11],
        [534,251,538,287,3,12,1.3,-6],[546,250,539,279,3,12,1.18,14]
      ]
    },
    {
      name:'bridge-cascade', box:[857,690,208,84],
      outline:[[860,720],[868,716],[877,729],[883,745],[889,760],[915,757],[912,731],[905,709],[897,697],[916,693],[944,694],[971,699],[991,708],[1008,719],[1023,733],[1041,743],[1054,750],[1059,759],[1034,770],[992,769],[949,769],[906,771],[871,769],[861,752]],
      strands:[
        [866,720,879,763,3,13,1.05,-16],[874,725,886,765,3,16,1.22,-15],
        [909,700,929,760,4,18,1.24,-18],[916,698,937,758,4,19,1.08,-19],
        [927,698,948,760,4,20,1.3,-19],[937,699,957,759,3,21,1.16,-18],
        [947,701,967,761,4,18,1.1,-18],[959,702,978,759,4,17,1.36,-18],
        [970,705,990,759,3,18,1.2,-20],[982,711,1002,757,4,16,1.04,-23],
        [992,717,1014,757,3,16,1.3,-27],[1006,726,1030,756,3,12,1.11,-36],
        [1021,739,1043,758,3,10,1.22,-46]
      ]
    }
  ];
  cascades.forEach(({name,box,outline,strands}) => {
    const [left,top,width,height] = box;
    const fall = document.createElement('div');
    fall.className = 'eg-waterfall';
    fall.dataset.cascade = name;
    fall.style.left = (left/artWidth*100)+'%';
    fall.style.top = (top/artHeight*100)+'%';
    fall.style.width = (width/artWidth*100)+'%';
    fall.style.height = (height/artHeight*100)+'%';
    const localX = x => ((x-left)/width*100)+'%';
    const localY = y => ((y-top)/height*100)+'%';
    const clip = 'polygon('+outline.map(([x,y])=>localX(x)+' '+localY(y)).join(',')+')';
    fall.style.clipPath = clip;
    fall.style.webkitClipPath = clip;
    strands.forEach(([x0,y0,x1,y1,w,h,duration,tilt],i) => {
      const streak = document.createElement('span');
      streak.className = 'eg-waterfall-streak';
      const vars = {
        'from-x':localX(x0),'from-y':localY(y0), 
        // Translate by the travel distance in units of this streak's own size.
        'end-x':((x1-x0)/w*100-50)+'%','end-y':((y1-y0)/h*100-50)+'%',
        'streak-width':(w/width*100)+'%','streak-height':(h/height*100)+'%',
        'duration':duration+'s','delay':(-((i*.37+.18)%duration))+'s','tilt':tilt+'deg',
        'strength':(.43+(i%3)*.13).toFixed(2)
      };
      Object.entries(vars).forEach(([key,value])=>streak.style.setProperty('--'+key,value));
      fall.appendChild(streak);
    });
    layer.appendChild(fall);
  });
  // Small, soft bursts in the existing white foam at the foot of the falls.
  const foam = [[515,246,15,7],[539,248,19,7],[534,322,17,5],
    [877,765,18,7],[921,760,24,8],[955,760,26,8],[991,757,22,7],[1026,755,23,7]];
  foam.forEach(([x,y,w,h],i) => {
    const splash = document.createElement('span');
    splash.className = 'eg-waterfall-foam';
    placeOnArt(splash,x,y,w,h);
    splash.style.setProperty('--duration',(1.35+(i%4)*.27)+'s');
    splash.style.setProperty('--delay',(-i*.43)+'s');
    layer.appendChild(splash);
  });
  // Keep the entire expanded ellipse in open water: no dock, boat, rocks,
  // bridge deck, or lily pads. Smaller glints follow naturally bright water.
  const water = [
    [899,678,'glint',30,3], // stream under bridge
    [948,687,'glint',36,3],
    [937,779,'ripple',67,12], // pool below the waterfall
    [1068,772,'glint',70,4],
    [1100,809,'ripple',70,13],
    [1168,785,'glint',48,4],
    [1047,868,'glint',56,4],
    [1134,856,'ripple',83,15],
    [1225,831,'glint',64,4],
    [1284,876,'ripple',86,16],
    [1385,864,'glint',60,4],
    [1465,883,'ripple',78,15],
    [1530,856,'glint',54,4],
    [1261,914,'glint',63,4]
  ];
  water.forEach(([x,y,kind,width,height],i) => {
    const effect = document.createElement('span');
    effect.className = 'eg-water-'+kind;
    placeOnArt(effect,x,y,width,height*(kind==='ripple'?1.15:1.25));
    const period=3.75+((i*7)%13)*.15;
    effect.style.setProperty('--duration',period.toFixed(2)+'s');
    effect.style.setProperty('--delay',(-period*((i*.61803398875+.12)%1)).toFixed(3)+'s');
    layer.appendChild(effect);
  });
  // Each glow is centered on a painted flame, lantern glass, or lit window
  // rather than the building itself. Sizes match the individual light sources.
  const lights = [
    [184,327,36,44],[260,365,65,54],[431,307,25,34], // Workshop and path
    [677,326,44,47],[822,226,35,42],[941,245,32,34], // Cottage windows
    [826,321,27,29],[943,325,39,43],[775,315,35,42],[887,317,30,40],
    [632,492,44,54], // Garden path lantern
    [1029,137,29,37],[1110,169,29,34], // Hanging tree lanterns
    [1260,91,25,32],[1330,154,56,95],[1332,238,28,30],[1262,217,24,33], // Library
    [1495,180,30,38],[1558,166,31,36],
    [1288,391,23,30],[1307,376,19,24],[1344,380,21,27], // Market stalls
    [1410,380,27,32],[1456,377,23,30],[1562,370,27,33],
    [1455,599,35,45] // Dock lantern
  ];
  // The lanterns are on independent, non-identical clocks. A deterministic
  // stagger gives each one a different cycle and starting phase on every device.
  const lanternIndices = new Set([0,2,8,9,10,11,12,16,17,18,19,20,21,22,23,24,25]);
  lights.forEach(([x,y,width,height],i) => {
    const light = document.createElement('span');
    const lantern=lanternIndices.has(i);
    light.className = 'eg-warm-light'+(lantern?' eg-lantern-light':'');
    placeOnArt(light,x,y,width*(lantern?1.10:1),height*(lantern?1.10:1));
    const duration=3.12+((i*17)%29)*.137;
    const phase=(i*.61803398875+.071)%1;
    light.style.setProperty('--duration',duration.toFixed(3)+'s');
    light.style.setProperty('--delay',(-duration*phase).toFixed(3)+'s');
    layer.appendChild(light);
  });
  // Boat rocking: a local crop of the actual source painting, not a second
  // boat drawing. The fixed, soft edge hides the transition at rest and
  // throughout the small rotation. The dock stays outside the main mask.
  const sceneArt = window.EGLivingHearthstead && window.EGLivingHearthstead.art;
  if (sceneArt && typeof CSS !== 'undefined' && (
      CSS.supports('mask-image','url("x")') || CSS.supports('-webkit-mask-image','url("x")'))) {
    const bx=1306, by=733, bw=260, bh=119, pad=12;
    const boatWindow=document.createElement('div');
    boatWindow.className='eg-boat-window';
    boatWindow.style.left=(bx/artWidth*100)+'%';
    boatWindow.style.top=(by/artHeight*100)+'%';
    boatWindow.style.width=(bw/artWidth*100)+'%';
    boatWindow.style.height=(bh/artHeight*100)+'%';
    // Coordinates hug the hull but extend a few pixels into the shadow/water.
    // A 2px feather makes the surrounding painting continuous at the edges.
    const outline=[[1314,741],[1329,741],[1343,750],[1366,754],[1400,755],
      [1434,756],[1473,760],[1508,766],[1549,770],[1557,782],[1549,805],
      [1533,831],[1508,840],[1471,843],[1424,843],[1380,836],[1353,825],
      [1339,809],[1325,780],[1316,760]];
    const points=outline.map(([x,y])=>(x-bx)+','+(y-by)).join(' ');
    const mask='<svg xmlns="http://www.w3.org/2000/svg" width="'+bw+'" height="'+bh+'" viewBox="0 0 '+bw+' '+bh+'"><defs><filter id="f" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2"/></filter></defs><polygon points="'+points+'" fill="white" filter="url(#f)"/></svg>';
    const maskUrl='url("data:image/svg+xml,'+encodeURIComponent(mask)+'")';
    boatWindow.style.maskImage=maskUrl;
    boatWindow.style.webkitMaskImage=maskUrl;
    const boatArt=document.createElement('span');
    boatArt.className='eg-boat-art';
    // Draw with extra padding so the rotated rectangle always covers the
    // stationary mask. Match the background image's exact sizing and offset.
    const sampleW=bw+pad*2, sampleH=bh+pad*2;
    boatArt.style.left=(-pad/bw*100)+'%';
    boatArt.style.top=(-pad/bh*100)+'%';
    boatArt.style.width=(sampleW/bw*100)+'%';
    boatArt.style.height=(sampleH/bh*100)+'%';
    boatArt.style.backgroundImage='url("'+sceneArt+'")';
    boatArt.style.backgroundSize=(artWidth/sampleW*100)+'% '+(artHeight/sampleH*100)+'%';
    boatArt.style.backgroundPosition=((bx-pad)/(artWidth-sampleW)*100)+'% '+((by-pad)/(artHeight-sampleH)*100)+'%';
    boatWindow.appendChild(boatArt);
    // The mask stays fixed to the scene; only the padded art inside rocks.
    layer.appendChild(boatWindow);
  }
  // Quiet wake lines just below the hull, independent of mask support.
  const boatWakes=[[1376,835,60,5],[1430,843,100,7],[1501,837,67,6]];
  boatWakes.forEach(([x,y,w,h],i)=>{
    const wake=document.createElement('span');
    wake.className='eg-boat-wake';
    placeOnArt(wake,x,y,w,h);
    wake.style.setProperty('--duration',(4.6+i*.6)+'s');
    wake.style.setProperty('--delay',(-i*1.5)+'s');
    layer.appendChild(wake);
  });
  // Water lilies and their adjacent pads are painted into the scene. Use
  // feathered local copies, with each floating group moving independently.
  // The rightmost lilies touch the artwork edge, so those bob vertically
  // without rotation; their source pixels never run out at that edge.
  if (sceneArt && typeof CSS !== 'undefined' && (
      CSS.supports('mask-image','url("x")') || CSS.supports('-webkit-mask-image','url("x")'))) {
    const lilies=[
      {name:'left-flower',box:[824,801,168,73],duration:6.8,delay:-1.1,bob:'2%',tilt:'.85deg',
        outline:[[830,840],[837,830],[864,828],[869,806],[892,804],[919,804],[934,812],[937,820],
          [969,820],[987,824],[990,833],[979,840],[974,844],[982,850],[987,856],[978,865],
          [950,870],[922,870],[903,861],[877,861],[870,853],[846,853],[830,847]]},
      {name:'left-loose-pad',box:[977,834,76,31],duration:5.7,delay:-3.3,bob:'3.8%',tilt:'1.05deg',
        outline:[[979,847],[986,841],[1000,838],[1025,838],[1043,841],[1050,848],
          [1048,856],[1035,861],[1008,862],[990,858],[980,853]]},
      {name:'right-flower',box:[1547,772,125,65],duration:7.4,delay:-4.5,bob:'2.2%',tilt:'0deg',
        outline:[[1551,817],[1560,809],[1573,806],[1572,789],[1592,785],[1597,776],
          [1618,774],[1639,776],[1657,779],[1664,791],[1672,795],[1672,827],
          [1640,832],[1621,833],[1607,832],[1599,828],[1575,830],[1555,826]]},
      {name:'right-loose-pad',box:[1604,834,68,36],duration:6.2,delay:-2.3,bob:'3.2%',tilt:'0deg',
        outline:[[1607,852],[1614,843],[1633,838],[1655,837],[1672,838],[1672,866],
          [1647,866],[1625,862],[1612,858]]}
    ];
    lilies.forEach(({name,box,outline,duration,delay,bob,tilt})=>{
      const [x,y,w,h]=box,pad=8;
      const frame=document.createElement('div');
      frame.className='eg-lily-window';
      frame.dataset.lily=name;
      frame.style.left=(x/artWidth*100)+'%';
      frame.style.top=(y/artHeight*100)+'%';
      frame.style.width=(w/artWidth*100)+'%';
      frame.style.height=(h/artHeight*100)+'%';
      const points=outline.map(([px,py])=>(px-x)+','+(py-y)).join(' ');
      const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><defs><filter id="f" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur stdDeviation="1.6"/></filter></defs><polygon points="'+points+'" fill="white" filter="url(#f)"/></svg>';
      frame.style.maskImage=frame.style.webkitMaskImage='url("data:image/svg+xml,'+encodeURIComponent(svg)+'")';
      const float=document.createElement('span');
      float.className='eg-lily-art';
      const sampleX=Math.max(0,x-pad),sampleY=Math.max(0,y-pad);
      const sampleW=Math.min(artWidth,x+w+pad)-sampleX;
      const sampleH=Math.min(artHeight,y+h+pad)-sampleY;
      float.style.left=((sampleX-x)/w*100)+'%';
      float.style.top=((sampleY-y)/h*100)+'%';
      float.style.width=(sampleW/w*100)+'%';
      float.style.height=(sampleH/h*100)+'%';
      float.style.backgroundImage='url("'+sceneArt+'")';
      float.style.backgroundSize=(artWidth/sampleW*100)+'% '+(artHeight/sampleH*100)+'%';
      float.style.backgroundPosition=(sampleX/(artWidth-sampleW)*100)+'% '+(sampleY/(artHeight-sampleH)*100)+'%';
      float.style.setProperty('--duration',duration+'s');
      float.style.setProperty('--delay',delay+'s');
      float.style.setProperty('--bob',bob);
      float.style.setProperty('--tilt',tilt);
      frame.appendChild(float);
      layer.appendChild(frame);
    });
  }
  // Animate the bluebird on the expedition dock's short post (not the
  // bird silhouettes crossing the sky). Three nested local art patches
  // preserve the painted feathers, eye and beak without inventing new art.
  if (sceneArt && typeof CSS !== 'undefined' && (
      CSS.supports('mask-image','url("x")') || CSS.supports('-webkit-mask-image','url("x")'))) {
    function birdPatch(parent,parentRect,name,box,outline,pivot) {
      const [px,py,pw,ph]=parentRect,[x,y,w,h]=box,pad=5;
      const frame=document.createElement('div');
      frame.className='eg-dock-bird-mask';
      frame.dataset.birdPart=name;
      frame.style.left=((x-px)/pw*100)+'%';
      frame.style.top=((y-py)/ph*100)+'%';
      frame.style.width=(w/pw*100)+'%';
      frame.style.height=(h/ph*100)+'%';
      const pts=outline.map(([ax,ay])=>(ax-x)+','+(ay-y)).join(' ');
      const mask='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><defs><filter id="f" x="-35%" y="-35%" width="170%" height="170%"><feGaussianBlur stdDeviation="1.3"/></filter></defs><polygon points="'+pts+'" fill="white" filter="url(#f)"/></svg>';
      frame.style.maskImage=frame.style.webkitMaskImage='url("data:image/svg+xml,'+encodeURIComponent(mask)+'")';
      const sprite=document.createElement('div');
      sprite.className='eg-dock-bird-art eg-dock-bird-'+name;
      const sx=x-pad,sy=y-pad,sw=w+pad*2,sh=h+pad*2;
      sprite.style.left=(-pad/w*100)+'%';
      sprite.style.top=(-pad/h*100)+'%';
      sprite.style.width=(sw/w*100)+'%';
      sprite.style.height=(sh/h*100)+'%';
      sprite.style.backgroundImage='url("'+sceneArt+'")';
      sprite.style.backgroundSize=(artWidth/sw*100)+'% '+(artHeight/sh*100)+'%';
      sprite.style.backgroundPosition=(sx/(artWidth-sw)*100)+'% '+(sy/(artHeight-sh)*100)+'%';
      sprite.style.transformOrigin=((pivot[0]-sx)/sw*100)+'% '+((pivot[1]-sy)/sh*100)+'%';
      frame.appendChild(sprite);
      parent.appendChild(frame);
      return {sprite,rect:[sx,sy,sw,sh]};
    }
    // The body mask ends above the feet, which stay painted on the post.
    const body=birdPatch(layer,[0,0,artWidth,artHeight],'body',[1316,560,71,58],
      [[1318,609],[1328,601],[1333,593],[1343,581],[1350,576],[1351,569],[1355,563],
       [1363,562],[1370,565],[1375,570],[1384,572],[1385,577],[1373,579],[1373,587],
       [1368,596],[1361,603],[1356,604],[1348,601],[1332,613],[1326,616],[1319,613]],[1359,604]);
    // The head rotates around the neck, giving small inquisitive nods.
    const head=birdPatch(body.sprite,body.rect,'head',[1348,561,39,31],
      [[1350,577],[1351,568],[1356,563],[1363,562],[1372,565],[1376,570],[1385,573],
       [1385,577],[1374,579],[1372,585],[1365,589],[1357,586],[1351,582]],[1358,581]);
    // A short feather ruffle remains within the upper blue wing.
    birdPatch(body.sprite,body.rect,'wing',[1331,577,36,29],
      [[1333,597],[1338,586],[1349,579],[1358,578],[1363,583],[1364,589],[1357,596],
       [1348,601],[1340,604],[1334,601]],[1357,584]);
    // Blink over the actual painted eye; it follows the small head movement.
    const [hx,hy,hw,hh]=head.rect;
    const blink=document.createElement('i');
    blink.className='eg-dock-bird-blink';
    blink.style.left=((1364.5-hx)/hw*100)+'%';
    blink.style.top=((571.8-hy)/hh*100)+'%';
    blink.style.width=(4.2/hw*100)+'%';
    blink.style.height=(2.5/hh*100)+'%';
    head.sprite.appendChild(blink);
  }
  // The painted garden rabbit has three independently moving patches.
  // Feathered masks let it breathe and sniff without moving its seated
  // paws, the nearby foreground rock, or the grass around it.
  if (sceneArt && typeof CSS !== 'undefined' && (
      CSS.supports('mask-image','url("x")') || CSS.supports('-webkit-mask-image','url("x")'))) {
    const rabbitParts=[
      {name:'body',box:[136,768,68,56],pivot:[171,818],
        outline:[[140,804],[143,792],[149,786],[157,780],[168,776],[173,769],
          [185,773],[195,775],[198,783],[199,791],[196,801],[191,810],[188,818],
          [176,820],[164,820],[153,817],[143,812]]},
      {name:'ears',box:[140,719,47,43],pivot:[174,754],
        outline:[[142,732],[144,727],[151,728],[159,731],[160,723],[165,720],
          [171,724],[177,729],[182,738],[184,748],[181,753],[176,757],
          [170,760],[160,755],[151,749],[145,742]]},
      {name:'nose',box:[191,758,21,21],pivot:[198,768],
        outline:[[194,760],[202,761],[208,764],[211,768],[208,772],[203,776],
          [197,777],[192,774],[193,766]]}
    ];
    rabbitParts.forEach(({name,box,pivot,outline})=>{
      const [x,y,w,h]=box,pad=5;
      const frame=document.createElement('div');
      frame.className='eg-rabbit-mask';
      frame.dataset.rabbitPart=name;
      frame.style.left=(x/artWidth*100)+'%';
      frame.style.top=(y/artHeight*100)+'%';
      frame.style.width=(w/artWidth*100)+'%';
      frame.style.height=(h/artHeight*100)+'%';
      const pts=outline.map(([ax,ay])=>(ax-x)+','+(ay-y)).join(' ');
      const mask='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'"><defs><filter id="f" x="-35%" y="-35%" width="170%" height="170%"><feGaussianBlur stdDeviation="1.25"/></filter></defs><polygon points="'+pts+'" fill="white" filter="url(#f)"/></svg>';
      frame.style.maskImage=frame.style.webkitMaskImage='url("data:image/svg+xml,'+encodeURIComponent(mask)+'")';
      const sprite=document.createElement('div');
      sprite.className='eg-rabbit-art eg-rabbit-'+name;
      const sx=x-pad,sy=y-pad,sw=w+pad*2,sh=h+pad*2;
      sprite.style.left=(-pad/w*100)+'%';
      sprite.style.top=(-pad/h*100)+'%';
      sprite.style.width=(sw/w*100)+'%';
      sprite.style.height=(sh/h*100)+'%';
      sprite.style.backgroundImage='url("'+sceneArt+'")';
      sprite.style.backgroundSize=(artWidth/sw*100)+'% '+(artHeight/sh*100)+'%';
      sprite.style.backgroundPosition=(sx/(artWidth-sw)*100)+'% '+(sy/(artHeight-sh)*100)+'%';
      sprite.style.transformOrigin=((pivot[0]-sx)/sw*100)+'% '+((pivot[1]-sy)/sh*100)+'%';
      frame.appendChild(sprite);
      layer.appendChild(frame);
    });
  }
  // The visible Workshop forge opening (not the surrounding brick arch).
  // Artwork coordinates: 229..296 on x, 333..386 on y.
  const forge = document.createElement('div');
  forge.className = 'eg-forge-fire';
  const forgeWidth = 67, forgeHeight = 53;
  forge.style.left = (229/artWidth*100)+'%';
  forge.style.top = (333/artHeight*100)+'%';
  forge.style.width = (forgeWidth/artWidth*100)+'%';
  forge.style.height = (forgeHeight/artHeight*100)+'%';
  const forgeClip = 'polygon(3% 96%,3% 66%,12% 39%,24% 18%,42% 7%,58% 7%,75% 19%,88% 39%,96% 65%,96% 96%)';
  forge.style.clipPath = forgeClip;
  forge.style.webkitClipPath = forgeClip;
  const bloom = document.createElement('span');
  bloom.className = 'eg-forge-bloom';
  forge.appendChild(bloom);
  // Asymmetric tongues of flame at different heights and rhythms.
  const flames = [[15,13,20,1.05],[26,17,31,.87],[40,19,37,1.18],
    [52,17,30,.81],[63,15,39,1.1],[77,13,25,.94],[86,10,17,1.26]];
  flames.forEach(([x,w,h,duration],i) => {
    const flame = document.createElement('span');
    flame.className = 'eg-forge-flame';
    flame.style.setProperty('--flame-x',x+'%');
    flame.style.setProperty('--flame-w',(w/forgeWidth*100)+'%');
    flame.style.setProperty('--flame-h',(h/forgeHeight*100)+'%');
    flame.style.setProperty('--duration',duration+'s');
    flame.style.setProperty('--delay',(-i*.19)+'s');
    forge.appendChild(flame);
  });
  const embers = [[18,86,13,27,2,1.6],[30,81,-4,29,2.3,1.8],
    [42,73,5,22,1.8,1.38],[54,83,-7,31,2.1,1.95],
    [67,76,7,24,1.7,1.55],[80,84,-8,30,2,1.72],
    [48,90,-6,25,2.5,2.1],[61,92,4,33,1.9,1.82]];
  embers.forEach(([x,y,drift,rise,size,duration],i) => {
    const ember = document.createElement('span');
    ember.className = 'eg-forge-ember';
    ember.style.setProperty('--ember-x',x+'%');
    ember.style.setProperty('--ember-y',y+'%');
    ember.style.setProperty('--ember-w',(size/forgeWidth*100)+'%');
    ember.style.setProperty('--ember-h',(size/forgeHeight*100)+'%');
    ember.style.setProperty('--ember-drift',(-50+drift/size*100)+'%');
    ember.style.setProperty('--ember-rise',(-50-rise/size*100)+'%');
    ember.style.setProperty('--duration',duration+'s');
    ember.style.setProperty('--delay',(-i*.29)+'s');
    forge.appendChild(ember);
  });
  layer.appendChild(forge);
  // Falling blossom petals begin at the left and right pink tree canopies.
  // Every entry is an artwork pixel origin and a signed breeze distance;
  // the fall appears in front of the scene, never spawning from buildings.
  const petals = [
    [43,72,118,302,7,9,12.7], [113,46,105,348,9,11,14.2],
    [207,21,82,260,6,8,11.1], [78,103,144,356,8,10,15.4],
    [802,40,110,305,7,9,12.8], [859,81,148,363,9,12,15.3],
    [933,125,-123,300,7,10,13.7], [976,54,180,360,8,11,15.9],
    [1034,89,-148,342,7,9,12.3], [1100,117,107,281,9,11,13.9],
    [1166,48,-108,382,6,9,16.4], [1240,24,116,315,7,10,14.8],
    [1370,28,-130,350,8,10,13.5], [1452,82,-174,390,8,11,16.1],
    [1503,116,-93,292,7,9,12.4], [1560,55,70,375,8,11,15.1],
    [1612,100,-142,325,9,12,14.5], [1650,132,-130,296,7,9,13.1]
  ];
  const petalPalette = [
    ['#ffe2ed','#f7a8c8','#d879a2'],
    ['#ffd1ec','#ee90bd','#c870a1'],
    ['#ffeef5','#f6bfd6','#df8eae']
  ];
  const petalLimit = count === 12 ? 12 : petals.length;
  // Sample the full list on narrow screens so both canopies remain animated.
  const selectedPetals = petals.filter((_,i) => petalLimit === petals.length || i%3!==1);
  selectedPetals.forEach(([x,y,wind,drop,w,h,duration],i) => {
    const flight = document.createElement('span');
    flight.className = 'eg-petal-flight';
    const width = Math.abs(wind);
    flight.style.left = (x/artWidth*100)+'%';
    flight.style.top = (y/artHeight*100)+'%';
    flight.style.width = (width/artWidth*100)+'%';
    flight.style.height = (drop/artHeight*100)+'%';
    flight.style.setProperty('--direction',wind<0?'-1':'1');
    flight.style.setProperty('--duration',duration+'s');
    flight.style.setProperty('--delay',(-((i*2.73+.8)%duration))+'s');
    const petal = document.createElement('i');
    petal.className = 'eg-blossom-petal';
    const [light,color,edge] = petalPalette[i%petalPalette.length];
    petal.style.setProperty('--petal-width',(w/width*100)+'%');
    petal.style.setProperty('--petal-height',(h/drop*100)+'%');
    petal.style.setProperty('--petal-light',light);
    petal.style.setProperty('--petal-color',color);
    petal.style.setProperty('--petal-edge',edge);
    petal.style.setProperty('--flutter',(3.4+(i%5)*.47)+'s');
    petal.style.setProperty('--flutter-delay',(-i*.61)+'s');
    flight.appendChild(petal);
    layer.appendChild(flight);
  });
  // Wildlife paths use the garden area and upper portion of the map.
  const butterflies = [[.12,.58,'#e5a359'],[.19,.64,'#b39adf'],[.24,.57,'#eaa5c5'],[.32,.70,'#e4ba64']];
  function wildlife(kind,x,y,duration,delay,beat,color) {
    const creature = document.createElement('span');
    creature.className = 'eg-'+kind;
    creature.style.left = (x*100)+'%';
    creature.style.top = (y*100)+'%';
    creature.style.setProperty('--duration',duration+'s');
    creature.style.setProperty('--delay',delay+'s');
    creature.style.setProperty('--beat',beat+'s');
    if(color) creature.style.setProperty('--wing',color);
    creature.append(document.createElement('i'),document.createElement('i'));
    layer.appendChild(creature);
  }
  butterflies.slice(0,count===12?3:4).forEach(([x,y,color],i) =>
    wildlife('butterfly',x,y,12+i*2,-i*3.1,.22,color));
  wildlife('bird',0,.12,36,-6,.55);
  wildlife('bird',0,.19,49,-20,.7);
  world.appendChild(layer);
  let visible = true;
  const drawer = document.getElementById('worldMapDrawer');
  function sync() {
    const active = visible && !document.hidden && !motion.matches &&
      world.classList.contains('eg-living-hearthstead') &&
      !(drawer && drawer.classList.contains('open'));
    layer.classList.toggle('eg-running',active);
    layer.style.visibility = active ? 'visible' : 'hidden';
  }
  document.addEventListener('visibilitychange',sync);
  if (motion.addEventListener) motion.addEventListener('change',sync);
  else if (motion.addListener) motion.addListener(sync);
  const observer = new MutationObserver(sync);
  observer.observe(world,{attributes:true,attributeFilter:['class']});
  if (drawer) observer.observe(drawer,{attributes:true,attributeFilter:['class']});
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      sync();
    }).observe(world);
  }
  sync();
})();
