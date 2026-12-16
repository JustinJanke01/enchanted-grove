/* Evergold Conservatory — position-locked gemstone wonder effects. */
(function () {
  'use strict';
  const asset = /(?:^|\/)decorations\/recipes\/evergold-conservatory\.png(?:[?#].*)?$/i;
  const effectClass = 'eg-evergold-fx';
  const style = document.createElement('style');
  style.id = 'eg-evergold-conservatory-style';
  style.textContent = `
    .eg-evergold-fx{position:absolute;inset:0;pointer-events:none!important;transform-origin:center;container-type:size}
    .eg-evergold-canvas{position:absolute;left:50%;top:50%;width:100cqmin;height:100cqmin;transform:translate(-50%,-50%);pointer-events:none}
    .eg-evergold-fx *{pointer-events:none!important}
    .eg-evergold-glow,.eg-evergold-glint,.eg-evergold-pollen{position:absolute;left:var(--x);top:var(--y);opacity:0}
    .eg-evergold-glow{width:var(--size);height:var(--size);border-radius:50%;background:radial-gradient(circle,var(--color),transparent 70%);mix-blend-mode:screen;animation:egEvergoldGlow var(--time) ease-in-out infinite}
    .eg-evergold-glint{width:3%;aspect-ratio:1;clip-path:polygon(50% 0,60% 40%,100% 50%,60% 60%,50% 100%,40% 60%,0 50%,40% 40%);background:#fff6d6;animation:egEvergoldGlint var(--time) ease-in-out infinite}
    .eg-evergold-pollen{width:1.25%;aspect-ratio:1;border-radius:50%;background:#ffe4a0;box-shadow:0 0 0.85cqmin #ffbd49;animation:egEvergoldPollen var(--time) ease-in-out infinite}
    @keyframes egEvergoldGlow{0%,100%{opacity:.18;transform:translate(-50%,-50%) scale(.75)}45%{opacity:.85;transform:translate(-50%,-50%) scale(1.05)}}
    @keyframes egEvergoldGlint{0%,55%,100%{opacity:0;transform:translate(-50%,-50%) scale(.25)}69%{opacity:1;transform:translate(-50%,-50%) scale(1)}83%{opacity:0;transform:translate(-50%,-50%) scale(.5)}}
    @keyframes egEvergoldPollen{0%,100%{opacity:0;transform:translate(-50%,-50%)}22%{opacity:.88}70%{opacity:.65;transform:translate(var(--drift),-900%)}95%{opacity:0;transform:translate(var(--drift),-1250%)}}
    @media(prefers-reduced-motion:reduce){
      .eg-evergold-fx *{animation:none!important}
      .eg-evergold-glow{opacity:.25;transform:translate(-50%,-50%)}
      .eg-evergold-glint,.eg-evergold-pollen{display:none}
    }
  `;
  document.head.appendChild(style);

  // Coordinates measured from the square, transparent 512 × 512 recipe art.
  const crystals = [
    [288, 87, '#d8a2ff', 12, 4.9],
    [139, 110, '#ffbfaa', 8, 5.8],
    [399, 138, '#b4d9ff', 8, 5.3]
  ];
  const lanterns = [
    [249, 290, '#ffd06f', 15, 3.4],
    [409, 290, '#ffca62', 15, 4.1]
  ];
  const pollen = [[168,282],[202,352],[286,341],[323,378],[375,317],[421,345],[107,345],[354,258]];
  const layers = ['spatialObjects', 'roomSpatialObjects'].map(id => document.getElementById(id)).filter(Boolean);
  function detail(canvas, kind, x, y, time, delay, vars = {}) {
    const el = document.createElement('span');
    el.className = 'eg-evergold-' + kind;
    el.style.setProperty('--x', (x / 512 * 100) + '%');
    el.style.setProperty('--y', (y / 512 * 100) + '%');
    el.style.setProperty('--time', time + 's');
    el.style.animationDelay = delay + 's';
    for (const [name, value] of Object.entries(vars)) el.style.setProperty('--' + name, value);
    canvas.appendChild(el);
  }
  function makeEffect() {
    const fx = document.createElement('span');
    fx.className = effectClass;
    fx.setAttribute('aria-hidden', 'true');
    const canvas = document.createElement('span');
    canvas.className = 'eg-evergold-canvas';
    fx.appendChild(canvas);
    [...crystals, ...lanterns].forEach(([x,y,color,size,time],i) =>
      detail(canvas,'glow',x,y,time,-i*1.07,{color,size:size+'%'}));
    crystals.forEach(([x,y],i) => detail(canvas,'glint',x,y-14,6.5+i*.7,-i*2.1));
    pollen.forEach(([x,y],i) => detail(canvas,'pollen',x,y,5.7+i*.38,-i*1.1,{drift:(i%2?1:-1)*(140+i*22)+'%'}));
    return fx;
  }
  function sync() {
    for (const layer of layers) {
      for (const node of layer.querySelectorAll('.spatial-object')) {
        const img = node.querySelector('img');
        let fx = node.querySelector('.' + effectClass);
        if (!img || !asset.test(img.getAttribute('src') || '')) {
          if (fx) fx.remove();
          continue;
        }
        if (!fx) { fx = makeEffect(); node.appendChild(fx); }
        // Same centered transform and contain-sized square as the source PNG.
        // Never alter item scale, rotation, position, hitbox, or saved state.
        const transform = img.style.transform || 'none';
        if (fx.style.transform !== transform) fx.style.transform = transform;
      }
    }
  }
  let queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; sync(); });
  }
  for (const layer of layers) {
    new MutationObserver(schedule).observe(layer, {
      childList:true,subtree:true,attributes:true,attributeFilter:['style','src']
    });
  }
  schedule();
})();
