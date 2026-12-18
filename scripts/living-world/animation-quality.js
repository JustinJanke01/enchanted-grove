/* Local display preference for the two outdoor scenes. No game-save writes. */
(function () {
  'use strict';
  const select = document.getElementById('egMotionQuality');
  const drawer = document.getElementById('worldMapDrawer');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const key = 'egOutdoorMotionQualityV1';
  const choices = {
    high:'All outdoor effects at full detail.',
    balanced:'All effect types, with fewer particles and simpler lighting.',
    low:'Light glows, water glints and a few landmark animations.',
    off:'Still artwork in Hearthstead and on the world map.'
  };
  let quality = 'balanced';
  try {
    const saved = localStorage.getItem(key);
    if (Object.prototype.hasOwnProperty.call(choices,saved)) quality = saved;
  } catch (_) {}
  const style = document.createElement('style');
  style.textContent = `
    #egMotionQuality {display:block;width:100%;margin-top:8px;padding:9px 12px;
      border:1px solid #b9ad89;border-radius:9px;color:#354f38;background:#fffaf0;font:16px Georgia,serif}
    [data-eg-quality="off"],[data-eg-sleep],
    [data-eg-quality="balanced"] [data-eg-thin],
    [data-eg-quality="low"] [data-eg-extra] {display:none!important}
    [data-eg-culled] {visibility:hidden!important}
    [data-eg-culled],[data-eg-culled] *,[data-eg-moving] *,[data-eg-moving] *::before,[data-eg-moving] *::after {
      animation-play-state:paused!important;
    }
    [data-eg-quality="balanced"] .eg-current {
      animation-timing-function:steps(80,end)!important;
    }
    [data-eg-quality="balanced"] .eg-aurora [filter] {filter:none!important;opacity:.57}
    [data-eg-quality="balanced"] .eg-sunbeam {filter:blur(4px)}
    [data-eg-quality="balanced"] .eg-sun-dapple {filter:none}
    [data-eg-quality="balanced"] .eg-warm-light,
    [data-eg-quality="low"] .eg-warm-light {mix-blend-mode:normal}
    @media (prefers-reduced-motion:reduce) {
      .eg-map-fx,.eg-ambient-fireflies {display:none!important}
    }
  `;
  document.head.appendChild(style);
  const scenes=[];
  function prepare(layer,view,map) {
    if (!layer || !view) return;
    // Distribute savings across each particle family and the full artwork.
    const families=map ?
      ['.snow','.spark','.pollen','.fall','.smoke','.eg-cloud-bank','.eg-woods-leaf',
       '.eg-petal-drift','.eg-violet-wisp','.eg-moon-star','.eg-reflection','.eg-suncrest-butterfly'] :
      ['.eg-firefly','.eg-chimney-smoke','.eg-waterfall-streak','.eg-waterfall-foam',
       '.eg-petal-flight','.eg-forge-ember','.eg-sunbeam','.eg-sun-dapple'];
    for (const family of families) {
      layer.querySelectorAll(family).forEach((node,i)=>{
        if (i%5===1 || i%5===3) node.setAttribute('data-eg-thin','');
      });
    }
    // One bright stroke travels each river segment in Balanced mode.
    for (const path of layer.querySelectorAll('.eg-current > path:first-child,.eg-trail:first-child'))
      path.setAttribute('data-eg-thin','');
    const keep=map ? '.glow,.ring,.eg-mill-face' :
      '.eg-warm-light,.eg-water-ripple,.eg-water-glint,.eg-boat-wake';
    const nodes=Array.from(layer.children);
    for (const n of nodes) if (!n.matches(keep)) n.setAttribute('data-eg-extra','');
    // Never suspend a flying group outside the view that must fly back in.
    const candidates=nodes.filter(n=>!n.matches('.eg-flock,.eg-bird,.eg-canopy-light'));
    const scene={layer,view,map,candidates,timer:0,frame:0,active:false};
    scenes.push(scene);
    // Recheck only when the camera settles. Read all bounds before writing.
    function settle() {
      if (!scene.active) return;
      cancelAnimationFrame(scene.frame);
      scene.frame=requestAnimationFrame(()=>{
        if (!scene.active) return;
        const v=view.getBoundingClientRect(), r=layer.getBoundingClientRect();
        const sx=r.width/1648, sy=r.height/(map?928:1024);
        const updates=[];
        for (const n of candidates) {
          if ((quality==='low' && n.hasAttribute('data-eg-extra')) ||
              (quality==='balanced' && n.hasAttribute('data-eg-thin'))) continue;
          const b=n.getBoundingClientRect();
          // Allow moving particles to enter from just beyond a viewport edge.
          const margin=n.matches('.eg-petal-flight,.eg-butterfly,.eg-woods-leaf,.eg-cloud-bank')?240:
            n.matches('.eg-chimney-smoke,.snow,.smoke')?145:80;
          updates.push([n,b.right<v.left-margin*sx || b.left>v.right+margin*sx ||
            b.bottom<v.top-margin*sy || b.top>v.bottom+margin*sy]);
        }
        for(const [n,out] of updates) n.toggleAttribute('data-eg-culled',out);
        layer.removeAttribute('data-eg-moving');
      });
    }
    scene.settle=settle;
    const camera=layer.parentElement;
    let previous=camera.style.transform;
    new MutationObserver(()=>{
      const current=camera.style.transform;
      if (current===previous) return;
      previous=current;
      if (!scene.active) return;
      cancelAnimationFrame(scene.frame);
      if (!layer.hasAttribute('data-eg-moving')) layer.setAttribute('data-eg-moving','');
      clearTimeout(scene.timer);
      scene.timer=setTimeout(settle,150);
    }).observe(camera,{attributes:true,attributeFilter:['style']});
    if (typeof ResizeObserver!=='undefined') new ResizeObserver(settle).observe(view);
  }
  prepare(document.querySelector('#world .eg-ambient-fireflies'),document.getElementById('viewport'),false);
  prepare(document.querySelector('#kingdomArtWrap .eg-map-fx'),document.getElementById('kingdomArtWrap'),true);
  const interiors=['homeInteriorScreen','woodsScene','meadowScene','crystalbrookScene','suncrestScene','frostfallScene']
    .map(id=>document.getElementById(id)).filter(Boolean);
  function refresh() {
    const mapOpen=!!drawer?.classList.contains('open');
    for (const scene of scenes) {
      const {layer}=scene;
      scene.active=quality!=='off' && !motion.matches && !document.hidden && mapOpen===scene.map &&
        (scene.map || !interiors.some(el=>el.classList.contains('open')));
      clearTimeout(scene.timer);
      cancelAnimationFrame(scene.frame);
      layer.dataset.egQuality=quality;
      layer.toggleAttribute('data-eg-sleep',!scene.active);
      layer.removeAttribute('data-eg-moving');
      // Clear hidden bounds before measuring after a scene or quality switch.
      for(const n of scene.candidates) n.removeAttribute('data-eg-culled');
      if (scene.active) scene.settle();
    }
    if (select) select.value=quality;
    const note=document.getElementById('egMotionNote');
    if (note) note.textContent=motion.matches?'Your device’s Reduce Motion setting is active.':choices[quality];
  }
  select?.addEventListener('change',()=>{
    quality=select.value;
    refresh();
    try {localStorage.setItem(key,quality);}
    catch (_) {document.getElementById('egMotionNote').textContent+=' This choice is temporary because browser storage is unavailable.';}
  });
  for(const el of interiors) new MutationObserver(refresh).observe(el,{attributes:true,attributeFilter:['class']});
  if (drawer) new MutationObserver(refresh).observe(drawer,{attributes:true,attributeFilter:['class']});
  document.addEventListener('visibilitychange',refresh);
  window.addEventListener('pageshow',refresh);
  window.addEventListener('resize',refresh);
  if(motion.addEventListener) motion.addEventListener('change',refresh);
  else motion.addListener(refresh);
  refresh();
})();