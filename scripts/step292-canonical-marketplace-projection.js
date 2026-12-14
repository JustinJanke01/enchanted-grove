/* Step 292 — canonical marketplace projection.
   Builds a safe, read-only marketplace view from the canonical decoration model.
   Existing shop rendering, purchase handlers, currencies, inventory, and saved data
   remain authoritative until the replacement UI is explicitly switched over. */
(function(){
 'use strict';
 const canonical=window.egCanonicalDecorationById||{};
 const market=typeof hearthsteadMarket!=='undefined'&&Array.isArray(hearthsteadMarket)?hearthsteadMarket:[];
 const shops=typeof artisanShops!=='undefined'&&Array.isArray(artisanShops)?artisanShops:[];
 const marketById=Object.fromEntries(market.filter(x=>x&&x.id).map(x=>[x.id,x]));
 const collections=shops.map(shop=>{
  const products=(shop.stock||[]).map((id,index)=>{
   const source=marketById[id]||null;
   const item=canonical[id]||null;
   return {
    id,shopId:shop.id,shopName:shop.name||shop.id,position:index,
    signature:!!shop.region&&index===shop.stock.length-1,
    sourceItem:source,
    canonicalItem:item,
    available:!!source&&!!item,
    name:item?.name||source?.name||id,
    description:item?.description||source?.desc||source?.description||'',
    artwork:item?.artwork?.asset||source?.asset||null,
    kind:item?.classification?.kind||source?.kind||source?.type||null,
    region:item?.classification?.region||shop.region||null,
    acornPrice:source?.acorns??null,
    legacyPrice:source?.essence??null
   };
  });
  return {
   id:shop.id,name:shop.name||shop.id,icon:shop.icon||'🪴',
   tagline:shop.tagline||'',region:shop.region||null,
   stockIds:[...(shop.stock||[])],products,
   missingProducts:products.filter(x=>!x.available).map(x=>x.id)
  };
 });
 const allProducts=collections.flatMap(x=>x.products);
 const report={
  version:1,readOnly:true,generatedAt:new Date().toISOString(),
  totals:{
   shops:collections.length,
   shopListings:allProducts.length,
   mappedListings:allProducts.filter(x=>x.available).length,
   missingListings:allProducts.filter(x=>!x.available).length,
   uniqueListedItems:new Set(allProducts.map(x=>x.id)).size,
   canonicalItems:allProducts.filter(x=>x.canonicalItem).length,
   artworkAssigned:allProducts.filter(x=>!!x.artwork).length
  },
  issues:{
   missingProducts:collections.flatMap(x=>x.missingProducts.map(id=>({shopId:x.id,itemId:id}))),
   duplicateListings:allProducts.filter((x,i,a)=>a.findIndex(y=>y.id===x.id)!==i).map(x=>({shopId:x.shopId,itemId:x.id}))
  }
 };
 window.egMarketplaceCatalog=collections;
 window.egMarketplaceCatalogByShop=Object.fromEntries(collections.map(x=>[x.id,x]));
 window.egMarketplaceCatalogAudit=report;
 console.info('[Enchanted Grove] Read-only canonical marketplace projection prepared.',report.totals);
})();