/* Evolving cottage trophies derived from Mountain Games medals. */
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
const cabinetId='frostfall-champion-display',cabinetName='Champion’s Display';
const trials=['sprint','boulder','labyrinth','trek','aurora'];
const finishes=['Mountain oak','Carved oak','Silver trim','Golden lighting','Frostcrystals','Starlight','Legendary crown'];
const rankOf=(records,who,event)=>Math.max(0,Math.min(6,Math.floor(Number(records[who]?.[event])||0)));
function cabinetProgress(records){
 const scores=friends.map(who=>trials.map(event=>rankOf(records,who,event)));
 const medals=scores.map(row=>Math.min(...row));
 return {medals,cups:trials.map((_,i)=>Math.max(...scores.map(row=>row[i]))),
  tier:Math.min(...medals),unlocked:medals.some(Boolean),total:scores.flat().reduce((a,b)=>a+b,0)};
}
function cabinetArt({cups,medals,tier},still){
 const trim=tier>=2?'#d6efff':'#e6ab65';
 const gem='<path d="M0 -16L10 -4L5 10L-5 10L-10 -4Z" fill="#57b8e8" stroke="#ecffff" stroke-width="2"/><path d="M0 -16L0 6L-8 -4Z" fill="#aafffa" stroke="none"/>';
 const cupRow=cups.map((v,i)=>`<g transform="translate(${66+i*59} 188)" opacity="${v?1:.28}">
  <path d="M-15 -42Q-34 -52 -22 -30L-9 -21M15 -42Q34 -52 22 -30L9 -21" fill="none" stroke="${threads[v]}" stroke-width="5"/>
  <path d="M-17 -48H17Q18 -24 5 -18V-10L14 -6V0H-14V-6L-5 -10V-18Q-18 -25 -17 -48Z" fill="${threads[v]}" stroke="#49241e" stroke-width="2"/>
  <path d="M-16 -45H16M-11 -41Q-10 -27 -4 -25" fill="none" stroke="#fffcdd" stroke-width="3"/>
  <circle cy="-33" r="6" fill="${['#81d5a6','#cc7146','#9661c8','#5aaaca','#ffcf39'][i]}" stroke="#593634"/>
  <rect x="-19" y="-3" width="38" height="13" rx="3" fill="#75432a" stroke="#ecbc6e"/>
  ${v===6?'<path d="M-12 -50L-16 -63L-6 -57L0 -68L6 -57L16 -63L12 -50Z" fill="url(#brass)" stroke="#ffd879"/>':''}</g>`).join('');
 const medalRow=medals.map((v,i)=>`<g transform="translate(${60+i*49.5} 252)" opacity="${v?1:.26}">
  <path d="M-14 -39H14L8 0H-8Z" fill="${['#c16738','#80b55a','#ea9da9','#59bccd','#b9cdfa','#ffba45'][i]}" stroke="#482d2d" stroke-width="2"/>
  <circle r="20" fill="#37293b" stroke="${threads[v]}" stroke-width="5"/>
  <g color="${threads[v]}" fill="${threads[v]}" stroke="#392e42" transform="scale(.57)">${motifs[i]}</g></g>`).join('');
 return `<svg xmlns="http://www.w3.org/2000/svg" width="424" height="410" viewBox="0 0 424 410">
 <defs>
 <linearGradient id="oak"><stop stop-color="#6e3624"/><stop offset=".32" stop-color="#cb854b"/><stop offset=".73" stop-color="#9e552e"/><stop offset="1" stop-color="#69311f"/></linearGradient>
 <linearGradient id="brass" x2="0" y2="1"><stop stop-color="#fff2af"/><stop offset=".5" stop-color="#e5a846"/><stop offset="1" stop-color="#905124"/></linearGradient>
 <linearGradient id="warm" x2="0" y2="1"><stop stop-color="#ffbc54"/><stop offset="1" stop-color="#ffb531" stop-opacity="0"/></linearGradient></defs>
 <ellipse cx="208" cy="357" rx="200" ry="25" fill="#49281a" opacity=".18" transform="rotate(-6 208 357)"/>
 <g transform="translate(0 49) skewY(-8)" stroke="#4b251c" stroke-width="4" stroke-linejoin="round">
 <path fill="#6e3a27" d="M28 331H56L52 355H30ZM311 331H340L337 355H316ZM378 301H401V324H381Z"/>
 <path fill="#774129" d="M342 91L403 68V307L342 337Z"/><path d="M351 110L394 93V296L351 316Z" fill="#582d24" stroke="#ad7042"/>
 <path fill="url(#oak)" d="M23 91H344V336H23Z"/>
 <rect x="36" y="107" width="296" height="171" rx="6" fill="#3b2624" stroke="${trim}"/>
 ${tier>=3?'<rect x="37" y="109" width="294" height="85" fill="url(#warm)" stroke="none" opacity=".68"/>':''}
 ${cupRow}${medalRow}
 <path d="M30 200H336V212H30Z" fill="url(#oak)"/>
 <path d="M17 87L74 63H412L352 87Z" fill="#d89453"/>
 <rect x="12" y="85" width="343" height="20" rx="5" fill="url(#oak)"/>
 <path d="M355 85L412 63V81L355 105Z" fill="#824329"/>
 <path d="M46 84Q74 50 129 67Q183 19 236 67Q288 50 320 84Z" fill="url(#oak)"/>
 ${tier>=1?'<path d="M78 76Q101 58 127 77T179 67Q211 84 235 75T290 75" stroke="'+trim+'" fill="none"/>':''}
 ${[26,341].map(x=>`<g transform="translate(${x} 0)"><rect x="-9" y="104" width="18" height="219" rx="6" fill="url(#oak)"/><path d="M0 119V310" stroke="${trim}" stroke-width="3"/>${tier>=4?'<g transform="translate(0 152)">'+gem+'</g><g transform="translate(0 270)">'+gem+'</g>':''}</g>`).join('')}
 ${[43,140,237].map(x=>`<g transform="translate(${x} 283)"><rect width="89" height="36" rx="5" fill="#90502b"/><rect x="6" y="6" width="77" height="24" rx="5" fill="none" stroke="${trim}" stroke-width="2"/><circle cx="45" cy="17" r="6" fill="${trim}"/></g>`).join('')}
 <rect x="14" y="324" width="343" height="16" rx="5" fill="url(#oak)"/>
 ${tier>=4?'<g transform="translate(183 68) scale(1.6)">'+gem+'</g>':''}
 ${tier>=5?[55,109,175,225,277,330].map((x,i)=>`<path transform="translate(${x} ${i%2?137:183})" fill="#fff9bb" stroke="none" d="M0 -12L3 -3L11 0L3 3L0 12L-3 3L-11 0L-3 -3Z">${still?'':'<animate attributeName="opacity" values=".2;1;.2" dur="'+(2+i*.6)+'s" repeatCount="indefinite"/>'}</path>`).join(''):''}
 ${tier===6?`<g>${still?'':'<animateTransform attributeName="transform" type="translate" values="0 0;0 -8;0 0" dur="3s" repeatCount="indefinite"/>'}<path d="M152 34L143 0L167 13L183 -10L199 13L223 0L214 34Z" fill="url(#brass)"/><g transform="translate(183 19) scale(.8)">${gem}</g></g>`:''}
 </g></svg>`;
}
let ranks=[],tier=0,total=0,src='',display,displaySrc;
const trophyIds=[id,cabinetId];
function count(){return Number(total>0)+Number(!!display?.unlocked)}
function sync(records){
 const still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 ranks=friends.map(key=>rankOf(records,key,'relay'));
 total=ranks.reduce((a,b)=>a+b,0);
 tier=Math.min(...ranks);
 display=cabinetProgress(records);
 const uri=svg=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
 src=uri(artwork(ranks,still));
 displaySrc=uri(cabinetArt(display,still));
 if(total)spatialDefs[id]={name,type:'wall',trophy:id,asset:src,w:1.85,h:1.72,x:50,y:35};
 if(display.unlocked)spatialDefs[cabinetId]={name:cabinetName,type:'bookcase',trophy:cabinetId,asset:displaySrc,w:2.85,h:1.85,x:50,y:65};
 if(count()&&!spatialCategoryGroups.some(g=>g.id==='relay-trophies'))
  spatialCategoryGroups.push({id:'relay-trophies',label:'Trophies',types:[]});
 document.querySelectorAll('img[data-trophy]').forEach(img=>{
  const url=img.dataset.trophy===id?src:displaySrc;
  if(img.src!==url)img.src=url;
 });
}
function placed(itemId){
 const has=list=>list?.some(o=>o.id===itemId);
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
 cat.replaceChildren();
 for(const key of trophyIds){
  const d=spatialDefs[key];
  if(!d)continue;
  const used=placed(key),wall=key===id;
  const row=document.createElement('div');
  row.className='eg-heirloom-shelf-row';
  row.innerHTML=`<img data-trophy="${key}" alt="" src="${d.asset}" style="width:64px;height:88px;image-rendering:auto"><div><strong>${d.name}</strong><small>${wall?stages[tier]+' · '+total+'/36':finishes[display.tier]+' · '+display.total+'/180'}</small><small>${used?'Placed in cottage':wall?'Grand Mountain Relay':'Individual trials'}</small></div>${used?'':'<button type="button">Place</button>'}`;
  if(!used)row.querySelector('button').onclick=()=>{
   if(placed(key))return;
   const uid=key+'-'+Date.now();
   spatialState.items.push({uid,id:key,x:d.x,y:d.y,scale:1,flip:false,rot:0,layer:wall?2:3});
   spatialState.selected=uid;
   saveSpatialSilently();window.renderSpatial();
  };
  cat.appendChild(row);
 }
}
function preview(){
 const next=tier===6?'All 36 relay medals earned!':total?'All six at '+grades[tier+1]+' unlock '+stages[tier+1]+'.':'Win your first Grand Mountain Relay with any companion to hang this in your cottage.';
 return `<section style="clear:both;padding:10px;margin:10px 0;background:#203d54;color:#fff4d7;border-radius:12px;display:flex;align-items:center;gap:10px;text-align:left;flex-wrap:wrap">
 <img data-trophy="${id}" src="${src}" alt="${name}" style="width:30%;max-width:120px;height:auto">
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
function cabinetPreview(){
 const next=!display.unlocked?'Win all five individual trials at E with one companion.':display.tier===6?'All 180 individual medals earned!':'All six medals at '+grades[display.tier+1]+' unlock '+finishes[display.tier+1]+'.';
 return `<section style="padding:10px;margin:10px 0;background:#523225;color:#fff4d7;border-radius:12px;display:flex;align-items:center;gap:10px;text-align:left;flex-wrap:wrap">
 <img data-trophy="${cabinetId}" src="${displaySrc}" alt="${cabinetName}" style="width:32%;max-width:138px;height:auto">
 <div style="flex:1;min-width:130px;font:13px/1.45 Georgia"><strong style="color:#ffe4a0">${cabinetName}</strong><br>${display.unlocked?finishes[display.tier]:'Individual trials'} · ${display.total}/180
 <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:2px;margin:6px 0;font:12px/1.5 Arial">${names.map((n,i)=>'<span>'+n+' '+grades[display.medals[i]]+'</span>').join('')}</div>${next}</div>
 <details style="width:100%"><summary style="cursor:pointer">Best cups across all companions</summary>${['Windrunner','Granite','Prism','Everpine','Northern Lights'].map((n,i)=>n+' · '+grades[display.cups[i]]).join('<br>')}<p>Each hanging medal shows the highest rank that companion has won in all five trials.</p></details></section>`;
}
function individualWin(records,who,event,root){
 const before=display;
 sync(records);
 if(!display.unlocked)return;
 const i=friends.indexOf(who),j=trials.indexOf(event);
 const lines=[];
 if(!before.unlocked)lines.push('Champion’s Display unlocked! Place it in Decorate → Trophies.');
 else{
  if(display.cups[j]>before.cups[j])lines.push('Your cabinet’s cup reached rank '+grades[display.cups[j]]+'!');
  if(display.medals[i]>before.medals[i])lines.push(names[i]+' earned a rank '+grades[display.medals[i]]+' cabinet medal!');
 }
 if(display.tier>before.tier)lines.push(finishes[display.tier]+' unlocked!');
 if(!lines.length)return;
 const section=document.createElement('div');
 section.innerHTML='<p>'+lines.join(' ')+'</p>'+cabinetPreview();
 root.appendChild(section);
}
window.egRelayBanner={sync,preview:()=>preview()+cabinetPreview(),celebrate,individualWin,catalog,count};
})();