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
  layer.dataset.version = '7';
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
      position:absolute; width:var(--width); height:24px;
      border-radius:50%; border:3px solid #f0ffffed;
      box-shadow:0 0 2px #397f9c,0 0 9px #b2e8e9bb;
      pointer-events:none; opacity:0;
      animation:egWaterRipple var(--duration) ease-out var(--delay) infinite;
      animation-play-state:paused;
    }
    .eg-ambient-fireflies .eg-water-glint {
      position:absolute; width:var(--width); height:9px;
      border-radius:50%;
      background:linear-gradient(90deg,transparent,#ffffff,transparent);
      pointer-events:none; opacity:0;
      animation:egWaterGlint var(--duration) ease-in-out var(--delay) infinite;
      animation-play-state:paused;
    }
    .eg-ambient-fireflies.eg-running .eg-water-ripple,
    .eg-ambient-fireflies.eg-running .eg-water-glint { animation-play-state:running; }
    @keyframes egWaterRipple {
      0% { transform:translate(-50%,-50%) scale(.35); opacity:0; }
      15% { opacity:1; }
      65% { opacity:.75; }
      100% { transform:translate(-50%,-50%) scale(1.65); opacity:0; }
    }
    @keyframes egWaterGlint {
      0%,100% { transform:translate(-50%,-50%) scaleX(.45); opacity:0; }
      35% { transform:translate(-35%,-50%) scaleX(1); opacity:1; }
      70% { transform:translate(-15%,-50%) scaleX(.7); opacity:.8; }
    }
    .eg-ambient-fireflies .eg-warm-light {
      position:absolute; width:var(--width); height:var(--height);
      border-radius:50%; pointer-events:none; opacity:0;
      background:radial-gradient(ellipse, #fff9d6 0%, #ffe19ae6 20%, #ffb449b0 38%, #e989343d 59%, transparent 76%);
      mix-blend-mode:screen;
      animation:egWarmLight var(--duration) ease-in-out var(--delay) infinite;
      animation-play-state:paused;
    }
    .eg-ambient-fireflies.eg-running .eg-warm-light { animation-play-state:running; }
    @keyframes egWarmLight {
      0%,100% { transform:translate(-50%,-50%) scale(.94); opacity:.66; }
      22% { transform:translate(-50%,-50%) scale(1.04); opacity:1; }
      41% { transform:translate(-50%,-50%) scale(.98); opacity:.75; }
      63% { transform:translate(-50%,-50%) scale(1.08); opacity:1; }
      81% { transform:translate(-50%,-50%) scale(1); opacity:.82; }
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
  // Provisional dock-side water anchors; review against actual artwork.
  const water = [
    [.82,.87,'ripple',78],[.88,.90,'ripple',94],[.94,.86,'ripple',82],
    [.79,.91,'glint',90],[.85,.94,'glint',108],[.91,.92,'glint',84],
    [.96,.91,'glint',88],[.93,.96,'glint',72],
    [.89,.83,'glint',82],[.96,.81,'ripple',76],[.76,.86,'glint',72]
  ];
  water.forEach(([x,y,kind,width],i) => {
    const effect = document.createElement('span');
    effect.className = 'eg-water-'+kind;
    effect.style.left = (x*100)+'%';
    effect.style.top = (y*100)+'%';
    effect.style.setProperty('--width',width+'px');
    effect.style.setProperty('--duration',(4.8+(i%4)*.7)+'s');
    effect.style.setProperty('--delay',(-i*1.13)+'s');
    layer.appendChild(effect);
  });
  // Approximate building light anchors, to be calibrated against the artwork.
  const lights = [
    [.42,.33,60,70],[.52,.34,60,70], // Cottage
    [.11,.34,54,65],[.18,.37,44,52], // Workshop
    [.80,.24,48,65], // Library
    [.85,.43,46,58],[.94,.44,50,60] // Marketplace
  ];
  lights.forEach(([x,y,width,height],i) => {
    const light = document.createElement('span');
    light.className = 'eg-warm-light';
    light.style.left = (x*100)+'%';
    light.style.top = (y*100)+'%';
    light.style.setProperty('--width',Math.round(width*1.25)+'px');
    light.style.setProperty('--height',Math.round(height*1.25)+'px');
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
