/* Prismheart Grand Piano — silent, position-locked musical enchantment. */
(function () {
  'use strict';
  const asset = /(?:^|\/)decorations\/recipes\/prismheart-grand-piano\.png(?:[?#].*)?$/i;
  const effectClass = 'eg-prismheart-fx';
  const style = document.createElement('style');
  style.id = 'eg-prismheart-piano-style';
  style.textContent = `
    .eg-prismheart-fx{position:absolute;inset:0;pointer-events:none!important;transform-origin:center;container-type:size}
    .eg-prismheart-canvas{position:absolute;left:50%;top:50%;width:100cqmin;height:100cqmin;transform:translate(-50%,-50%)}
    .eg-prismheart-fx *{pointer-events:none!important}
    .eg-prismheart-glow,.eg-prismheart-key,.eg-prismheart-note{position:absolute;left:var(--x);top:var(--y);opacity:0}
    .eg-prismheart-glow{width:var(--size);height:var(--size);border-radius:50%;background:radial-gradient(ellipse,var(--color),transparent 70%);mix-blend-mode:screen;animation:egPrismheartPulse var(--time) ease-in-out infinite}
    .eg-prismheart-key{width:2.3%;height:.8%;border-radius:30%;background:#fff3b5;box-shadow:0 0 .9cqmin #ffdb76;transform:translate(-50%,-50%) rotate(13deg);animation:egPrismheartKey 4.8s linear infinite}
    .eg-prismheart-note{font:700 var(--size) Georgia,serif;line-height:1;color:var(--color);text-shadow:0 0 1cqmin var(--color);animation:egPrismheartNote var(--time) ease-in-out infinite}
    @keyframes egPrismheartPulse{0%,100%{opacity:.16;transform:translate(-50%,-50%) scale(.7)}42%{opacity:.85;transform:translate(-50%,-50%) scale(1)}}
    @keyframes egPrismheartKey{0%,100%{opacity:0}5%{opacity:1}15%,99%{opacity:0}}
    @keyframes egPrismheartNote{0%,100%{opacity:0;transform:translate(-50%,-50%) scale(.7)}18%{opacity:.92}65%{opacity:.78}90%{opacity:0;transform:translate(calc(-50% + var(--drift)),-17cqmin) rotate(var(--tilt)) scale(1.1)}}
    @media(prefers-reduced-motion:reduce){
      .eg-prismheart-fx *{animation:none!important}
      .eg-prismheart-glow{opacity:.25;transform:translate(-50%,-50%)}
      .eg-prismheart-key,.eg-prismheart-note{display:none}
    }
  `;
  document.head.appendChild(style);
  // All anchor coordinates refer to the original square 512px PNG.
  const glows = [
    [301,170,'#ffc1ff',14,4.8],[338,173,'#9ae5ff',13,4.8],
    [318,202,'#fff2b2',10,4.8],[172,221,'#efacff',9,5.4],
    [317,391,'#bcd8ff',10,5.6],[149,425,'#ffabef',7,5.4]
  ];
  const keys = [[112,287],[135,291],[157,295],[181,300],[205,305],[229,310],[253,315]];
  const notes = [
    [115,272,'♪','#fbe4a4','5cqmin',5.2,'-3cqmin','-12deg'],
    [157,279,'♫','#eec5ff','5.4cqmin',5.2,'-1cqmin','8deg'],
    [204,289,'♪','#a9eaff','4.6cqmin',5.2,'2cqmin','-9deg'],
    [246,297,'♩','#fff0bb','5cqmin',5.2,'4cqmin','12deg']
  ];
  const layers = ['spatialObjects','roomSpatialObjects'].map(id=>document.getElementById(id)).filter(Boolean);
  function detail(canvas,kind,x,y,time,delay,vars={},glyph=''){
    const el=document.createElement('span');
    el.className='eg-prismheart-'+kind;
    el.style.setProperty('--x',(x/512*100)+'%');
    el.style.setProperty('--y',(y/512*100)+'%');
    el.style.setProperty('--time',time+'s');
    el.style.animationDelay=delay+'s';
    for(const [key,value] of Object.entries(vars))el.style.setProperty('--'+key,value);
    if(glyph)el.textContent=glyph;
    canvas.appendChild(el);
  }
  function makeEffect(){
    const fx=document.createElement('span');
    fx.className=effectClass;
    fx.setAttribute('aria-hidden','true');
    const canvas=document.createElement('span');
    canvas.className='eg-prismheart-canvas';
    fx.appendChild(canvas);
    glows.forEach(([x,y,color,size,time],i)=>detail(canvas,'glow',x,y,time,i<3?-.3*i:-i*.8,{color,size:size+'%'}));
    keys.forEach(([x,y],i)=>detail(canvas,'key',x,y,4.8,-4.8+i*.23));
    notes.forEach(([x,y,glyph,color,size,time,drift,tilt],i)=>detail(canvas,'note',x,y,time,-i*1.3,{color,size,drift,tilt},glyph));
    return fx;
  }
  function sync(){
    for(const layer of layers){
      for(const node of layer.querySelectorAll('.spatial-object')){
        const img=node.querySelector('img');
        let fx=node.querySelector('.'+effectClass);
        if(!img||!asset.test(img.getAttribute('src')||'')){
          if(fx)fx.remove();
          continue;
        }
        if(!fx){fx=makeEffect();node.appendChild(fx);}
        // Match the art transform without changing furniture state or sizing.
        const transform=img.style.transform||'none';
        if(fx.style.transform!==transform)fx.style.transform=transform;
      }
    }
  }
  let queued=false;
  function schedule(){
    if(queued)return;
    queued=true;
    requestAnimationFrame(()=>{queued=false;sync();});
  }
  for(const layer of layers)new MutationObserver(schedule).observe(layer,{
    childList:true,subtree:true,attributes:true,attributeFilter:['style','src']
  });
  schedule();
})();
