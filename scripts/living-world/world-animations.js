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
  layer.dataset.version = '2';
  layer.style.cssText = 'position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:2';
  const style = document.createElement('style');
  style.textContent = `
    .eg-ambient-fireflies span {
      position:absolute; width:11px; height:11px; border-radius:50%;
      background:#fffbe0; box-shadow:0 0 0 1px #836b38,0 0 8px 4px #ffe894,0 0 22px 8px #e6b84499;
      pointer-events:none; opacity:0;
      animation:egFireflyDrift var(--duration) ease-in-out var(--delay) infinite;
      animation-play-state:paused;
    }
    .eg-ambient-fireflies.eg-running span { animation-play-state:running; }
    @keyframes egFireflyDrift {
      0%,100% { transform:translate(0,0); opacity:0; }
      25% { transform:translate(25px,-34px); opacity:1; }
      50% { transform:translate(-12px,-55px); opacity:.55; }
      75% { transform:translate(-38px,-18px); opacity:.95; }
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
    dot.style.left = (x*100)+'%';
    dot.style.top = (y*100)+'%';
    dot.style.setProperty('--duration',(5.5+(i%5)*.8)+'s');
    dot.style.setProperty('--delay',(-i*1.37)+'s');
    layer.appendChild(dot);
  });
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
