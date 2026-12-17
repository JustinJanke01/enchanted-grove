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
  layer.dataset.version = '8';
  layer.style.cssText = 'position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:2';
  const style = document.createElement('style');
  style.textContent = `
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
    .eg-ambient-fireflies .eg-water-ripple {
      position:absolute; width:var(--width); height:var(--height);
      box-sizing:border-box; border-radius:50%; border:1.5px solid #e6ffffb8;
      box-shadow:0 0 2px #397f9c55,0 0 5px #b2e8e966;
      pointer-events:none; opacity:0;
      animation:egWaterRipple var(--duration) ease-out var(--delay) infinite;
      animation-play-state:paused;
    }
    .eg-ambient-fireflies .eg-water-glint {
      position:absolute; width:var(--width); height:var(--height);
      border-radius:50%;
      background:linear-gradient(90deg,transparent,#eafcffd9,transparent);
      pointer-events:none; opacity:0;
      animation:egWaterGlint var(--duration) ease-in-out var(--delay) infinite;
      animation-play-state:paused;
    }
    .eg-ambient-fireflies.eg-running .eg-water-ripple,
    .eg-ambient-fireflies.eg-running .eg-water-glint { animation-play-state:running; }
    @keyframes egWaterRipple {
      0% { transform:translate(-50%,-50%) scale(.35); opacity:0; }
      15% { opacity:.8; }
      65% { opacity:.5; }
      100% { transform:translate(-50%,-50%) scale(1.45); opacity:0; }
    }
    @keyframes egWaterGlint {
      0%,100% { transform:translate(-50%,-50%) scaleX(.45); opacity:0; }
      35% { transform:translate(-50%,-50%) scaleX(1); opacity:.8; }
      70% { transform:translate(-50%,-50%) scaleX(.7); opacity:.55; }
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
    placeOnArt(effect,x,y,width,height);
    effect.style.setProperty('--duration',(4.8+(i%4)*.7)+'s');
    effect.style.setProperty('--delay',(-i*1.13)+'s');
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
  lights.forEach(([x,y,width,height],i) => {
    const light = document.createElement('span');
    light.className = 'eg-warm-light';
    placeOnArt(light,x,y,width,height);
    light.style.setProperty('--duration',(3.8+(i%4)*.9)+'s');
    light.style.setProperty('--delay',(-i*.93)+'s');
    layer.appendChild(light);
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
