/* Step 293 — visible Marketplace v1.
   Uses the canonical shop projection for display, while retaining the established
   purchase, unlock, currency, ownership, and Curiosity Emporium functions. */
(function(){
 'use strict';
 const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
 const symbolFor=resource=>({Moonwood:'🪵',MoonpetalSilk:'🌸',Riverglass:'💧',Frostcrystal:'❄️',Sunpetal:'🌻'}[resource]||'✧');
 window.egRenderMarketplaceV1=function(){
  const allShops=typeof artisanShops!=='undefined'?artisanShops:[];
  const shops=allShops.filter(x=>x.id==='hearthstead'||x.id==='emporium');
  const shop=shops.find(x=>x.id===activeArtisanShop)||shops[0];
  if(!shop)return '<div class="empty-note">The marketplace is being prepared.</div>';
  const unlocked=typeof artisanShopUnlocked==='function'?artisanShopUnlocked(shop):true;
  const region=shop.region?(regions||[]).find(x=>x.id===shop.region):null;
  let html='<section class="eg-market-v1">';
  html+='<header class="eg-market-hero"><div><span class="eg-market-kicker">HEARTHSTEAD MARKETPLACE</span><h2>'+esc(shop.icon||'🪴')+' '+esc(shop.name)+'</h2><p>'+esc(shop.tagline||'Thoughtful treasures for your home and garden.')+'</p></div><div class="eg-market-count">'+(window.egMarketplaceCatalogByShop?.[shop.id]?.products?.length||shop.stock?.length||0)+'<small>pieces</small></div></header>';
  html+='<nav class="eg-market-shop-tabs" aria-label="Choose a shop">'+shops.map(x=>{
   const ok=typeof artisanShopUnlocked==='function'?artisanShopUnlocked(x):true;
   const active=x.id===shop.id;
   const sub=x.id==='emporium'?'Keepsakes & curiosities':x.region?(ok?'Open for visitors':'Unlock at Keeper Level '+((regions||[]).find(r=>r.id===x.region)?.unlockLevel||'?')):'All furnishings';
   return '<button class="eg-market-shop-tab '+(active?'active':'')+'" '+(!ok?'disabled':'')+' onclick="openMarketplaceShop(\''+esc(x.id)+'\')"><span>'+esc(x.icon||'🪴')+'</span><b>'+esc(x.name)+'</b><small>'+esc(sub)+'</small></button>';
  }).join('')+'</nav>';
  if(shop.id==='emporium'){
   html+=typeof renderCuriosityEmporium==='function'?renderCuriosityEmporium():'<div class="empty-note">Curiosities will appear here.</div>';
  }else if(!unlocked){
   html+='<div class="eg-market-empty">This artisan shop is waiting for you. Restore and unlock '+esc(region?.name||'the region')+' to visit.</div>';
  }else{
   const projection=window.egMarketplaceCatalogByShop?.[shop.id];
   const products=projection?.products||shop.stock.map((id,index)=>({id,position:index,sourceItem:(hearthsteadMarket||[]).find(x=>x.id===id)})).filter(x=>x.sourceItem);
   const resource=typeof regionalShopResource==='function'?regionalShopResource(shop):null;
   const balance=resource?(Number(egWorld?.resources?.[resource])||0):0;
   html+='<div class="eg-market-section-head"><div><span class="eg-market-kicker">'+(shop.region?'REGIONAL COLLECTION':'THE COTTAGE COLLECTION')+'</span><h3>'+(shop.region?'The artisan selection':'Furniture & furnishings')+'</h3></div><span>'+products.length+' pieces</span></div>';
   if(resource)html+='<div class="eg-market-wallet">Shop currency <b>'+balance+' '+esc(typeof regionalResourceLabel==='function'?regionalResourceLabel(resource):resource)+'</b><small>Shared with regional crafting</small></div>';
   html+='<div class="eg-market-grid">';
   products.forEach((entry,index)=>{
    const x=entry.sourceItem|| (hearthsteadMarket||[]).find(y=>y.id===entry.id);
    if(!x)return;
    const signature=!!shop.region&&index===shop.stock.length-1;
    const owned=typeof marketOwned==='function'&&marketOwned(x.id);
    const level=typeof regionalShopItemLevel==='function'?regionalShopItemLevel(shop,x,index):1;
    const revealed=!shop.region||(typeof regionalShopItemUnlocked==='function'?regionalShopItemUnlocked(shop,x,index):true);
    const cost=resource?(typeof regionalShopCost==='function'?regionalShopCost(x):0):(Number(x.acorns)||0);
    const afford=resource?balance>=cost:(Number(keeper?.acorns)||0)>=cost;
    const currency=resource?(typeof regionalResourceLabel==='function'?regionalResourceLabel(resource):resource):'Acorns';
    const symbol=resource?symbolFor(resource):'🌰';
    const image=x.asset?'assets/'+x.asset:'';
    html+='<article class="eg-market-card '+(signature?'signature ':'')+(!revealed?'locked':'')+'">';
    if(signature)html+='<div class="eg-market-ribbon">✧ SHOPKEEPER’S SECRET ✧</div>';
    html+='<div class="eg-market-art">'+(image?'<img loading="lazy" src="'+esc(image)+'" alt="'+esc(revealed?x.name:'A furnishing yet to be revealed')+'">':'<span>'+(esc(x.icon||'🪑'))+'</span>')+'</div>';
    html+='<div class="eg-market-card-copy"><h4>'+esc(revealed?x.name:'???')+'</h4><p>'+esc(revealed?(signature?'A special piece chosen personally by '+({woods:'Fern',meadow:'Clover',brook:'Brook',peaks:'Tansy',gardens:'Marigold'}[shop.id]||'the shopkeeper')+'. ':'')+(x.desc||x.description||'A lovely addition to your collection.'):(signature?'A treasured design will be revealed at Keeper Level 9.':'A special regional design awaits a little more experience.'))+'</p></div>';
    html+='<div class="eg-market-card-foot"><span class="eg-market-price">'+(revealed?symbol+' '+cost+' '+esc(currency):'🔒 Keeper Level '+level)+'</span><button '+(!revealed||owned||!afford?'disabled':'')+' onclick="buyMarketItem(\''+esc(x.id)+'\')">'+(!revealed?'Unlock at Level '+level:owned?'✓ In your collection':afford?'Buy furnishing':'Need more '+esc(currency))+'</button></div></article>';
   });
   html+='</div><p class="eg-market-note">More regional artisan designs are revealed as your Keeper Level grows. Purchased furnishings remain in your collection, and regional shop purchases share resources with regional crafting.</p>';
  }
  html+='</section>';
  return html;
 };
 const style=document.createElement('style');
 style.textContent=`
 .eg-market-v1{color:var(--text,#3f4938);padding:2px 0 18px}
 .eg-market-hero{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:22px 24px;border-radius:18px;background:linear-gradient(120deg,#edf1df,#f7eddb);border:1px solid #dfe4d0;margin:0 0 16px}
 .eg-market-kicker{font-size:10px;letter-spacing:1.6px;font-weight:800;color:#788465}
 .eg-market-hero h2{font:700 25px Georgia,serif;margin:7px 0;color:#46583f}
 .eg-market-hero p{margin:0;color:#6c725e;font-size:13px}
 .eg-market-count{font:700 25px Georgia,serif;color:#566b48;text-align:center;min-width:48px}
 .eg-market-count small{display:block;font:600 10px system-ui;letter-spacing:1px;text-transform:uppercase}
 .eg-market-shop-tabs{display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:8px;margin:0 0 22px}
 .eg-market-shop-tab{display:flex;flex-direction:column;align-items:flex-start;gap:4px;text-align:left;padding:11px;border:1px solid #dfe3d4;border-radius:13px;background:#fffdf8;color:#4e5b43;cursor:pointer;min-width:0}
 .eg-market-shop-tab.active{border-color:#87996f;background:#edf2e5;box-shadow:inset 0 0 0 1px #87996f}
 .eg-market-shop-tab:disabled{opacity:.48;cursor:not-allowed}
 .eg-market-shop-tab span{font-size:19px}.eg-market-shop-tab b{font:700 12px Georgia,serif}.eg-market-shop-tab small{font-size:10px;color:#818573;line-height:1.35}
 .eg-market-section-head{display:flex;justify-content:space-between;align-items:end;gap:12px;margin:8px 2px 14px}
 .eg-market-section-head h3{font:700 20px Georgia,serif;color:#4c6042;margin:4px 0 0}
 .eg-market-section-head>span{font-size:11px;color:#7a806d}
 .eg-market-wallet{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:10px 13px;margin:0 0 14px;border-radius:11px;background:#f0f3e8;font-size:12px;color:#5d684f}
 .eg-market-wallet b{color:#46583f}.eg-market-wallet small{margin-left:auto;color:#818875}
 .eg-market-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:14px}
 .eg-market-card{position:relative;display:flex;flex-direction:column;overflow:hidden;border:1px solid #e5e1d5;border-radius:15px;background:#fffdf8;min-width:0}
 .eg-market-card.signature{border-color:#c8b77f}
 .eg-market-ribbon{padding:6px 8px;text-align:center;background:#f2e8c8;color:#88713d;font-size:9px;font-weight:800;letter-spacing:1px}
 .eg-market-art{height:150px;display:flex;align-items:center;justify-content:center;background:radial-gradient(ellipse at center,#f5f1e5,#ebe9dc);padding:10px}
 .eg-market-art img{width:100%;height:100%;object-fit:contain}
 .eg-market-art span{font-size:44px}
 .eg-market-card-copy{padding:12px 13px 6px;flex:1}
 .eg-market-card h4{font:700 15px Georgia,serif;color:#4c5b42;margin:0 0 6px}
 .eg-market-card p{font-size:11px;line-height:1.5;color:#747866;margin:0}
 .eg-market-card-foot{padding:10px 13px 13px;display:flex;flex-direction:column;gap:8px}
 .eg-market-price{font-size:12px;font-weight:750;color:#79643d}
 .eg-market-card-foot button{width:100%;border:0;border-radius:9px;padding:9px 10px;background:#71835e;color:white;font-weight:700;font-size:11px;cursor:pointer}
 .eg-market-card-foot button:disabled{background:#e8e8df;color:#858777;cursor:not-allowed}
 .eg-market-card.locked .eg-market-art{filter:saturate(.55);opacity:.72}
 .eg-market-note{font-size:11px;line-height:1.5;color:#828675;margin:15px 3px 0}
 .eg-market-empty{padding:24px;text-align:center;border-radius:14px;background:#f6f3e9;color:#737865}
 @media(max-width:520px){.eg-market-hero{padding:16px}.eg-market-hero h2{font-size:21px}.eg-market-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.eg-market-art{height:115px}.eg-market-card-copy{padding:10px}.eg-market-card-foot{padding:8px 10px}.eg-market-card h4{font-size:13px}}
 `;
 document.head.appendChild(style);
 console.info('[Enchanted Grove] Marketplace display v1 ready; legacy purchase handlers retained.');
})();