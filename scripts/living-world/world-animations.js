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
  layer.style.cssText = 'position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:2';
  const style = document.createElement('style');
  style.textContent = `
    .eg-ambient-fireflies span {
      position:absolute; width:5px; height:5px; border-radius:50%;
      background:#fff7b4; box-shadow:0 0 5px 2px #f9e58a,0 0 12px 4px #e3c85b88;
      pointer-events:none; opacity:0;
      animation:egFireflyDrift var(--duration) ease-in-out var(--delay) infinite;
      animation-play-state:paused;
    }
    .eg-ambient-fireflies.eg-running span { animation-play-state:running; }
    @keyframes egFireflyDrift {
      0%,100% { transform:translate(0,0); opacity:0; }
      25% { transform:translate(12px,-18px); opacity:.85; }
      50% { transform:translate(-8px,-30px); opacity:.25; }
      75% { transform:translate(-20px,-10px); opacity:.7; }
    }
    @media(prefers-reduced-motion:reduce) { .eg-ambient-fireflies { display:none!important; } }
  `;
  document.head.appendChild(style);
  // Normalized artwork coordinates, initially placed in open garden/green areas.
  const anchors = [[.12,.59],[.19,.62],[.24,.68],[.09,.66],[.29,.74],
    [.38,.60],[.44,.66],[.55,.63],[.61,.69],[.65,.59],[.34,.79],[.47,.77]];
  const count = matchMedia('(max-width: 600px)').matches ? 7 : anchors.length;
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
