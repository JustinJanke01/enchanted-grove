/* Step 296 — categorized Decorate inventory interface.
   Reads the existing ownership arrays and canonical catalog on every render.
   Existing spatial decorator, placement handlers, and save formats remain authoritative. */
(function(){
 'use strict';
 const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 const assetUrl=value=>{
  if(!value)return '';
  const path=String(value).replace(/^\/+/, '').replace(/^assets\//,'');
  return 'assets/'+path;
 };
 const getLiveItems=()=>{
  const inventory=typeof groveItems!=='undefined'&&groveItems?groveItems:{};
  const canonical=window.egCanonicalDecorationById||{};
  const legacy=typeof decorCatalog!=='undefined'&&Array.isArray(decorCatalog)?decorCatalog:[];
  const market=typeof hearthsteadMarket!=='undefined'&&Array.isArray(hearthsteadMarket)?hearthsteadMarket:[];
  const ids=[...new Set([...(inventory.crafted||[]),...(inventory.stored||[]),...(inventory.placed||[])])];
  return ids.map(id=>{
   const c=canonical[id]||null;
   const d=legacy.find(x=>x.id===id)||market.find(x=>x.id===id)||null;
   const spatial=(typeof spatialDefs!=='undefined'?spatialDefs:window.spatialDefs||{})[id]||null;
   const sources=c?.sources||[];
   const recipe=!!c?.recipe||sources.some(x=>/recipe/.test(x));
   const region=c?.classification?.region||d?.region||null;
   const isMarket=!!market.find(x=>x.id===id)||sources.includes('market')||!!c?.commerce?.shopIds?.length;
   const isCrafted=recipe||(!isMarket&&((inventory.crafted||[]).includes(id)));
   const isRegional=!!region||sources.includes('legacy-regional-collection')||/^(woods|meadow|brook|peaks|suncrest|blend-|gem-wonder)/.test(id);
   const source=isMarket?'Marketplace':recipe?'Recipe / Workshop':isRegional?'Regional Collection':'Hearthstead Collection';
   const kind=c?.classification?.kind||d?.kind||d?.type||spatial?.type||'other';
   const name=c?.name||d?.name||d?.title||id;
   const art=c?.artwork?.asset||d?.asset||spatial?.asset||null;
   return {id,name,description:c?.description||d?.desc||d?.description||'',icon:c?.icon||d?.icon||'✧',asset:art,category:categoryFor(kind),source,region,kind,spatial:!!spatial,stored:(inventory.stored||[]).includes(id),placed:(inventory.placed||[]).includes(id),crafted:(inventory.crafted||[]).includes(id)&&!isMarket};
  });
 };
 function categoryFor(value){
  const kind=String(value||'').toLowerCase();
  if(/seat|chair|sofa|bench|stool|daybed/.test(kind))return 'Seating';
  if(/table|desk|workspace/.test(kind))return 'Tables & Workspaces';
  if(/storage|cabinet|bookcase|shelf|wardrobe|armoire|case|chest|storycase/.test(kind))return 'Cabinets & Storage';
  if(/light|lamp|lantern|sconce|chandelier/.test(kind))return 'Lighting';
  if(/rug|carpet|mat|textile/.test(kind))return 'Rugs & Textiles';
  if(/wall|mirror|art|picture|wreath|chime|screen|hanging/.test(kind))return 'Wall & Hanging';
  if(/plant|garden|fountain|planter|arch/.test(kind))return 'Garden';
  if(/decoration|decor|magical|accent|keepsake/.test(kind))return 'Decorations & Accents';
  return 'Other Furnishings';
 }
 const styles=`
 .eg-decor-hub{color:var(--text,#3f4938);padding:4px 0 20px}
 .eg-decor-toolbar{display:flex;gap:9px;align-items:center;flex-wrap:wrap;margin:0 0 14px}
 .eg-decor-search{flex:1 1 190px;min-width:0;border:1px solid #dfe3d4;border-radius:10px;padding:10px 12px;background:#fffdf8;color:#4c5943;font:inherit}
 .eg-decor-filter{display:flex;gap:7px;flex-wrap:wrap;margin:0 0 15px}
 .eg-decor-filter button{border:1px solid #dfe3d4;border-radius:999px;padding:7px 11px;background:#fffdf8;color:#65705a;font-size:11px;font-weight:700;cursor:pointer}
 .eg-decor-filter button.active{background:#eaf0e2;border-color:#8b9c78;color:#45583e}
 .eg-decor-summary{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 16px}
 .eg-decor-summary span{padding:7px 10px;border-radius:9px;background:#f1f3e9;color:#66715a;font-size:11px}
 .eg-decor-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(165px,1fr));gap:12px}
 .eg-decor-card{display:flex;flex-direction:column;min-width:0;overflow:hidden;border:1px solid #e4e2d8;border-radius:13px;background:#fffdf8}
 .eg-decor-art{height:124px;display:flex;align-items:center;justify-content:center;padding:9px;background:radial-gradient(ellipse at center,#f5f1e5,#ebe9dc)}
 .eg-decor-art img{width:100%;height:100%;object-fit:contain}
 .eg-decor-art span{font-size:40px}
 .eg-decor-copy{padding:10px 11px 5px;flex:1}
 .eg-decor-copy h4{margin:0 0 5px;font:700 14px Georgia,serif;color:#4b5b42}
 .eg-decor-copy p{margin:0;color:#777c6e;font-size:10px;line-height:1.45}
 .eg-decor-meta{display:flex;gap:5px;flex-wrap:wrap;padding:7px 11px 0}
 .eg-decor-meta span{font-size:9px;color:#7b806f;background:#f1f1e9;border-radius:999px;padding:4px 6px}
 .eg-decor-actions{padding:9px 11px 11px}
 .eg-decor-actions button{width:100%;border:0;border-radius:8px;padding:8px;background:#71835e;color:white;font-weight:700;font-size:10px;cursor:pointer}
 .eg-decor-actions button.secondary{background:#eef0e7;color:#5c684f}
 .eg-decor-empty{padding:24px 16px;text-align:center;border-radius:13px;background:#f6f4eb;color:#777d6c;font-size:12px}
 @media(max-width:520px){.eg-decor-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.eg-decor-art{height:105px}.eg-decor-copy{padding:9px}.eg-decor-copy h4{font-size:12px}}
 `;
 if(!document.getElementById('eg-decor-hub-style')){const style=document.createElement('style');style.id='eg-decor-hub-style';style.textContent=styles;document.head.appendChild(style);}
 let activeFilter='All',searchText='';
 const filters=['All','Marketplace','Crafted','Regional','Recipe / Workshop','Seating','Tables & Workspaces','Cabinets & Storage','Lighting','Rugs & Textiles','Wall & Hanging','Garden','Decorations & Accents','Other Furnishings'];
 const filtered=items=>{
  const q=searchText.trim().toLowerCase();
  return items.filter(x=>{
   const matches=activeFilter==='All'||(activeFilter==='Crafted'?x.crafted:activeFilter==='Regional'?x.source==='Regional Collection'||!!x.region:activeFilter===x.source||activeFilter===x.category);
   return matches&&(!q||[x.name,x.description,x.id,x.region,x.category,x.source].join(' ').toLowerCase().includes(q));
  });
 };
 window.egDecorateAct=function(id){
  const item=getLiveItems().find(x=>x.id===id);
  if(!item)return;
  if(item.spatial){
   if(typeof openHomeInterior==='function')openHomeInterior();
   if(typeof openSpatialDecorator==='function')openSpatialDecorator();
   else if(typeof showToast==='function')showToast('The room decorator is not available right now.');
  }else if(item.placed&&typeof storeItem==='function'){
   storeItem(id);
  }else if(item.stored&&typeof placeItem==='function'){
   placeItem(id);
  }else if(typeof showToast==='function'){
   showToast('This keepsake is already in your collection.');
  }
 };
 window.egRenderDecorateHub=function(){
  const all=getLiveItems(),shown=filtered(all);
  const count=(key)=>all.filter(x=>key==='Crafted'?x.crafted:key==='Regional'?x.source==='Regional Collection'||!!x.region:x.source===key).length;
  let html='<section class="eg-decor-hub">';
  html+='<div class="eg-decor-summary"><span>✦ '+all.length+' collected pieces</span><span>🧺 '+all.filter(x=>x.stored).length+' ready to place</span><span>🏡 '+all.filter(x=>x.placed).length+' placed in Hearthstead</span></div>';
  html+='<div class="eg-decor-toolbar"><input class="eg-decor-search" type="search" placeholder="Search your decorations…" value="'+esc(searchText)+'" oninput="egSetDecorSearch(this.value)"></div>';
  html+='<nav class="eg-decor-filter" aria-label="Filter decorations">'+filters.map(f=>'<button class="'+(activeFilter===f?'active':'')+'" onclick="egSetDecorFilter(\''+esc(f)+'\')">'+esc(f)+'</button>').join('')+'</nav>';
  if(!shown.length)html+='<div class="eg-decor-empty">No decorations match this view yet. Try another category or visit the Marketplace and Workshop to grow your collection. 🌿</div>';
  else{
   html+='<div class="eg-decor-grid">';
   shown.forEach(x=>{
    const image=x.asset?assetUrl(x.asset):'';
    const action=x.spatial?'Arrange in cottage':x.stored?'Place in Hearthstead':x.placed?'Store decoration':'In your collection';
    const disabled=!x.spatial&&!x.stored&&!x.placed;
    html+='<article class="eg-decor-card"><div class="eg-decor-art">'+(image?'<img loading="lazy" src="'+esc(image)+'" alt="'+esc(x.name)+'">':'<span>'+esc(x.icon)+'</span>')+'</div><div class="eg-decor-copy"><h4>'+esc(x.name)+'</h4><p>'+esc(x.description||'A treasured piece for your growing collection.')+'</p></div><div class="eg-decor-meta"><span>'+esc(x.source)+'</span><span>'+esc(x.category)+'</span>'+(x.region?'<span>'+esc(x.region)+'</span>':'')+'</div><div class="eg-decor-actions"><button class="'+(disabled?'secondary':'')+'" '+(disabled?'disabled':'')+' onclick="egDecorateAct(\''+esc(x.id)+'\')">'+action+'</button></div></article>';
   });
   html+='</div>';
  }
  html+='</section>';
  return html;
 };
 window.egSetDecorFilter=function(value){activeFilter=filters.includes(value)?value:'All';if(typeof window.renderWorkshop==='function')window.renderWorkshop('decorate');};
 window.egSetDecorSearch=function(value){searchText=String(value||'');const host=document.getElementById('workshopContent');if(!host)return;const cursor=host.querySelector('.eg-decor-search')?.selectionStart;host.innerHTML=window.egRenderDecorateHub();const input=host.querySelector('.eg-decor-search');if(input){input.focus();if(Number.isInteger(cursor))input.setSelectionRange(cursor,cursor);}};
 const prior=window.renderWorkshop;
 if(typeof prior==='function'&&!prior.__egDecorateHub){
  const wrapped=function(tab){if(tab==='decorate'){const host=document.getElementById('workshopContent');if(host)host.innerHTML=window.egRenderDecorateHub();return;}return prior.apply(this,arguments);};
  wrapped.__egDecorateHub=true;
  window.renderWorkshop=wrapped;
 }
 console.info('[Enchanted Grove] Categorized Decorate interface ready.',{filters:filters.length});
})();