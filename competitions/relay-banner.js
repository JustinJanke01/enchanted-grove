/* A single wall hanging stitched from the six saved relay ranks. */
(function(){
'use strict';
const id='frostfall-six-banner',name='Banner of the Six';
const friends=['pip','fern','clover','brook','tansy','marigold'];
const names=['Pip','Fern','Clover','Brook','Tansy','Marigold'];
const grades=['–','E','D','C','B','A','S'];
const stages=['Midnight tapestry','Northern lights','Silver embroidery','Golden tassels','Enchanted snowfall','Radiant summit','Legendary Banner of the Six'];
const threads=['#648296','#e59a63','#d1e7fc','#ffcc56','#62edda','#d49aff','#ffdb65'];
const motifs=[
 '<path d="M-17 -3Q-18 13 0 22Q18 13 17 -3Z"/><path d="M-21 -4Q-20 -21 0 -17Q20 -21 21 -4Q0 1 -21 -4M0 -16Q-3 -25 6 -25"/>',
 '<path d="M-12 23Q-1 -4 10 -23" fill="none" stroke="currentColor" stroke-width="4"/>'+[0,1,2].map(i=>'<path transform="translate('+(-8+i*6)+' '+(13-i*12)+')" d="M0 0Q-14 -5 -9 -19Q2 -11 0 0M0 0Q11 -12 21 -8Q16 3 0 0"/>').join(''),
 Array.from({length:5},(_,i)=>'<ellipse transform="rotate('+i*72+')" cy="-12" rx="9" ry="11"/>').join('')+'<circle r="6" fill="#ffecac"/>',
 '<path d="M0 -24C-5 -12 -19 0 -17 9C-12 29 14 26 17 9Q18 0 0 -24Z"/><path d="M-9 4Q-12 13 -3 15" fill="none" stroke="white" stroke-width="3"/>',
 Array.from({length:6},(_,i)=>'<path transform="rotate('+i*60+')" d="M0 0V-22M-7 -17L0 -10L7 -17" stroke="currentColor" stroke-width="4"/>').join(''),
 '<circle r="12"/>'+Array.from({length:8},(_,i)=>'<path transform="rotate('+i*45+')" d="M-4 -15L0 -26L4 -15Z"/>').join('')
];
function embroidery(rank,i){
 const color=threads[rank];
 return `<g transform="translate(${75+i%3*85} ${205+Math.floor(i/3)*91})" color="${color}" opacity="${rank?1:.52}">
 <circle r="32" fill="#12283f" stroke="${color}" stroke-width="${rank?4:2}" stroke-dasharray="${rank?'none':'4 4'}"/>
 <g fill="${color}" stroke="#142d46" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round">${motifs[i]}</g>
 ${rank>=4?[-1,1].map(side=>`<g transform="scale(${side} 1)" fill="${color}"><path d="M12 31Q44 21 36 -12Q37 15 12 31"/>${[0,1,2,3].map(j=>`<ellipse transform="rotate(${j*16-10}) translate(37 0) rotate(28)" rx="3" ry="6"/>`).join('')}</g>`).join(''):''}
 ${rank>=5?'<path d="M-28 -32l2 7 7 2-7 2-2 7-2-7-7-2 7-2Z" fill="#fff7c6"/>':''}
 ${rank===6?'<path d="M-16 -31L-19 -44L-7 -38L0 -49L7 -38L19 -44L16 -31Z" fill="url(#gold)" stroke="#ffeab2"/><circle cy="-37" r="3" fill="#59e3dc"/>':''}
 </g>`;
}
function artwork(ranks,still){
 const tier=Math.min(...ranks),trim=tier>=2?'#e2f4ff':'#d4ac71';
 const motion=(attr,values,dur)=>still?'':`<animate attributeName="${attr}" values="${values}" dur="${dur}s" repeatCount="indefinite"/>`;
 const stars=Array.from({length:16},(_,i)=>`<path transform="translate(${49+i*79%220} ${66+i*31%79}) scale(${i%3===0?1:.5})" d="M0 -7L2 -1L6 0L1 2L0 7L-1 2L-6 0L-2 -1Z" fill="#fff4c4">${tier>=5?motion('opacity','.35;1;.35',3+i%4):''}</path>`).join('');
 return `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="440" viewBox="0 0 320 440">
 <defs>
 <linearGradient id="cloth" x2="0" y2="1"><stop stop-color="#142943"/><stop offset=".46" stop-color="#326082"/><stop offset="1" stop-color="#101e3a"/></linearGradient>
 <linearGradient id="gold" x2="0" y2="1"><stop stop-color="#ffefb2"/><stop offset=".5" stop-color="#eab254"/><stop offset="1" stop-color="#885021"/></linearGradient>
 <linearGradient id="sky"><stop stop-color="#62ffe1" stop-opacity=".2"/><stop offset=".5" stop-color="#9cffc8"/><stop offset="1" stop-color="#c395ff" stop-opacity=".4"/></linearGradient>
 <pattern id="fold" width="58" height="440" patternUnits="userSpaceOnUse"><path d="M2 44Q23 135 14 440H32L16 44" fill="#fff" opacity=".045"/><path d="M30 44Q58 290 39 440L55 440L45 44" opacity=".08"/></pattern>
 </defs>
 <g transform="translate(0 25) skewY(-8)">
 <path d="M49 64L160 16L271 64" fill="none" stroke="#77472d" stroke-width="6"/><circle cx="160" cy="16" r="9" fill="url(#gold)"/>
 <path d="M30 56H290V343L160 423L30 343Z" fill="url(#cloth)" stroke="#603d2c" stroke-width="6"/>
 <path d="M30 56H290V343L160 423L30 343Z" fill="url(#fold)" stroke="url(#gold)" stroke-width="4"/>
 <path d="M39 62H281V338L160 412L39 338Z" fill="none" stroke="${trim}" stroke-width="3" stroke-dasharray="6 3"/>
 <rect x="10" y="45" width="300" height="14" rx="7" fill="url(#gold)" stroke="#643817" stroke-width="2"/>
 ${[12,308].map(x=>`<circle cx="${x}" cy="52" r="11" fill="url(#gold)" stroke="#734321" stroke-width="2"/>`).join('')}
 ${tier?'<path d="M42 121Q90 41 152 88T278 72V100Q206 147 147 102T42 146Z" fill="url(#sky)" opacity=".7">'+motion('opacity','.4;.9;.4',6)+'</path>':''}
 ${stars}
 ${tier>=5?'<circle cx="160" cy="95" r="32" fill="#ffda84" opacity=".45">'+motion('opacity','.25;.75;.25',4)+'</circle>':''}
 <path d="M42 154L94 101L116 124L160 78L200 121L227 99L278 154Z" fill="#749aba" stroke="${trim}" stroke-width="3"/>
 <path d="M115 125L160 78L201 122L161 102L148 118L145 106ZM73 123L94 101L116 124L95 113L89 120ZM204 119L227 99L246 120L228 112L221 118Z" fill="#f3fcff"/>
 <path d="M43 155Q158 132 277 155" fill="none" stroke="url(#gold)" stroke-width="5"/>
 ${tier>=4?Array.from({length:22},(_,i)=>`<circle cx="${48+i*73%224}" cy="${72+i*53%67}" r="2" fill="white">${motion('cy', '68;155',4+i%7)}${motion('opacity','0;1;0',4+i%7)}</circle>`).join(''):''}
 ${ranks.map(embroidery).join('')}
 ${tier>=3?[31,289].map(x=>`<g transform="translate(${x} 341)"><path d="M0 0L-10 47H10Z" fill="url(#gold)"/><circle cy="9" r="8" fill="url(#gold)"/></g>`).join(''):''}
 ${tier===6?'<path d="M127 376L120 341L142 356L160 333L178 356L200 341L193 376Z" fill="url(#gold)" stroke="#ffef9e" stroke-width="3"/><path d="M160 348l9 12-9 12-9-12Z" fill="#71ffe1"/>':'<path d="M126 354L160 376L194 354L160 365Z" fill="url(#gold)"/>'}
 </g></svg>`;
}
let ranks=[],tier=0,total=0,src='';
function sync(records){
 ranks=friends.map(key=>Math.max(0,Math.min(6,Math.floor(Number(records[key]?.relay)||0))));
 total=ranks.reduce((a,b)=>a+b,0);
 tier=Math.min(...ranks);
 src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(artwork(ranks,window.matchMedia('(prefers-reduced-motion: reduce)').matches));
 if(!total)return;
 spatialDefs[id]={name,type:'wall',relayBanner:true,asset:src,w:1.85,h:1.72,x:50,y:35};
 if(!spatialCategoryGroups.some(g=>g.id==='relay-trophies'))
  spatialCategoryGroups.push({id:'relay-trophies',label:'Trophies',types:[]});
 document.querySelectorAll('img[data-relay-banner]').forEach(img=>img.src=src);
}
function placed(){
 const has=list=>list?.some(o=>o.id===id);
 if(has(spatialState.items))return true;
 const current=window.egRoomFurnitureStorageKey(activeHomeRoom||'hearth');
 for(let i=0;i<localStorage.length;i++){
  const key=localStorage.key(i);
  if(!key?.startsWith('eg_spatial_room_v2_')||key===current)continue;
  try{if(has(JSON.parse(localStorage.getItem(key))?.items))return true}catch{}
 }
 return false;
}
function catalog(cat){
 if(!total)return;
 const used=placed();
 cat.innerHTML=`<div class="eg-heirloom-shelf-row"><img data-relay-banner alt="" src="${src}" style="width:64px;height:88px;image-rendering:auto"><div><strong>${name}</strong><small>${stages[tier]} · ${total}/36</small><small>${used?'Placed in cottage':'Grand Mountain Relay'}</small></div>${used?'':'<button type="button">Place</button>'}</div>`;
 if(!used)cat.querySelector('button').onclick=()=>{
  if(!total||placed())return;
  const uid='relay-banner-'+Date.now();
  spatialState.items.push({uid,id,x:50,y:35,scale:1,flip:false,rot:0,layer:2});
  spatialState.selected=uid;
  saveSpatialSilently();window.renderSpatial();
 };
}
function preview(){
 const next=tier===6?'All 36 relay medals earned!':total?'All six at '+grades[tier+1]+' unlock '+stages[tier+1]+'.':'Win your first Grand Mountain Relay with any companion to hang this in your cottage.';
 return `<section style="clear:both;padding:10px;margin:10px 0;background:#203d54;color:#fff4d7;border-radius:12px;display:flex;align-items:center;gap:10px;text-align:left;flex-wrap:wrap">
 <img data-relay-banner src="${src}" alt="${name}" style="width:30%;max-width:120px;height:auto">
 <div style="flex:1;min-width:130px;font:13px/1.45 Georgia"><strong style="color:#ffe4a0">${name}</strong><br>${total?stages[tier]+' · '+total+'/36':'Relay reward'}
 <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:2px;margin:6px 0;font:12px/1.5 Arial">${names.map((n,i)=>'<span>'+n+' '+grades[ranks[i]]+'</span>').join('')}</div>${next}</div></section>`;
}
function celebrate(records,who,root){
 const previous=tier,first=!total;
 sync(records);
 const i=friends.indexOf(who);
 const section=document.createElement('div');
 const reunion=tier>previous&&[1,6].includes(tier);
 section.innerHTML=`<p>${first?'Banner of the Six unlocked! Open Decorate → Trophies to hang it.':names[i]+' earned a new emblem stitch · Rank '+grades[ranks[i]]+'.'} ${tier>previous?stages[tier]+' unlocked!':''}</p>
 ${reunion?'<div>'+friends.map(f=>'<img style="width:16%;max-width:62px" src="assets/characters/pixel/'+f+'-pixel.png" alt="'+f+'">').join('')+'</div><p>“Six little travelers, one mountain. Let’s hang this where we can all see it!” — Pip</p>':''}${preview()}`;
 root.appendChild(section);
}
window.egRelayBanner={sync,preview,celebrate,catalog};
})();