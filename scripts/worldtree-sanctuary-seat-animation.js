/* Worldtree Sanctuary Seat — living lantern light, elemental gems and fireflies. */
(function(){
  'use strict';
  const asset=/(?:^|\/)decorations\/recipes\/worldtree-sanctuary-seat\.png(?:[?#].*)?$/i;
  const className='eg-sanctuary-seat-fx';
  const style=document.createElement('style');style.id='eg-sanctuary-seat-style';
  style.textContent=`
    .eg-sanctuary-seat-fx{position:absolute;inset:0;pointer-events:none!important;transform-origin:center;container-type:size}
    .eg-sanctuary-seat-canvas{position:absolute;left:50%;top:50%;width:100cqmin;height:100cqmin;transform:translate(-50%,-50%)}
    .eg-sanctuary-seat-fx *{pointer-events:none!important}
    .eg-sanctuary-gem,.eg-sanctuary-lantern,.eg-sanctuary-star,.eg-sanctuary-glint,.eg-sanctuary-firefly{position:absolute;left:var(--x);top:var(--y);opacity:0}
    .eg-sanctuary-gem,.eg-sanctuary-lantern,.eg-sanctuary-star{border-radius:50%;background:radial-gradient(ellipse,var(--color),transparent 69%);mix-blend-mode:screen}
    .eg-sanctuary-gem{width:11%;height:11%;animation:egSanctuaryGem 7s ease-in-out infinite}
    .eg-sanctuary-lantern{width:13%;height:13%;animation:egSanctuaryLantern var(--time) ease-in-out infinite alternate}
    .eg-sanctuary-star{width:16%;height:16%;animation:egSanctuaryStar 5.6s ease-in-out infinite}
    .eg-sanctuary-glint{width:4.5%;aspect-ratio:1;background:#fff1cf;clip-path:polygon(50% 0,60% 40%,100% 50%,60% 60%,50% 100%,40% 60%,0 50%,40% 40%);animation:egSanctuaryGlint 5.6s ease-in-out infinite}
    .eg-sanctuary-firefly{width:1.3%;aspect-ratio:1;border-radius:50%;background:#fff2a3;box-shadow:0 0 1cqmin #ffd771;animation:egSanctuaryFly var(--time) ease-in-out infinite}
    @keyframes egSanctuaryGem{0%,100%{opacity:.10;transform:translate(-50%,-50%) scale(.75)}15%,28%{opacity:.9;transform:translate(-50%,-50%) scale(1.1)}48%{opacity:.10;transform:translate(-50%,-50%) scale(.75)}}
    @keyframes egSanctuaryLantern{0%{opacity:.24;transform:translate(-50%,-50%) scale(.8)}40%{opacity:.68;transform:translate(-50%,-50%) scale(1.05)}100%{opacity:.42;transform:translate(-50%,-50%) scale(.95)}}
    @keyframes egSanctuaryStar{0%,100%{opacity:.14;transform:translate(-50%,-50%) scale(.7)}45%{opacity:.72;transform:translate(-50%,-50%) scale(1.13)}}
    @keyframes egSanctuaryGlint{0%,46%,100%{opacity:0;transform:translate(-50%,-50%) rotate(0deg) scale(.25)}60%{opacity:.9;transform:translate(-50%,-50%) rotate(30deg) scale(1)}79%{opacity:0;transform:translate(-50%,-50%) rotate(65deg) scale(.4)}}
    @keyframes egSanctuaryFly{0%,100%{opacity:0;transform:translate(-50%,-50%)}20%{opacity:.85}45%{opacity:.22;transform:translate(var(--drift),-4cqmin)}68%{opacity:.95;transform:translate(calc(var(--drift) * -.45),-7cqmin)}90%{opacity:0;transform:translate(var(--drift),-10cqmin)}}
    @media(prefers-reduced-motion:reduce){
      .eg-sanctuary-seat-fx *{animation:none!important}
      .eg-sanctuary-gem,.eg-sanctuary-lantern,.eg-sanctuary-star{opacity:.25;transform:translate(-50%,-50%)}
      .eg-sanctuary-glint,.eg-sanctuary-firefly{display:none}
    }
  `;document.head.appendChild(style);
  // Coordinates use the normalized 512-unit square of the new padded sprite.
  const gems=[[110,231,"#9fffae"],[141,111,"#e0a4ff"],[395,277,"#77edff"],[397,145,"#cce8ff"],[336,392,"#ffd76b"]],lanterns=[[197,187],[345,221]],flies=[[161,211],[228,198],[271,148],[295,199],[320,243],[120,304],[389,321],[169,242]],star=[252,82];
  const layers=['spatialObjects','roomSpatialObjects'].map(id=>document.getElementById(id)).filter(Boolean);
  function add(canvas,kind,x,y,vars={},delay=0){
    const e=document.createElement('span');e.className='eg-sanctuary-'+kind;
    e.style.setProperty('--x',x/512*100+'%');e.style.setProperty('--y',y/512*100+'%');
    for(const [k,v] of Object.entries(vars))e.style.setProperty('--'+k,v);
    e.style.animationDelay=delay+'s';canvas.appendChild(e);
  }
  function make(){
    const fx=document.createElement('span');fx.className=className;fx.setAttribute('aria-hidden','true');
    const canvas=document.createElement('span');canvas.className='eg-sanctuary-seat-canvas';fx.appendChild(canvas);
    gems.forEach(([x,y,color],i)=>add(canvas,'gem',x,y,{color},-7+i*1.1));
    lanterns.forEach(([x,y],i)=>add(canvas,'lantern',x,y,{color:'#ffd577',time:(2.3+i*.4)+'s'},-i*1.1));
    add(canvas,'star',...star,{color:'#dfc9ff'});
    add(canvas,'glint',...star,{},-1.4);
    flies.forEach(([x,y],i)=>add(canvas,'firefly',x,y,{time:(5.1+i*.53)+'s',drift:(i%2?1:-1)*(2+i*.45)+'cqmin'},-i*.89));
    return fx;
  }
  function sync(){
    for(const layer of layers)for(const node of layer.querySelectorAll('.spatial-object')){
      const img=node.querySelector('img');let fx=node.querySelector('.'+className);
      if(!img||!asset.test(img.getAttribute('src')||'')){if(fx)fx.remove();continue;}
      if(!fx){fx=make();node.appendChild(fx);}
      const transform=img.style.transform||'none';if(fx.style.transform!==transform)fx.style.transform=transform;
    }
  }
  let queued=false;
  function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;sync();});}
  for(const layer of layers)new MutationObserver(schedule).observe(layer,{childList:true,subtree:true,attributes:true,attributeFilter:['style','src']});
  schedule();
})();
