/* Ancient Ward Fireplace — contained firelight and five elemental wards. */
(function(){
  'use strict';
  const asset=/(?:^|\/)decorations\/recipes\/ancient-ward-fireplace\.png(?:[?#].*)?$/i;
  const className='eg-wardfire-fx';
  const style=document.createElement('style');
  style.id='eg-wardfire-style';
  style.textContent=`
    .eg-wardfire-fx{position:absolute;inset:0;pointer-events:none!important;transform-origin:center;container-type:size}
    .eg-wardfire-canvas{position:absolute;left:50%;top:50%;width:100cqmin;height:100cqmin;transform:translate(-50%,-50%)}
    .eg-wardfire-fx *{pointer-events:none!important}
    .eg-wardfire-rune,.eg-wardfire-crown,.eg-wardfire-light,.eg-wardfire-flame,.eg-wardfire-ember{position:absolute;left:var(--x);top:var(--y);opacity:0}
    .eg-wardfire-rune,.eg-wardfire-crown,.eg-wardfire-light{border-radius:50%;background:radial-gradient(ellipse,var(--color),transparent 69%);mix-blend-mode:screen}
    .eg-wardfire-rune{width:9%;height:9%;animation:egWardRune 6s ease-in-out infinite}
    .eg-wardfire-crown{width:17%;height:22%;animation:egWardCrown 4.8s ease-in-out infinite}
    .eg-wardfire-light{width:28%;height:25%;animation:egWardLight 1.3s ease-in-out infinite alternate}
    .eg-wardfire-flame{width:var(--w);height:var(--h);transform-origin:50% 95%;clip-path:polygon(49% 0,64% 20%,56% 39%,82% 65%,69% 89%,50% 100%,24% 89%,12% 70%,26% 47%,41% 24%);background:radial-gradient(ellipse at 50% 80%,#fff5ae 0%,#ffd66a 32%,#fa861e 58%,transparent 77%);mix-blend-mode:screen;animation:egWardFlame var(--time) ease-in-out infinite alternate}
    .eg-wardfire-ember{width:1%;aspect-ratio:1;border-radius:50%;background:#fff0b2;box-shadow:0 0 .8cqmin #ff9a31;animation:egWardEmber var(--time) ease-out infinite}
    @keyframes egWardRune{0%,100%{opacity:.06;transform:translate(-50%,-50%) scale(.8)}12%,25%{opacity:.9;transform:translate(-50%,-50%) scale(1.07)}42%{opacity:.06;transform:translate(-50%,-50%) scale(.8)}}
    @keyframes egWardCrown{0%,100%{opacity:.18;transform:translate(-50%,-50%) scale(.85)}50%{opacity:.7;transform:translate(-50%,-50%) scale(1.06)}}
    @keyframes egWardLight{0%{opacity:.23;transform:translate(-50%,-50%) scale(.92)}43%{opacity:.7;transform:translate(-50%,-50%) scale(1.06)}100%{opacity:.42;transform:translate(-50%,-50%) scale(.98)}}
    @keyframes egWardFlame{0%{opacity:.13;transform:translate(-50%,-50%) skewX(-8deg) scale(.77,1.05)}48%{opacity:.76;transform:translate(-50%,-50%) skewX(6deg) scale(1,.88)}100%{opacity:.28;transform:translate(-50%,-50%) skewX(-5deg) scale(.86,1.08)}}
    @keyframes egWardEmber{0%,100%{opacity:0;transform:translate(-50%,-50%)}17%{opacity:1}70%{opacity:.7}95%{opacity:0;transform:translate(var(--drift),-15cqmin)}}
    @media(prefers-reduced-motion:reduce){
      .eg-wardfire-fx *{animation:none!important}
      .eg-wardfire-rune,.eg-wardfire-crown,.eg-wardfire-light{opacity:.25;transform:translate(-50%,-50%)}
      .eg-wardfire-flame,.eg-wardfire-ember{display:none}
    }
  `;
  document.head.appendChild(style);
  // Anchors refer to the normalized 512-unit grid of the padded 768px artwork.
  const runes=[[162,213,"#a5ff75"],[197,199,"#e1a0ff"],[235,197,"#8ef8ff"],[274,206,"#dbe9ff"],[307,224,"#ffd96c"]];
  const tongues=[[242,305,11,23,1.3],[222,320,8,15,0.87],[261,319,9,17,1.05]];
  const embers=[[207,334],[221,343],[232,326],[247,336],[261,331],[276,342],[282,330]];
  const layers=['spatialObjects','roomSpatialObjects'].map(id=>document.getElementById(id)).filter(Boolean);
  function add(canvas,kind,x,y,vars={},delay=0){
    const e=document.createElement('span');e.className='eg-wardfire-'+kind;
    e.style.setProperty('--x',x/512*100+'%');e.style.setProperty('--y',y/512*100+'%');
    for(const [k,v] of Object.entries(vars))e.style.setProperty('--'+k,v);
    e.style.animationDelay=delay+'s';canvas.appendChild(e);
  }
  function make(){
    const fx=document.createElement('span');fx.className=className;fx.setAttribute('aria-hidden','true');
    const canvas=document.createElement('span');canvas.className='eg-wardfire-canvas';fx.appendChild(canvas);
    runes.forEach(([x,y,color],i)=>add(canvas,'rune',x,y,{color},-6+i*1.2));
    add(canvas,'crown',248,92,{color:'#d5c3ff'});
    add(canvas,'light',246,327,{color:'#ffb346'});
    tongues.forEach(([x,y,w,h,time],i)=>add(canvas,'flame',x,y,{w:w+'%',h:h+'%',time:time+'s'},-i*.38));
    embers.forEach(([x,y],i)=>add(canvas,'ember',x,y,{time:(2.8+i*.25)+'s',drift:(i%2?1:-1)*(1.5+i*.35)+'cqmin'},-i*.51));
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
