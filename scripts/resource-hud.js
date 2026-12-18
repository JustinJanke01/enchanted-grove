/* Persistent, expandable Keeper resource satchel and quest shortcut. */
(function(){
  'use strict';
  const map=document.getElementById('worldMapDrawer');
  const style=document.createElement('style');style.id='eg-global-resource-hud-style';
  style.textContent=`
    #egGlobalResourceHUD .eg-resource-chip[hidden]{display:none!important}
    #egGlobalResourceHUD .eg-hud-toggle[aria-expanded=true]{background:#dfebce}
    @media(max-width:440px){#egGlobalResourceHUD .eg-hud-toggle-label{display:none}}
    @media(max-width:340px){#egGlobalResourceHUD #egGlobalQuestLog strong{display:none}}
    .app>.topbar>.resources{visibility:hidden}
    #egGlobalResourceHUD{position:fixed;z-index:2147483000;top:max(4px,env(safe-area-inset-top));bottom:auto;left:50%;transform:translateX(-50%);width:max-content;max-width:calc(100vw - 16px);box-sizing:border-box;color:#344a36;font:700 12px Georgia,serif;isolation:isolate}
    #egGlobalResourceHUD .eg-hud-row{display:flex;align-items:center;gap:5px;padding:5px;border:1px solid #b69b62;border-radius:13px;background:linear-gradient(145deg,#fff6df,#e9e8d3);box-shadow:0 3px 12px #15251955,inset 0 1px #fffdf3;max-width:100%;box-sizing:border-box}
    #egGlobalResourceHUD button{appearance:none;min-height:36px;cursor:pointer;border:1px solid #bda56b;border-radius:9px;font:700 12px Georgia,serif}
    #egGlobalResourceHUD button:focus-visible{outline:2px solid #775d31;outline-offset:2px}
    #egGlobalResourceHUD .eg-hud-toggle{display:flex;align-items:center;gap:9px;min-width:0;background:#fffaf0;color:#36503c;padding:5px 9px;box-shadow:inset 0 1px #fff}
    #egGlobalResourceHUD .eg-hud-summary{display:flex;align-items:center;gap:3px;font:700 12px system-ui;font-variant-numeric:tabular-nums;white-space:nowrap}
    #egGlobalResourceHUD .eg-hud-summary+.eg-hud-summary{border-left:1px solid #e0d5b9;padding-left:8px}
    #egGlobalResourceHUD .eg-hud-chevron{font:700 13px system-ui;color:#637753;display:inline-block}
    #egGlobalResourceHUD #egGlobalQuestLog{display:flex;align-items:center;justify-content:center;gap:5px;padding:6px 10px;min-height:36px;background:linear-gradient(#577451,#3d583f);border-color:#81936b;color:#fff5d9;box-shadow:inset 0 1px #809473,0 1px 2px #243b2633;white-space:nowrap}
    #egGlobalResourceHUD #egGlobalQuestLog:hover{background:#526c48}
    #egGlobalResourceHUD #egGlobalQuestLog span{font-size:17px}
    #egGlobalResourceHUD .eg-hud-panel{position:absolute;top:calc(100% + 6px);left:50%;transform:translateX(-50%);width:min(350px,calc(100vw - 18px));max-height:min(55dvh,360px);overflow:auto;overscroll-behavior:contain;padding:11px;border:1px solid #b69b62;border-radius:14px;background:linear-gradient(145deg,#fff9e9,#f5efdb);box-shadow:0 6px 20px #1c34265c;box-sizing:border-box}
    #egGlobalResourceHUD .eg-hud-panel[hidden]{display:none!important}
    #egGlobalResourceHUD .eg-hud-heading{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;color:#3d5840;font:700 15px Georgia,serif}
    #egGlobalResourceHUD .eg-hud-close{min-height:30px;width:30px;padding:0;background:#e8e5d0;color:#4b5e42;font-size:18px}
    #egGlobalResourceHUD .eg-hud-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
    #egGlobalResourceHUD .eg-resource-chip{display:flex;align-items:center;gap:7px;min-width:0;padding:8px 7px;border:1px solid #e0d4b6;border-radius:9px;background:#fffdf4;font:700 12px system-ui;box-sizing:border-box}
    #egGlobalResourceHUD .eg-resource-chip .eg-hud-icon{font-size:18px;flex:0 0 auto;line-height:1}
    #egGlobalResourceHUD .eg-hud-value-group{min-width:0;display:flex;flex-direction:column;gap:2px}
    #egGlobalResourceHUD .eg-hud-label{font:600 10px system-ui;color:#687357;line-height:1.2}
    #egGlobalResourceHUD .eg-hud-value{font-variant-numeric:tabular-nums;overflow-wrap:anywhere;line-height:1.2}
    #egGlobalResourceHUD.map-docked{top:auto;bottom:max(8px,env(safe-area-inset-bottom))}
    #egGlobalResourceHUD.map-docked .eg-hud-panel{top:auto;bottom:calc(100% + 6px)}
    @media(max-width:700px){
      #egGlobalResourceHUD{top:auto;bottom:max(6px,env(safe-area-inset-bottom))}
      #egGlobalResourceHUD .eg-hud-panel{top:auto;bottom:calc(100% + 6px)}
      #egGlobalResourceHUD .eg-hud-row{gap:4px;padding:4px}
      #egGlobalResourceHUD .eg-hud-toggle{gap:6px;padding:5px 7px}
      #egGlobalResourceHUD .eg-hud-summary+.eg-hud-summary{padding-left:5px}
      #egGlobalResourceHUD .eg-hud-toggle,#egGlobalResourceHUD #egGlobalQuestLog{min-height:36px;font-size:11px}
      #egGlobalResourceHUD #egGlobalQuestLog{padding:5px 7px}
    }
    @media(max-width:350px){#egGlobalResourceHUD .eg-hud-toggle .eg-hud-toggle-label{display:none}#egGlobalResourceHUD .eg-hud-toggle{gap:5px}}
  `;document.head.appendChild(style);
  const defs=[['Acorns','🌰','Acorns'],['Moonwood','🪵','Moonwood'],['MoonpetalSilk','🌸','Moonpetal Silk'],['Riverglass','💧','Riverglass'],['Frostcrystal','❄️','Frostcrystal'],['Sunpetal','🌻','Sunpetal'],['Gemstones','💎','Gemstones']];
  const bar=document.createElement('div');bar.id='egGlobalResourceHUD';bar.setAttribute('role','group');bar.setAttribute('aria-label','Keeper resources and quest log');
  const row=document.createElement('div');row.className='eg-hud-row';
  const toggle=document.createElement('button');toggle.type='button';toggle.className='eg-hud-toggle';toggle.setAttribute('aria-controls','egResourceSatchel');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Expand resource balances');
  const mini={};
  for(const key of ['Acorns']){
    const def=defs.find(d=>d[0]===key),span=document.createElement('span');span.className='eg-hud-summary';
    const icon=document.createElement('span'),value=document.createElement('span');icon.textContent=def[1];icon.setAttribute('aria-hidden','true');value.textContent='0';span.append(icon,value);toggle.append(span);mini[key]={span,value};
  }
  const toggleLabel=document.createElement('span');toggleLabel.className='eg-hud-toggle-label';toggleLabel.textContent='Resources';
  const chevron=document.createElement('span');chevron.className='eg-hud-chevron';chevron.setAttribute('aria-hidden','true');chevron.textContent='⌄';toggle.append(toggleLabel,chevron);
  const quest=document.createElement('button');quest.type='button';quest.id='egGlobalQuestLog';quest.setAttribute('aria-label','Open Quest Log');quest.innerHTML='<span aria-hidden="true">📜</span><strong>Quest Log</strong>';
  const basket=document.createElement('button');
  basket.type='button';basket.className='eg-hud-toggle';basket.title='Berry basket';
  basket.setAttribute('aria-controls','egResourceSatchel');
  basket.innerHTML='<span aria-hidden="true">🫐</span><span class="eg-hud-summary">0</span>';
  const total=basket.lastElementChild;
  row.append(toggle,basket,quest);
  const panel=document.createElement('div');panel.id='egResourceSatchel';panel.className='eg-hud-panel';panel.hidden=true;panel.setAttribute('role','region');panel.setAttribute('aria-label','All resource balances');
  const heading=document.createElement('div');heading.className='eg-hud-heading';heading.textContent='Resource Satchel';
  const close=document.createElement('button');close.type='button';close.className='eg-hud-close';close.textContent='×';close.setAttribute('aria-label','Close resource balances');heading.append(close);
  const grid=document.createElement('div');grid.className='eg-hud-grid';
  const berries=[['Brambleberry','🫐'],['Swiftberry','🍓'],['Moonberry','🌙'],['Heartberry','❤️'],['Starberry','⭐'],['Goldenberry','🌟'],['Prismberry','🌈']];
  const chips=defs.concat(berries).map(([key,icon,label=key],index)=>{
    const chip=document.createElement('div');chip.className='eg-resource-chip';
    const symbol=document.createElement('span');symbol.className='eg-hud-icon';symbol.textContent=icon;symbol.setAttribute('aria-hidden','true');
    const group=document.createElement('span');group.className='eg-hud-value-group';
    const name=document.createElement('span');name.className='eg-hud-label';name.textContent=label;
    const value=document.createElement('span');value.className='eg-hud-value';value.textContent='0';
    group.append(name,value);chip.append(symbol,group);grid.append(chip);return {key,label,chip,value,fruit:index>=defs.length};
  });
  panel.append(heading,grid);bar.append(row,panel);document.body.append(bar);
  let fruitView=false;
  function setExpanded(open,focus=false,fruit=false){
    const previous=fruitView?basket:toggle;
    fruitView=fruit;
    panel.hidden=!open;
    toggle.setAttribute('aria-expanded',String(open&&!fruit));
    toggle.setAttribute('aria-label',(open&&!fruit?'Collapse':'Expand')+' resource balances');
    basket.setAttribute('aria-expanded',String(open&&fruit));
    const title=fruit?'Berry Basket':'Resource Satchel';
    heading.firstChild.textContent=title;
    panel.setAttribute('aria-label',title);
    close.setAttribute('aria-label','Close '+title);
    for(const c of chips)c.chip.hidden=c.fruit!==fruit;
    panel.scrollTop=0;
    const rises=bar.classList.contains('map-docked')||matchMedia('(max-width:700px)').matches;
    chevron.textContent=((open&&!fruit)!==rises)?'⌃':'⌄';
    if(focus)previous.focus();
  }
  toggle.addEventListener('click',()=>{sync();setExpanded(panel.hidden||fruitView)});
  basket.addEventListener('click',()=>{sync();setExpanded(panel.hidden||!fruitView,false,true)});
  close.addEventListener('click',()=>setExpanded(false,true));
  document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!bar.contains(e.target))setExpanded(false);});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.preventDefault();e.stopImmediatePropagation();setExpanded(false,true);}},true);
  quest.addEventListener('click',()=>{
    setExpanded(false);const drawer=document.getElementById('questDrawer');
    if(drawer?.classList.contains('open')){drawer.classList.remove('open');document.getElementById('backdrop')?.classList.remove('open');return;}
    if(typeof window.openDrawer==='function')window.openDrawer('quests');
  });
  const compact=new Intl.NumberFormat(undefined,{notation:'compact',maximumFractionDigits:1});
  function sync(){
    let sum=0;
    for(const {key,label,chip,value,fruit} of chips){
      const amount=key==='Acorns'?(typeof keeper!=='undefined'?keeper.acorns:0):(typeof egWorld!=='undefined'?egWorld.resources?.[key]:0);
      const n=Number(amount)||0;if(fruit)sum+=n;const full=n.toLocaleString('en-US');
      if(value.textContent!==full)value.textContent=full;
      if(mini[key]){
        const summary=n>9999?compact.format(n):full;
        if(mini[key].value.textContent!==summary)mini[key].value.textContent=summary;
        mini[key].span.title=label+': '+full;
        mini[key].span.setAttribute('aria-label',label+': '+full);
      }
    }
    const display=sum>9999?compact.format(sum):sum.toLocaleString('en-US');
    if(total.textContent!==display)total.textContent=display;
    const label='Berry basket, '+sum+' harvested';
    if(basket.getAttribute('aria-label')!==label)basket.setAttribute('aria-label',label);
  }
  let scheduled=0;
  function measure(){
    if(!map?.classList.contains('open'))return;
    const height=Math.ceil(map.getBoundingClientRect().bottom-row.getBoundingClientRect().top+8);
    if(height>0&&height<180){const v=height+'px';if(map.style.getPropertyValue('--eg-map-hud-space')!==v)map.style.setProperty('--eg-map-hud-space',v);}
  }
  function schedule(){cancelAnimationFrame(scheduled);scheduled=requestAnimationFrame(measure);}
  function mode(){
    const opened=!!map?.classList.contains('open');
    if(bar.classList.contains('map-docked')!==opened){bar.classList.toggle('map-docked',opened);setExpanded(false);}
    schedule();
  }
  if(map)new MutationObserver(mode).observe(map,{attributes:true,attributeFilter:['class']});
  if(typeof ResizeObserver!=='undefined')new ResizeObserver(schedule).observe(row);
  window.addEventListener('resize',()=>{setExpanded(!panel.hidden,false,fruitView);schedule();});
  sync();mode();setExpanded(false);setInterval(sync,250);
})();
