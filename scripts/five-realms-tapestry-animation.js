/* Five Realms Tapestry — animated embroidery, river shimmer and enchanted tassels. */
(function(){
  'use strict';
  const asset=/(?:^|\/)decorations\/recipes\/five-realms-tapestry\.png(?:[?#].*)?$/i;
  const className='eg-realms-tapestry-fx';
  const style=document.createElement('style');style.id='eg-realms-tapestry-style';
  style.textContent=`
    .eg-realms-tapestry-fx{position:absolute;inset:0;pointer-events:none!important;transform-origin:center;container-type:size}
    .eg-realms-tapestry-canvas{position:absolute;left:50%;top:50%;width:100cqmin;height:100cqmin;transform:translate(-50%,-50%)}
    .eg-realms-tapestry-fx *{pointer-events:none!important}
    .eg-realms-bead,.eg-realms-star,.eg-realms-water,.eg-realms-tree{position:absolute;left:var(--x);top:var(--y);opacity:0}
    .eg-realms-bead,.eg-realms-tree{border-radius:50%;background:radial-gradient(ellipse,var(--color),transparent 69%);mix-blend-mode:screen}
    .eg-realms-bead{width:8%;height:8%;animation:egRealmsBead 6s ease-in-out infinite}
    .eg-realms-tree{width:6%;height:6%;animation:egRealmsTree 6.8s ease-in-out infinite}
    .eg-realms-star{width:2%;aspect-ratio:1;clip-path:polygon(50% 0,60% 40%,100% 50%,60% 60%,50% 100%,40% 60%,0 50%,40% 40%);background:var(--color);animation:egRealmsStar var(--time) ease-in-out infinite}
    .eg-realms-water{width:var(--w);height:var(--h);border-radius:50%;background:linear-gradient(90deg,transparent,#d5faff,transparent);mix-blend-mode:screen;animation:egRealmsWater var(--time) ease-in-out infinite}
    @keyframes egRealmsBead{0%,100%{opacity:.1;transform:translate(-50%,-50%) scale(.75)}14%,26%{opacity:.84;transform:translate(-50%,-50%) scale(1.08)}45%{opacity:.1;transform:translate(-50%,-50%) scale(.75)}}
    @keyframes egRealmsTree{0%,100%{opacity:0;transform:translate(-50%,-50%) scale(.7)}12%{opacity:.85;transform:translate(-50%,-50%) scale(1.18)}32%{opacity:0;transform:translate(-50%,-50%) scale(.75)}}
    @keyframes egRealmsStar{0%,58%,100%{opacity:0;transform:translate(-50%,-50%) scale(.2)}72%{opacity:.93;transform:translate(-50%,-50%) scale(1)}83%{opacity:0;transform:translate(-50%,-50%) scale(.5)}}
    @keyframes egRealmsWater{0%,100%{opacity:0;transform:translate(-50%,-70%) rotate(var(--angle)) scale(.7)}30%{opacity:.88;transform:translate(-50%,-50%) rotate(var(--angle)) scale(1)}75%{opacity:.36;transform:translate(-45%,20%) rotate(var(--angle)) scale(.85)}}
    @media(prefers-reduced-motion:reduce){
      .eg-realms-tapestry-fx *{animation:none!important}
      .eg-realms-bead{opacity:.25;transform:translate(-50%,-50%)}
      .eg-realms-tree,.eg-realms-water,.eg-realms-star{display:none}
    }
  `;document.head.appendChild(style);
  // Anchors use the normalized 512-unit grid of the new padded square art.
  const beads=[[98,365,"#b4fc85"],[178,380,"#f3b0ef"],[259,393,"#b6eaff"],[336,371,"#d3b4ff"],[414,347,"#ffe38e"]];
  const stars=[[120,177,"#d7ffac"],[140,245,"#ffe3a3"],[214,175,"#fbd8ff"],[195,218,"#ffcdf4"],[249,248,"#9febff"],[347,178,"#dceaff"],[343,250,"#def4ff"],[411,156,"#ffd997"],[402,266,"#fff4b6"]];
  const river=[[275,215,5,1.5,72],[265,227,4,1.2,72],[274,240,6,1.4,-8],[261,264,7,1.5,-12],[251,284,7,1.4,-10],[243,300,7,1.4,0]];
  const tree=[[251,318],[271,300],[302,290],[312,250],[309,216],[286,183],[271,161],[274,141],[275,114],[275,87],[275,58]];
  const layers=['spatialObjects','roomSpatialObjects'].map(id=>document.getElementById(id)).filter(Boolean);
  function add(canvas,kind,x,y,vars={},delay=0){
    const e=document.createElement('span');e.className='eg-realms-'+kind;
    e.style.setProperty('--x',x/512*100+'%');e.style.setProperty('--y',y/512*100+'%');
    for(const [k,v] of Object.entries(vars))e.style.setProperty('--'+k,v);
    e.style.animationDelay=delay+'s';canvas.appendChild(e);
  }
  function make(){
    const fx=document.createElement('span');fx.className=className;fx.setAttribute('aria-hidden','true');
    const canvas=document.createElement('span');canvas.className='eg-realms-tapestry-canvas';fx.appendChild(canvas);
    beads.forEach(([x,y,color],i)=>add(canvas,'bead',x,y,{color},-6+i*.8));
    stars.forEach(([x,y,color],i)=>add(canvas,'star',x,y,{color,time:(5.2+i*.37)+'s'},-i*.75));
    river.forEach(([x,y,w,h,angle],i)=>add(canvas,'water',x,y,{w:w+'%',h:h+'%',angle:angle+'deg',time:(2.1+i*.13)+'s'},-i*.36));
    tree.forEach(([x,y],i)=>add(canvas,'tree',x,y,{color:i===tree.length-1?'#e7caff':'#ffe5a1'},-6.8+i*.36));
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
