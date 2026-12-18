/* Ambient motion on the six-region painting. Shares the camera with the art. */
(function () {
  'use strict';
  const drawer = document.getElementById('worldMapDrawer');
  const pins = document.getElementById('kingdomPins');
  const stage = drawer?.querySelector('.kingdom-map-inner');
  if (!stage || pins?.parentElement !== stage || stage.querySelector('.eg-map-fx')) return;
  const layer = document.createElement('div');
  layer.className = 'eg-map-fx';
  layer.setAttribute('aria-hidden','true');
  const style = document.createElement('style');
  style.textContent = `
    .eg-map-fx,.eg-map-fx * {position:absolute;pointer-events:none!important;}
    .eg-map-fx {inset:0;overflow:hidden;contain:layout paint;}
    .eg-map-fx span {opacity:0;animation:var(--motion) var(--period) ease-in-out var(--phase) infinite paused;}
    .eg-map-fx .glow {border-radius:50%;background:radial-gradient(ellipse,var(--tone),transparent 72%);}
    .eg-map-fx .snow,.eg-map-fx .spark {border-radius:50%;background:var(--tone);box-shadow:0 0 5px var(--tone);}
    .eg-map-fx .snow,.eg-map-fx .fall {animation-timing-function:linear;}
    .eg-map-fx .fall {border-radius:50%;background:linear-gradient(transparent,#e5ffffab,white,transparent);}
    .eg-map-fx .ring {box-sizing:border-box;border:1.6px solid #efffff;border-radius:50%;box-shadow:0 0 3px #54bcea;}
    .eg-map-fx .smoke {border-radius:50%;background:radial-gradient(ellipse,#fffbf3d9,transparent 72%);}
    .eg-map-fx .eg-mill-face {
      border-radius:50%; overflow:hidden;
      /* Leave the original painted axle visible through the center. */
      -webkit-mask-image:radial-gradient(ellipse,transparent 20%,#000 28%);
      mask-image:radial-gradient(ellipse,transparent 20%,#000 28%);
    }
    .eg-map-fx .eg-mill-rotor {
      transform-origin:32px 32px;
      transform-box:view-box;
      animation:egMillTurn 22s linear infinite paused;
    }
    @keyframes egMillTurn {from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
    .eg-moon-gate {opacity:0}
    .eg-moon-current {animation:egMoonFlow 9s linear infinite paused}
    .eg-moon-curl {animation-duration:5.7s;opacity:.78}
    .eg-moon-star {transform-box:fill-box;transform-origin:center;animation:egMoonTwinkle 3s ease-in-out infinite paused}
    @keyframes egMoonFlow {from{stroke-dashoffset:0}to{stroke-dashoffset:-100}}
    @keyframes egMoonTwinkle {
      0%,100% {opacity:.12;transform:scale(.3)}
      37% {opacity:1;transform:scale(1.16)}
      62% {opacity:.34;transform:scale(.55)}
    }
    .eg-map-fx .eg-banner {
      overflow:hidden;opacity:0;
      -webkit-mask-image:linear-gradient(90deg,transparent,#000 13% 87%,transparent);
      mask-image:linear-gradient(90deg,transparent,#000 13% 87%,transparent);
    }
    .eg-banner .eg-cloth {
      background-repeat:no-repeat;transform-origin:50% 0;
      animation:egBannerBreeze var(--period) ease-in-out var(--phase) infinite paused;
    }
    @keyframes egBannerBreeze {
      0%,100% {transform:skewX(-1deg)}
      24% {transform:skewX(3deg) scaleY(.987)}
      44% {transform:skewX(1.1deg)}
      63% {transform:skewX(2deg) scaleY(.99)}
      84% {transform:skewX(-2.4deg)}
    }
    .eg-map-fx .eg-cloud-bank {
      opacity:0; background-repeat:no-repeat;
      mask-size:100% 100%; -webkit-mask-size:100% 100%;
      animation:egCloudDrift var(--period) ease-in-out var(--phase) infinite paused;
    }
    @keyframes egCloudDrift {
      0%,100% {transform:translate(-16%,6%);opacity:0}
      18% {opacity:var(--mist)}
      48% {transform:translate(1%,-4%)}
      74% {opacity:var(--mist)}
      94% {opacity:0}
      99% {transform:translate(20%,4%);opacity:0}
    }
    .eg-map-fx .eg-flock {
      inset:0;opacity:0;
      animation:var(--route) var(--flight) linear var(--start) infinite paused;
    }
    .eg-flock .eg-swallow {overflow:visible;animation:egMapGlide var(--glide) ease-in-out var(--lag) infinite paused;}
    .eg-flock .eg-flight-wings {
      transform-box:view-box;transform-origin:12px 8px;
      animation:egMapWingbeat var(--beat) ease-in-out var(--lag) infinite paused;
    }
    @keyframes egMapWingbeat {
      0%,100% {transform:scaleY(1)}
      9%,27%,45% {transform:scaleY(-.56)}
      18%,36% {transform:scaleY(.94)}
      55%,86% {transform:scaleY(.32)}
    }
    @keyframes egMapGlide {
      0%,100% {transform:translateY(0) rotate(-4deg)}
      50% {transform:translateY(-31%) rotate(5deg)}
    }
    @keyframes egMapHighFlight {
      0% {transform:translate(12%,25%);opacity:0}
      4% {opacity:.84}
      13% {transform:translate(32%,13%)}
      25% {transform:translate(52%,8%)}
      35% {transform:translate(69%,12%);opacity:.84}
      42%,100% {transform:translate(80%,21%);opacity:0}
    }
    @keyframes egMapLowFlight {
      0% {transform:translate(88%,57%);opacity:0}
      5% {opacity:.86}
      14% {transform:translate(68%,65%)}
      26% {transform:translate(49%,71%)}
      36% {transform:translate(33%,66%);opacity:.86}
      44%,100% {transform:translate(21%,57%);opacity:0}
    }
    .eg-map-fx .pollen {
      border-radius:50%;background:var(--tone);box-shadow:0 0 4px #ffcc55;
    }
    @keyframes egMapPollen {
      0% {opacity:0;transform:translate(0,0)}
      22% {opacity:.95}
      44% {transform:translate(490%,-430%);opacity:.75}
      72% {transform:translate(630%,-840%);opacity:.87}
      100% {transform:translate(1040%,-1130%);opacity:0}
    }
    .eg-map-fx .eg-suncrest-butterfly {
      overflow:visible;opacity:0;
      animation:egGardenLoop var(--loop) ease-in-out var(--lag) infinite paused;
    }
    .eg-suncrest-butterfly .eg-garden-wings {
      transform-box:view-box;transform-origin:12px 10px;
      animation:egGardenFlutter var(--beat) ease-in-out var(--lag) infinite alternate paused;
    }
    @keyframes egGardenLoop {
      0%,100% {opacity:1;transform:translate(0,0) rotate(-16deg)}
      19% {transform:translate(125%,-180%) rotate(28deg)}
      38% {transform:translate(260%,-90%) rotate(55deg)}
      53% {transform:translate(244%,-62%) rotate(12deg)}
      73% {transform:translate(92%,-112%) rotate(-42deg)}
      91% {transform:translate(-44%,-38%) rotate(-24deg)}
    }
    @keyframes egGardenFlutter {
      from {transform:scaleX(.28)}
      to {transform:scaleX(1)}
    }
    .eg-map-fx .eg-woods-swing {
      opacity:0;transform-origin:50% 0;
      animation:egWoodsSwing var(--swing) ease-in-out var(--offset) infinite paused;
    }
    .eg-woods-swing .eg-lamp-paint {
      inset:0;background-repeat:no-repeat;
      mask-image:linear-gradient(90deg,transparent,#000 18% 82%,transparent);
      -webkit-mask-image:linear-gradient(90deg,transparent,#000 18% 82%,transparent);
    }
    @keyframes egWoodsSwing {
      0%,100% {transform:rotate(-2.6deg)}
      25% {transform:rotate(3.2deg)}
      52% {transform:rotate(-1.9deg)}
      76% {transform:rotate(2.1deg)}
    }
    .eg-map-fx .eg-woods-leaf {
      opacity:0;animation:egWoodsFall var(--time) linear var(--offset) infinite paused;
    }
    .eg-woods-leaf .eg-leaf-blade {
      transform-box:fill-box;transform-origin:center;
      animation:egWoodsTumble var(--roll) ease-in-out var(--offset) infinite paused;
    }
    @keyframes egWoodsFall {
      0% {opacity:0;transform:translate(0,0)}
      12% {opacity:.96}
      27% {transform:translate(210%,320%)}
      48% {transform:translate(70%,560%)}
      70% {transform:translate(350%,850%);opacity:.9}
      100% {transform:translate(230%,1210%);opacity:0}
    }
    @keyframes egWoodsTumble {
      0% {transform:rotate(-30deg) scaleX(.9)}
      32% {transform:rotate(100deg) scaleX(.3)}
      68% {transform:rotate(215deg) scaleX(1)}
      100% {transform:rotate(330deg) scaleX(.9)}
    }
    .eg-map-fx .eg-aurora {opacity:0;overflow:hidden}
    .eg-aurora .eg-curtain {
      animation:egPolarDrift var(--cycle) ease-in-out var(--lag) infinite paused;
      transform-origin:50% 0;transform-box:view-box;
    }
    @keyframes egPolarDrift {
      0%,100% {transform:translate(-14px,-3px) scaleY(.94);opacity:.56}
      32% {transform:translate(13px,3px) scaleY(1.05);opacity:.91}
      64% {transform:translate(29px,-1px) scaleY(.92);opacity:.67}
      84% {transform:translate(7px,2px) scaleY(1.07);opacity:.83}
    }
    .eg-map-fx .eg-crystal-flow {opacity:0}
    .eg-crystal-flow .eg-trail {
      animation:egCrystalPass 15s linear var(--launch) infinite paused;
      stroke-linecap:round;fill:none;
    }
    .eg-crystal-flow .eg-bloom {
      transform-box:fill-box;transform-origin:center;opacity:0;
      animation:egCrystalArrival 15s ease-out var(--launch) infinite paused;
    }
    @keyframes egCrystalPass {
      0% {stroke-dashoffset:var(--tail);opacity:0}
      2% {opacity:.96}
      21% {stroke-dashoffset:calc(var(--tail) - 100);opacity:1}
      25%,100% {stroke-dashoffset:calc(var(--tail) - 119);opacity:0}
    }
    @keyframes egCrystalArrival {
      0%,19% {opacity:0;transform:scale(.3)}
      22% {opacity:1;transform:scale(1)}
      29%,100% {opacity:0;transform:scale(1.55)}
    }
    .eg-meadow-fx .eg-petal-drift,.eg-meadow-fx .eg-violet-wisp {
      opacity:0;animation:egMeadowFall var(--cycle) linear var(--lag) infinite paused;
    }
    .eg-meadow-fx .eg-petal-spin {
      transform-box:fill-box;transform-origin:center;
      animation:egMeadowTurn var(--turn) ease-in-out var(--lag) infinite paused;
    }
    .eg-meadow-fx .eg-violet-wisp {
      animation-name:egMeadowFloat;animation-timing-function:ease-in-out;
    }
    @keyframes egMeadowFall {
      0% {opacity:0;transform:translate(0,0)}
      17% {opacity:.94}
      29% {transform:translate(16px,29px)}
      51% {transform:translate(7px,54px)}
      77% {opacity:.85;transform:translate(28px,81px)}
      100% {opacity:0;transform:translate(21px,110px)}
    }
    @keyframes egMeadowTurn {
      0% {transform:rotate(-30deg) scaleX(.8)}
      35% {transform:rotate(85deg) scaleX(.3)}
      70% {transform:rotate(215deg) scaleX(1)}
      100% {transform:rotate(330deg) scaleX(.8)}
    }
    @keyframes egMeadowFloat {
      0%,100% {opacity:0;transform:translate(0,0)}
      22% {opacity:.85;transform:translate(9px,-11px)}
      49% {opacity:1;transform:translate(20px,-6px)}
      76% {opacity:.7;transform:translate(11px,-22px)}
    }
    .eg-map-fx .eg-river {opacity:0}
    .eg-river .eg-current {
      animation:egRiverFlow var(--travel) linear var(--phase) infinite paused;
    }
    .eg-river .eg-reflection {
      transform-box:fill-box;transform-origin:center;
      animation:egBridgeLight var(--travel) ease-in-out var(--phase) infinite paused;
    }
    @keyframes egRiverFlow {
      from {stroke-dashoffset:0}
      to {stroke-dashoffset:-100}
    }
    @keyframes egBridgeLight {
      0%,100% {opacity:0;transform:scaleX(.25)}
      35% {opacity:.92;transform:scaleX(1)}
      67% {opacity:.48;transform:scaleX(.74)}
    }
    @media (prefers-reduced-motion:no-preference) {
      #worldMapDrawer.open .eg-river {opacity:1}
      #worldMapDrawer.open .eg-river .eg-current,
      #worldMapDrawer.open .eg-river .eg-reflection {animation-play-state:running;}
      #worldMapDrawer.open .eg-meadow-fx .eg-petal-drift,
      #worldMapDrawer.open .eg-meadow-fx .eg-petal-spin,
      #worldMapDrawer.open .eg-meadow-fx .eg-violet-wisp {animation-play-state:running;}
      #worldMapDrawer.open .eg-crystal-flow {opacity:1}
      #worldMapDrawer.open .eg-trail,
      #worldMapDrawer.open .eg-bloom {animation-play-state:running;}
      #worldMapDrawer.open .eg-aurora {opacity:1}
      #worldMapDrawer.open .eg-curtain {animation-play-state:running;}
      #worldMapDrawer.open .eg-woods-swing {opacity:1}
      #worldMapDrawer.open .eg-woods-swing,
      #worldMapDrawer.open .eg-leaf-blade,
      #worldMapDrawer.open .eg-woods-leaf {animation-play-state:running;}
      #worldMapDrawer.open .eg-suncrest-butterfly,
      #worldMapDrawer.open .eg-garden-wings {animation-play-state:running;}
      #worldMapDrawer.open .eg-flock,
      #worldMapDrawer.open .eg-swallow,
      #worldMapDrawer.open .eg-flight-wings {animation-play-state:running;}
      #worldMapDrawer.open .eg-cloud-bank {animation-play-state:running;}
      #worldMapDrawer.open .eg-banner {opacity:1}
      #worldMapDrawer.open .eg-banner .eg-cloth {animation-play-state:running;}
      #worldMapDrawer.open .eg-moon-gate {opacity:1}
      #worldMapDrawer.open .eg-moon-current,
      #worldMapDrawer.open .eg-moon-star {animation-play-state:running;}
      #worldMapDrawer.open .eg-map-fx .eg-mill-rotor {animation-play-state:running;}
      #worldMapDrawer.open .eg-map-fx span {animation-play-state:running;}
    }
    @keyframes egMapGlow {
      0%,100% {opacity:.12;transform:scale(.8)}
      38% {opacity:.88;transform:scale(1.16)}
      65% {opacity:.32;transform:scale(.96)}
      79% {opacity:.59;transform:scale(1.04)}
    }
    @keyframes egMapSnow {
      0% {opacity:0;transform:translate(0,0)}
      18% {opacity:.92}
      48% {transform:translate(220%,650%)}
      76% {opacity:.8}
      100% {opacity:0;transform:translate(-110%,1450%)}
    }
    @keyframes egMapSpark {
      0%,100% {opacity:0;transform:translateY(0) scale(.4)}
      39% {opacity:1;transform:translate(95%,-145%) scale(1.12)}
      80% {opacity:.25;transform:translate(-60%,-365%) scale(.6)}
    }
    @keyframes egMapFall {
      0% {opacity:0;transform:translateY(-32%)}
      23%,70% {opacity:.9}
      100% {opacity:0;transform:translateY(205%)}
    }
    @keyframes egMapRing {
      0% {opacity:0;transform:scale(.3)}
      30% {opacity:.85}
      100% {opacity:0;transform:scale(1.1)}
    }
    @keyframes egMapSmoke {
      0% {opacity:0;transform:scale(.55)}
      25% {opacity:.75}
      55% {transform:translate(55%,-125%) scale(1.32);opacity:.5}
      100% {opacity:0;transform:translate(110%,-260%) scale(1.92)}
    }
  `;
  document.head.appendChild(style);
  // Centers in source pixels, independent of the camera's stretched display size.
  function add(kind,x,y,w,h,period,tone='#fff') {
    const node=document.createElement('span');
    node.className=kind;
    const phase=(layer.childElementCount*.618034+.13)%1;
    Object.assign(node.style,{
      left:((x-w/2)/1672*100)+'%',top:((y-h/2)/941*100)+'%',
      width:(w/1672*100)+'%',height:(h/941*100)+'%'
    });
    node.style.setProperty('--tone',tone);
    node.style.setProperty('--motion','egMap'+kind[0].toUpperCase()+kind.slice(1));
    node.style.setProperty('--period',period+'s');
    node.style.setProperty('--phase',(-phase*period).toFixed(3)+'s');
    layer.appendChild(node);
    return node;
  }
  // Whispering Woods lanterns, Hearthstead windows, Frostfall cave and garden glass.
  const mapGlows=[[35,229,32],[132,245,62],[262,206,22],[270,232,24],[301,230,23],
   [634,440,21],[672,443,22],[765,364,34],[766,398,29],[807,346,18],
   [805,471,17],[878,344,18],[1026,135,39],[305,618,82]]
    .map(([x,y,w],i)=>add('glow',x,y,w,w*1.12,3.17+(i*13%19)*.17,'#ffcf70ed'));
  for(const [x,y] of [[645,363],[724,314]]) {
    for(let i=0;i<3;i++) add('smoke',x+i*2,y-6,16+i*2,18,4.8+i*.27);
  }
  // Frostfall flurries finish above the village.
  for(let i=0;i<32;i++) {
    const size=2.2+(i%5)*.45;
    const x=673+(i*137)%496;
    add('snow',x,12+(i*43)%137,size,size,5.4+(i%7)*.63,'#f7fcff');
  }
  // Moonpetal arch and the blue and violet crystals in Crystalbrook.
  add('glow',1461,232,86,103,6.7,'#dbacffdd');
  [[1036,730,44],[1215,790,89],[1530,705,97],[1573,796,76]]
    .forEach(([x,y,w],i)=>add('glow',x,y,w,w,4.3+i*.71,i===2?'#f1aaffec':'#81faffef'));
  for(const [x,y,color] of [[1459,271,'#ffe9ff'],
    [217,254,'#ffea84'],[1212,802,'#daffff'],[1532,710,'#ffefff']]) {
    for(let i=0;i<5;i++) add('spark',x+(i-2)*12,y+(i*17%37)-13,3.5,3.5,3.4+i*.58,color);
  }
  // Each streak travels about two of its own lengths inside a painted cascade.
  for(const [x,y,w,h] of [[879,69,17,44],[904,80,14,36],[917,132,33,29],
    [1264,484,46,35],[1270,661,43,60],[1465,629,34,29],[1395,852,44,32]]) {
    for(let i=0;i<4;i++) add('fall',x+w*(i/3-.5),y+h*.1,3.2,h/3,1.06+i*.22);
  }
  [[918,172,47],[1256,525,59],[1264,733,66],[1461,668,46],[1408,896,66],[944,658,46]]
    .forEach(([x,y,w],i)=>add('ring',x,y,w,w*.19,3.1+i*.36));
  // Fit the front of the mill wheel to the painted ellipse. Keep the rim,
  // hub, foreground path and banner stationary. A square viewBox makes
  // the rotating spokes foreshorten correctly on the screen.
  const ns='http://www.w3.org/2000/svg';
  function svgNode(parent,tag,attrs) {
    const node=document.createElementNS(ns,tag);
    for(const [key,value] of Object.entries(attrs)) node.setAttribute(key,value);
    parent.appendChild(node);
    return node;
  }
  const face=svgNode(layer,'svg',{class:'eg-mill-face',viewBox:'0 0 64 64',
    preserveAspectRatio:'none',focusable:'false'});
  Object.assign(face.style,{left:(883/1672*100)+'%',top:(451/941*100)+'%',
    width:(45/1672*100)+'%',height:(52/941*100)+'%'});
  const defs=svgNode(face,'defs',{});
  const shade=svgNode(defs,'linearGradient',{id:'eg-mill-shade',x1:'0%',y1:'0%',x2:'35%',y2:'100%'});
  for(const [offset,color] of [[0,'#311c0d'],[.38,'#80532b'],[.65,'#402718'],[1,'#655047']])
    svgNode(shade,'stop',{offset,'stop-color':color});
  svgNode(face,'circle',{cx:32,cy:32,r:32,fill:'url(#eg-mill-shade)'});
  // The mill wall and warm window behind the wheel stay fixed.
  svgNode(face,'path',{d:'M8 31 L12 16 23 9 29 27Z',fill:'#d8a36c',opacity:.8});
  svgNode(face,'path',{d:'M38 12 L51 11 58 22 39 29Z',fill:'#f3ae43',opacity:.8});
  svgNode(face,'path',{d:'M9 50 L56 40 61 54 18 63Z',fill:'#362722',opacity:.5});
  const rotor=svgNode(face,'g',{class:'eg-mill-rotor'});
  for(let i=0;i<8;i++){
    const arm=svgNode(rotor,'g',{transform:'rotate('+(i*45+4)+' 32 32)'});
    svgNode(arm,'path',{d:'M29 3 L35 3 36 28 28 28Z',fill:'#38200f'});
    svgNode(arm,'path',{d:'M29 1 L33 1 34 27 28.5 27Z',fill:i%2?'#a36429':'#905324'});
    svgNode(arm,'path',{d:'M29 2 L30.3 2 30 26 28.6 26Z',fill:'#e3a85a'});
  }
  svgNode(face,'circle',{cx:32,cy:32,r:31.7,fill:'none',stroke:'#502c13','stroke-width':2.4});
  svgNode(face,'circle',{cx:32,cy:32,r:8.7,fill:'none',stroke:'#ab6b31','stroke-width':2});
  // Moonpetal gate. The paths follow the purple opening around the crescent.
  const gate=svgNode(layer,'svg',{class:'eg-moon-gate',viewBox:'0 0 54 70',
    preserveAspectRatio:'none',focusable:'false'});
  Object.assign(gate.style,{left:(1432/1672*100)+'%',top:(198/941*100)+'%',
    width:(54/1672*100)+'%',height:(70/941*100)+'%'});
  const gateDefs=svgNode(gate,'defs',{});
  const aperture=svgNode(gateDefs,'clipPath',{id:'eg-moon-aperture'});
  svgNode(aperture,'path',{d:'M4 67 L1 57 V28 Q4 2 26 1 Q50 2 52 26 V60 L47 69Z'});
  const magic=svgNode(gate,'g',{'clip-path':'url(#eg-moon-aperture)'});
  const orbit='M26 4 C56 4 59 58 29 61 C-2 64 -8 8 26 4 Z';
  for(const [width,color,alpha] of [[4,'#c688ff',.38],[1.3,'#fff2ff',.95]]){
    svgNode(magic,'path',{class:'eg-moon-current',d:orbit,fill:'none',
      stroke:color,'stroke-opacity':alpha,'stroke-width':width,
      'stroke-linecap':'round','stroke-dasharray':'23 19 7 51',pathLength:100});
  }
  // A smaller curl spirals into the hollow of the moon.
  svgNode(magic,'path',{class:'eg-moon-current eg-moon-curl',
    d:'M49 19 C53 43 27 48 26 30 C25 16 44 16 41 28 Q39 34 34 31',
    fill:'none',stroke:'#e1c1ff','stroke-width':1.6,'stroke-linecap':'round',
    'stroke-dasharray':'18 82',pathLength:100});
  for(const [i,[x,y]] of [[8,15],[42,22],[45,32],[8,51],[14,58],[28,62],[42,59]].entries()){
    const point=svgNode(magic,'g',{transform:'translate('+x+' '+y+')'});
    const star=svgNode(point,'path',{class:'eg-moon-star',fill:i%2?'#fff6d4':'#f5edff',
      d:'M0 -4 Q.45 -.55 3.2 0 Q.45 .55 0 4 Q-.45 .55 -3.2 0 Q-.45 -.55 0 -4'});
    star.style.animationDuration=(2.6+i*.37)+'s';
    star.style.animationDelay=(-i*1.51)+'s';
  }
  // Three village standards and two garden pennants. Start below each
  // crossbar and leave the exposed pole beneath the fork stationary.
  const painting=stage.querySelector('.kingdom-art');
  if (painting && painting.src) {
    const banners=[
      [755,518,19,45,6.6],[914,517,20,40,7.2],[970,503,21,32,6.1],
      [338,761,32,60,7.7],[519,720,26,57,6.9]
    ];
    banners.forEach(([x,y,w,h,period],i)=>{
      const frame=document.createElement('div');
      frame.className='eg-banner';
      const pad=5, width=w+2*pad;
      Object.assign(frame.style,{left:((x-pad)/1672*100)+'%',top:(y/941*100)+'%',
        width:(width/1672*100)+'%',height:(h/941*100)+'%'});
      frame.style.setProperty('--period',period+'s');
      frame.style.setProperty('--phase',(-i*1.37-.6)+'s');
      const cloth=document.createElement('div');
      cloth.className='eg-cloth';
      const sw=width+2*pad,sh=h+pad;
      Object.assign(cloth.style,{left:(-pad/width*100)+'%',top:'0',
        width:(sw/width*100)+'%',height:(sh/h*100)+'%',
        backgroundImage:'url("'+painting.src+'")',
        backgroundSize:(1672/sw*100)+'% '+(941/sh*100)+'%',
        backgroundPosition:((x-2*pad)/(1672-sw)*100)+'% '+(y/(941-sh)*100)+'%'});
      frame.style.clipPath='polygon(0 0,100% 0,100% 100%,50% 82%,0 100%)';
      frame.appendChild(cloth);
      layer.appendChild(frame);
    });
  }
  // Reuse the map's painted clouds. Feather each silhouette inside the
  // original cloud bank so nearby trees and cliffs stay stationary.
  if (painting?.src && typeof CSS !== 'undefined' &&
      (CSS.supports('mask-image','url("x")') || CSS.supports('-webkit-mask-image','url("x")'))) {
    const banks=[
      [760,834,239,107,'M13 99 Q31 75 43 77 Q32 50 51 35 Q62 14 90 15 Q112 9 121 33 Q157 15 173 45 Q211 42 220 98Z',6],
      [553,0,158,85,'M12 48 Q17 23 48 37 Q67 3 94 23 Q105 46 128 42 L115 55 L106 52 L95 32 L84 55 L37 63Z',4],
      [1480,0,185,72,'M16 38 Q32 19 55 28 Q76 2 98 26 Q127 21 142 40 L120 45 L71 41 L38 46Z',4]
    ];
    // Destination box, cycle length, initial progress, peak opacity.
    const drifts=[
      [0,-95,811,235,145,34,.26,.74],
      [0,31,873,226,109,43,.65,.56],
      [0,691,845,337,153,47,.41,.62],
      [0,875,877,249,116,36,.73,.54],
      [0,1520,876,293,128,42,.32,.54],
      [0,1592,447,194,92,39,.55,.39],
      [1,542,-4,191,86,32,.69,.57],
      [2,1064,-13,218,85,45,.31,.51],
      [2,1435,-11,241,88,37,.49,.58]
    ];
    const masks=banks.map(([x,y,w,h,path,blur])=>{
      const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none"><defs><filter id="soft" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur stdDeviation="'+blur+'"/></filter></defs><path fill="white" filter="url(#soft)" d="'+path+'"/></svg>';
      return 'url("data:image/svg+xml,'+encodeURIComponent(svg)+'")';
    });
    drifts.forEach(([source,x,y,w,h,period,phase,mist])=>{
      const [sx,sy,sw,sh]=banks[source];
      const cloud=document.createElement('div');
      cloud.className='eg-cloud-bank';
      Object.assign(cloud.style,{left:x/1672*100+'%',top:y/941*100+'%',
        width:w/1672*100+'%',height:h/941*100+'%',
        backgroundImage:'url("'+painting.src+'")',
        backgroundSize:1672/sw*100+'% '+941/sh*100+'%',
        backgroundPosition:sx/(1672-sw)*100+'% '+sy/(941-sh)*100+'%',
        webkitMaskImage:masks[source],maskImage:masks[source]});
      cloud.style.setProperty('--period',period+'s');
      cloud.style.setProperty('--phase',(-period*phase)+'s');
      cloud.style.setProperty('--mist',String(mist));
      layer.appendChild(cloud);
    });
  }
  // Two short passages separated by quiet stretches. The parent moves in
  // map percentages while each bird glides independently within the flock.
  const flights=[
    ['egMapHighFlight',48,-2,[[0,0,19],[-26,-12,16],[-34,12,18],[-60,20,15]]],
    ['egMapLowFlight',48,-26,[[0,0,22],[32,-13,19],[39,14,21]]]
  ];
  flights.forEach(([route,period,start,members],j)=>{
    const flock=document.createElement('div');
    flock.className='eg-flock';
    flock.style.setProperty('--route',route);
    flock.style.setProperty('--flight',period+'s');
    flock.style.setProperty('--start',start+'s');
    members.forEach(([x,y,w],i)=>{
      const bird=svgNode(flock,'svg',{class:'eg-swallow',viewBox:'0 0 24 16',
        fill:j?'#493a39':'#30394d',focusable:'false'});
      Object.assign(bird.style,{left:x/1672*100+'%',top:y/941*100+'%',
        width:w/1672*100+'%',height:(w*2/3)/941*100+'%'});
      bird.style.setProperty('--beat',(2.65+i*.16+j*.09)+'s');
      bird.style.setProperty('--glide',(3.1+i*.57)+'s');
      bird.style.setProperty('--lag',(-i*.73-j*.35)+'s');
      svgNode(bird,'path',{class:'eg-flight-wings',
        d:'M0 2 Q6 1 12 7 Q18 1 24 2 Q18 3 14 9 L10 9 Q6 3 0 2Z'});
      svgNode(bird,'path',{d:'M10 8 Q12 4 14 8 L12.7 10 14 13 12 12 10 13 11.3 10Z'});
    });
    layer.appendChild(flock);
  });
  // Small looping flights around the sunflower beds, glasshouse and roses.
  const gardenFlights=[
    [109,681,19,'#65daf7'],[192,577,16,'#ff9a52'],
    [329,688,18,'#ec9edc'],[448,715,17,'#9ae5ff'],[541,839,16,'#ffce67']
  ];
  gardenFlights.forEach(([x,y,w,color],i)=>{
    const butterfly=svgNode(layer,'svg',{class:'eg-suncrest-butterfly',
      viewBox:'0 0 24 20',focusable:'false'});
    Object.assign(butterfly.style,{left:x/1672*100+'%',top:y/941*100+'%',
      width:w/1672*100+'%',height:(w*20/24)/941*100+'%'});
    butterfly.style.setProperty('--loop',(9.7+i*1.41)+'s');
    butterfly.style.setProperty('--lag',(-i*3.11-.65)+'s');
    butterfly.style.setProperty('--beat',(.15+i*.018)+'s');
    if(i%2) butterfly.style.animationDirection='reverse';
    const wings=svgNode(butterfly,'g',{class:'eg-garden-wings'});
    for(const transform of ['translate(0 0)','translate(24 0) scale(-1 1)']){
      const side=svgNode(wings,'g',{transform});
      svgNode(side,'path',{d:'M12 11 C10 5 4 0 1 2 Q0 9 6 11 C1 14 5 20 9 17 Q12 16 12 11Z',
        fill:color,stroke:'#50334a','stroke-width':1.2});
      svgNode(side,'path',{d:'M3 4 Q6 4 10 10 Q5 9 3 4 M6 13 Q8 12 10 12 Q8 17 6 13',fill:'#fff7cf',opacity:.83});
    }
    svgNode(butterfly,'path',{d:'M12 8V16 M12 9L10 5 M12 9L14 5',fill:'none',stroke:'#412b39','stroke-width':1.25,'stroke-linecap':'round'});
  });
  for(const [x,y] of [[103,727],[171,601],[301,646],[426,690],[535,830]]){
    for(let i=0;i<4;i++) add('pollen',x+i*14-22,y+(i*19%31)-12,3+i*.26,3+i*.26,
      5.2+i*.84,i%2?'#fff5ac':'#ffda64');
  }
  // Only the three unobstructed lamps swing. Their glow inherits the same
  // pivot as the painted chain and glass, while retaining its own flicker.
  if (painting?.src && typeof CSS !== 'undefined' &&
      (CSS.supports('mask-image','linear-gradient(black,transparent)') ||
       CSS.supports('-webkit-mask-image','linear-gradient(black,transparent)'))) {
    for (const [index,cx,top,cy,w,h,period] of [
      [0,35,189,230,30,58,6.8],[3,270,197,233,23,49,7.7],[4,301,196,231,23,48,7.1]
    ]) {
      const swing=document.createElement('div');
      swing.className='eg-woods-swing';
      const left=cx-w/2;
      Object.assign(swing.style,{left:left/1672*100+'%',top:top/941*100+'%',
        width:w/1672*100+'%',height:h/941*100+'%'});
      swing.style.setProperty('--swing',period+'s');
      swing.style.setProperty('--offset',(-index*1.52-.6)+'s');
      const lamp=document.createElement('div');
      lamp.className='eg-lamp-paint';
      Object.assign(lamp.style,{backgroundImage:'url("'+painting.src+'")',
        backgroundSize:1672/w*100+'% '+941/h*100+'%',
        backgroundPosition:left/(1672-w)*100+'% '+top/(941-h)*100+'%',
        clipPath:'polygon(34% 0,66% 0,67% 38%,100% 54%,100% 96%,50% 100%,0 96%,0 54%,33% 38%)'});
      const glow=mapGlows[index];
      Object.assign(glow.style,{left:'50%',top:(cy-top)/h*100+'%',
        width:'106%',height:w*1.19/h*100+'%'});
      swing.appendChild(lamp);
      swing.appendChild(glow);
      layer.appendChild(swing);
    }
  }
  const leaves=[[24,78,12],[82,132,14],[133,54,11],[186,105,13],[217,61,12],
    [297,92,14],[341,130,12],[389,48,13],[445,105,14],[479,72,11],[53,232,11],[362,198,12]];
  leaves.forEach(([x,y,size],i)=>{
    const leaf=svgNode(layer,'svg',{class:'eg-woods-leaf',viewBox:'0 0 16 16',focusable:'false'});
    Object.assign(leaf.style,{left:x/1672*100+'%',top:y/941*100+'%',
      width:size/1672*100+'%',height:size/941*100+'%'});
    leaf.style.setProperty('--time',(9.4+(i*7%13)*.47)+'s');
    leaf.style.setProperty('--roll',(3.2+i%5*.41)+'s');
    leaf.style.setProperty('--offset',(-i*2.73-.42)+'s');
    const blade=svgNode(leaf,'g',{class:'eg-leaf-blade'});
    svgNode(blade,'path',{d:'M3 13 Q1 3 14 2 Q14 14 3 13Z',
      fill:['#e6aa37','#c87938','#ffe287','#d8ba50'][i%4],stroke:'#925328','stroke-width':.65});
    svgNode(blade,'path',{d:'M1 15 Q7 8 12 4 M6 10 L6 7 M8 8 L11 8',
      fill:'none',stroke:'#865226','stroke-width':.8});
  });
  // The summit reaches the top edge. Clip two sky openings separately
  // so the drifting bands never sweep across the peak or the fir trees.
  const sky=svgNode(layer,'svg',{class:'eg-aurora',viewBox:'0 0 900 124',
    preserveAspectRatio:'none',focusable:'false'});
  Object.assign(sky.style,{left:520/1672*100+'%',top:'0',width:900/1672*100+'%',height:124/941*100+'%'});
  const skyDefs=svgNode(sky,'defs',{});
  const horizon=svgNode(skyDefs,'clipPath',{id:'eg-frostfall-sky'});
  svgNode(horizon,'path',{d:'M35 0H350L332 3 312 30 289 36 284 25 277 39 267 26 259 8 249 30 239 44 226 48 205 30 171 62 151 66 132 33 108 64 91 61 67 72 50 48Z M443 0H850L842 45 823 69 814 45 798 67 766 73 731 82 710 70 694 66 681 40 665 68 657 58 648 68 628 27 606 69 597 55 588 59 565 30 552 37 520 6 491 30 471 17 457 17Z'});
  const soft=svgNode(skyDefs,'filter',{id:'eg-sky-soft',x:'-20%',y:'-100%',width:'140%',height:'300%'});
  svgNode(soft,'feGaussianBlur',{stdDeviation:'2.3'});
  const visibleSky=svgNode(sky,'g',{'clip-path':'url(#eg-frostfall-sky)'});
  const bands=[
    ['#3ae8bb',21,-6,'M-40 38 Q60 47 124 27 T244 20 T392 17 T570 22 Q630 51 697 32 T864 24 L950 4'],
    ['#a899ff',28,-19,'M-40 24 Q95 16 149 32 T270 11 T480 9 Q574 3 672 42 T794 31 T946 24'],
    ['#75fff4',17,-2,'M-40 18 Q69 58 148 22 T309 13 T475 7 Q551 3 609 23 T744 29 T919 15']
  ];
  bands.forEach(([color,cycle,lag,d],i)=>{
    const id='eg-polar-band-'+i;
    const grad=svgNode(skyDefs,'linearGradient',{id,gradientUnits:'userSpaceOnUse',x1:0,y1:0,x2:900,y2:0});
    for(const [x,a] of [[0,0],[.08,0],[.17,.95],[.29,.76],[.37,0],[.52,0],[.65,.85],[.78,1],[.89,0],[1,0]])
      svgNode(grad,'stop',{offset:x,'stop-color':color,'stop-opacity':a});
    const ribbon=svgNode(visibleSky,'g',{class:'eg-curtain',fill:'none',stroke:'url(#'+id+')'});
    ribbon.style.setProperty('--cycle',cycle+'s');
    ribbon.style.setProperty('--lag',lag+'s');
    const veil=svgNode(ribbon,'g',{filter:'url(#eg-sky-soft)'});
    for(const [dy,width,opacity] of [[-12,18,.15],[-6,11,.27],[-2,5,.68]])
      svgNode(veil,'path',{d,transform:'translate(0 '+dy+')','stroke-width':width,opacity});
    svgNode(ribbon,'path',{d,'stroke-width':1.25,opacity:.54});
  });
  // Artwork-relative Crystalbrook routes. Normalized dash lengths keep
  // the leading spark and its tapered tail together on unequal paths.
  const flow=svgNode(layer,'svg',{class:'eg-crystal-flow',viewBox:'0 0 660 240',
    preserveAspectRatio:'none',focusable:'false'});
  Object.assign(flow.style,{left:990/1672*100+'%',top:610/941*100+'%',
    width:660/1672*100+'%',height:240/941*100+'%'});
  const routes=[
    ['M46 110 C93 42 159 163 230 164',230,164,'#81efff'],
    ['M230 164 C310 54 437 202 542 95',542,95,'#e9aeff'],
    ['M542 95 Q625 84 583 181',583,181,'#91eaff']
  ];
  routes.forEach(([d,x,y,tint],i)=>{
    const wave=svgNode(flow,'g',{});
    wave.style.setProperty('--launch',(i*3.8-.45)+'s');
    for(const [length,width,color,alpha] of [[18,5,tint,.22],[11,2.5,tint,.8],[5,1.55,'#edffff',1],[.3,4,'#ffffff',1]]){
      const trail=svgNode(wave,'path',{class:'eg-trail',d,pathLength:100,stroke:color,
        'stroke-width':width,'stroke-opacity':alpha,'stroke-dasharray':length+' 200',
        'stroke-dashoffset':length,opacity:0});
      trail.style.setProperty('--tail',String(length));
    }
    const arrival=svgNode(wave,'g',{transform:'translate('+x+' '+y+')'});
    const burst=svgNode(arrival,'g',{class:'eg-bloom'});
    svgNode(burst,'circle',{r:14,fill:tint,opacity:.36});
    svgNode(burst,'path',{d:'M0 -19 Q2 -2 15 0 Q2 2 0 19 Q-2 2 -15 0 Q-2 -2 0 -19Z',fill:'#fffef5'});
    for(const [cx,cy] of [[-10,-8],[9,-11],[11,8],[-9,10]])
      svgNode(burst,'circle',{cx,cy,r:1.7,fill:'#fff'});
  });
  // Local coordinates for the flowering trees around Moonpetal's gate.
  const meadow=svgNode(layer,'svg',{class:'eg-meadow-fx',viewBox:'0 0 500 340',
    preserveAspectRatio:'none',focusable:'false'});
  Object.assign(meadow.style,{left:1172/1672*100+'%',top:90/941*100+'%',
    width:500/1672*100+'%',height:340/941*100+'%'});
  const mist=svgNode(svgNode(meadow,'defs',{}),'radialGradient',{id:'eg-violet-mist'});
  for(const [offset,color,opacity] of [[0,'#fffaff',1],[.25,'#e8bcff',.95],[.55,'#ab5aff',.65],[1,'#872cff',0]])
    svgNode(mist,'stop',{offset,'stop-color':color,'stop-opacity':opacity});
  const blossoms=[[30,155],[61,128],[94,148],[119,169],[139,104],[164,79],
    [189,65],[214,111],[337,84],[354,52],[379,98],[404,38],[425,68],[456,94],[477,120]];
  blossoms.forEach(([x,y],i)=>{
    const direction=i%3===1?-1:1;
    const root=svgNode(meadow,'g',{transform:'translate('+x+' '+y+') scale('+direction+' '+(.82+i%4*.08)+')'});
    const petal=svgNode(root,'g',{class:'eg-petal-drift'});
    petal.style.setProperty('--cycle',(7.4+(i*7%16)*.33)+'s');
    petal.style.setProperty('--turn',(2.7+i%5*.5)+'s');
    petal.style.setProperty('--lag',(-.4-i*3.72)+'s');
    const blade=svgNode(petal,'g',{class:'eg-petal-spin'});
    svgNode(blade,'path',{d:'M-3 -3 Q-2 -6 0 -3 Q3 -5 3 -2 Q4 1 0 5 Q-4 2 -3 -3Z',
      fill:['#ffe3ed','#ffaccd','#ffc0e3'][i%3],stroke:'#ca6594','stroke-width':.55});
    svgNode(blade,'path',{d:'M-2 -2 Q-2 1 0 3',fill:'none',stroke:'#fff6fa','stroke-width':1});
  });
  [[36,229],[113,206],[171,165],[214,204],[355,230],[410,189],[464,218]].forEach(([x,y],i)=>{
    const anchor=svgNode(meadow,'g',{transform:'translate('+x+' '+y+')'});
    const wisp=svgNode(anchor,'g',{class:'eg-violet-wisp'});
    wisp.style.setProperty('--cycle',(5.5+i*.58)+'s');
    wisp.style.setProperty('--lag',(-1.3-i*2.4)+'s');
    svgNode(wisp,'circle',{r:9,fill:'url(#eg-violet-mist)'});
    svgNode(wisp,'path',{d:'M0 3 Q-4 0 1 -5 Q0 -2 2 0 Q3 2 0 3Z',fill:'#fff6ff'});
  });
  // River coordinates relative to the central valley crop. Split the paths at
  // bridge decks, trees and intervening rocks to keep the streaks on water.
  const river=svgNode(layer,'svg',{class:'eg-river',viewBox:'0 0 940 500',
    preserveAspectRatio:'none',focusable:'false'});
  Object.assign(river.style,{left:380/1672*100+'%',top:200/941*100+'%',
    width:940/1672*100+'%',height:500/941*100+'%'});
  const runs=[
    ['M88 230 Q69 236 68 252 T39 270 Q19 285 56 298',4.8],
    ['M79 242 Q73 262 53 271 Q41 286 69 299 T126 324 Q116 351 150 357',6.3],
    ['M31 283 Q32 298 75 305 T111 328 Q115 344 133 351',5.2],
    ['M143 354 Q173 360 187 378 T239 394 Q278 398 303 414 T373 440',8.1],
    ['M181 387 Q199 405 228 401 M264 407 Q288 430 322 432',4.9],
    ['M286 437 Q301 441 316 439 M492 448 Q539 463 582 449 T622 432',5.7],
    ['M517 467 Q551 478 592 462 T612 453',4.4],
    ['M782 47 Q766 49 766 65 Q769 76 744 87 L727 97 Q718 103 715 128',4.2],
    ['M770 151 Q791 152 782 167 M791 188 Q799 192 792 199',3.5],
    ['M861 239 Q837 249 857 260 T895 275',3.6],
    ['M853 252 Q854 266 880 274',2.9],
    ['M917 327 Q891 338 862 337 T837 361 Q842 370 815 379',5.2],
    ['M893 343 Q864 339 854 351 M772 397 Q742 401 708 414',5.8]
  ];
  runs.forEach(([d,time],i)=>{
    const group=svgNode(river,'g',{class:'eg-current',fill:'none','stroke-linecap':'round',
      'stroke-dasharray':'7 13 2 14 5 12 3 17 6 21'});
    group.style.setProperty('--travel',time+'s');
    group.style.setProperty('--phase',(-time*((i*.618+.25)%1))+'s');
    for(const [color,width,opacity] of [['#88eaff',4,.35],['#edffff',1.45,.87]])
      svgNode(group,'path',{d,pathLength:100,stroke:color,'stroke-width':width,'stroke-opacity':opacity});
  });
  // Short glints in the pools just outside the arches.
  [[83,230,12],[72,247,16],[47,276,18],[53,290,13],[348,439,17],
    [508,449,19],[546,462,23],[576,454,16],[858,243,12],[861,262,15],
    [876,270,11],[856,341,23],[838,352,12]].forEach(([x,y,w],i)=>{
    const glint=svgNode(river,'path',{class:'eg-reflection',fill:i%3?'#edfaff':'#ffedbb',
      d:'M'+(x-w/2)+' '+y+' q'+w/2+' -2 '+w+' 0 q-'+w/2+' 2 -'+w+' 0Z'});
    glint.style.setProperty('--travel',(2.4+i%6*.43)+'s');
    glint.style.setProperty('--phase',(-i*.91)+'s');
  });
  stage.insertBefore(layer,pins);
})();
