/* Step 302 — keep regional artisan storefronts separate from Hearthstead Marketplace.
   The canonical Marketplace renderer is intentionally limited to Hearthstead and the
   Curiosity Emporium. When the shared Workshop drawer is showing a regional shop,
   delegate to the established regional renderer instead of falling back to Hearthstead. */
(function(){
 'use strict';
 const canonical=window.egRenderMarketplaceV1;
 if(typeof canonical!=='function'||canonical.__egRegionalRouting302)return;
 const wrapped=function(){
  const shop=typeof artisanShops!=='undefined'
   ? artisanShops.find(x=>x.id===activeArtisanShop) : null;
  const regional=!!(shop&&shop.region&&shop.id!=='hearthstead'&&shop.id!=='emporium');
  if(!regional)return canonical.apply(this,arguments);
  const host=document.getElementById('workshopContent');
  if(!host||typeof window.renderWorkshop!=='function')return canonical.apply(this,arguments);
  // renderWorkshop's legacy market branch already handles regional stock,
  // regional currency, unlocks, and purchases. Temporarily bypass only the
  // Hearthstead-specific projection to let that established branch render.
  // Preserve later renderers, including Hearthstead's four furniture tiers.
  const previousRenderer=window.egRenderMarketplaceV1;
  window.egRenderMarketplaceV1=null;
  try{
   window.renderWorkshop('market');
   return host.innerHTML;
  }finally{
   window.egRenderMarketplaceV1=previousRenderer;
  }
 };
 wrapped.__egRegionalRouting302=true;
 window.egRenderMarketplaceV1=wrapped;
 console.info('[Enchanted Grove] Regional shop rendering is separated from Hearthstead Marketplace.');
})();

/* Hearthstead Level 1 artwork activation.
   Keep the original marketplace records and saved ownership intact.
   Only the eleven approved, assigned files are exposed in Hearthstead;
   the unassigned floor-lamp concept stays in the artwork folder. */
(function(){
 'use strict';
 const folder='decorations/hearthstead-market/level-1-hearthside-basics/';
 const files={
  'market-sofa-fern':'furniture-sofa.png',
  'market-chair-meadow':'furniture-chair.png',
  'market-chair-rose':'furniture-chair-rose-distinct.png',
  'market-table-walnut':'furniture-side-table.png',
  'market-pendant-acorn':'furniture-pendant.png',
  'market-bookcase-fern':'furniture-bookcase.png',
  'market-sofa-cream':'furniture-sofa-cream-distinct.png',
  'market-table-oak':'furniture-side-table-oak-distinct.png',
  'market-floorlamp-willow':'furniture-floor-lamp.png',
  'market-dining-table-rosewood':'furniture-dining-table-rosewood.png',
  'market-pendant-leafglass':'furniture-pendant-leafglass.png'
 };
 const starterPrices={
  'market-table-walnut':15,
  'market-pendant-acorn':20,
  'market-table-oak':20,
  'market-chair-meadow':25,
  'market-chair-rose':30,
  'market-floorlamp-willow':30,
  'market-pendant-leafglass':35,
  'market-bookcase-fern':40,
  'market-sofa-cream':45,
  'market-sofa-fern':50,
  'market-dining-table-rosewood':60
 };
 const ids=Object.keys(files);
 const market=typeof hearthsteadMarket!=='undefined'?hearthsteadMarket:[];
 const decor=typeof decorCatalog!=='undefined'?decorCatalog:[];
 const spatial=typeof spatialDefs!=='undefined'?spatialDefs:(window.spatialDefs||{});
 // Twelfth starter piece: distinct artwork and ID so the existing Willowwick
 // floor lamp keeps its saved ownership and placement identity.
 const extra={
  id:'market-floorlamp-hearthglow',
  name:'Hearthglow Floor Lamp',
  desc:'A simple, welcoming standing lamp for a cozy cottage corner.',
  asset:folder+'unassigned-floor-lamp-concept.png',
  type:'floorlamp',w:1.4,h:3.7,acorns:35,icon:'🪔'
 };
 if(!market.some(item=>item.id===extra.id))market.push({...extra});
 if(!spatial[extra.id])spatial[extra.id]={
  name:extra.name,asset:extra.asset,type:extra.type,w:extra.w,h:extra.h,x:50,y:66
 };

 ids.forEach(id=>{
  const asset=folder+files[id];
  const record=market.find(item=>item.id===id);
  if(record){record.asset=asset;record.acorns=starterPrices[id];}
  const decoration=decor.find(item=>item.id===id);
  if(decoration)decoration.asset=asset;
  if(spatial[id])spatial[id].asset=asset;
  const canonical=window.egCanonicalDecorationById?.[id];
  if(canonical?.artwork)canonical.artwork.asset=asset;
  const inventory=window.egDecorateInventoryById?.[id];
  if(inventory)inventory.artwork=asset;
 });
 const hearth=typeof artisanShops!=='undefined'?artisanShops.find(shop=>shop.id==='hearthstead'):null;
 if(hearth)hearth.stock=[...ids,extra.id].filter(id=>market.some(item=>item.id===id));
 const projection=window.egMarketplaceCatalogByShop?.hearthstead;
 if(projection){
  projection.stockIds=[...(hearth?.stock||[])];
  const old=projection.products||[];
  projection.products=projection.stockIds.map((id,index)=>{
   const record=market.find(item=>item.id===id);
   if(!record)return null;
   const existing=old.find(item=>item.id===id);
   return {
    ...(existing||{}),
    id,position:index,sourceItem:record,
    name:record.name,description:record.desc,
    artwork:record.asset,acornPrice:record.acorns,
    available:true
   };
  }).filter(Boolean);
  projection.products.forEach((item,index)=>{
   item.position=index;
   item.artwork=item.id===extra.id?extra.asset:folder+files[item.id];
   item.acornPrice=item.id===extra.id?extra.acorns:starterPrices[item.id];
   if(item.canonicalItem?.artwork)item.canonicalItem.artwork.asset=item.artwork;
  });
 }
 window.egHearthsteadLevel1Activation={
  folder:'assets/'+folder,
  activeIds:[...(hearth?.stock||[])],
  addedTwelfthItem:extra.id,
  oldArtworkRetained:true
 };
 console.info('[Enchanted Grove] Hearthstead Level 1 artwork connected.',window.egHearthsteadLevel1Activation);
})();
