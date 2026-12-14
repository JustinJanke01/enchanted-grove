/* Fix Hearthstead pilot artwork paths after the asset folder reorganization.
   The catalog is a top-level lexical const, not a window property.
   Catalog IDs and purchase/ownership logic remain unchanged. */
(function(){
  const paths={
    'market-wardrobe-oak':'furniture-wardrobe-oak.png',
    'market-reading-bench-bloom':'furniture-reading-bench-bloom.png',
    'market-bookcase-reading-nook':'furniture-bookcase-reading-nook.png',
    'market-tea-table-round':'furniture-tea-table-round.png',
    'market-vanity-flower':'furniture-vanity-flower.png',
    'market-pouf-petal':'furniture-pouf-petal.png'
  };
  if(typeof hearthsteadMarket==='undefined' || !Array.isArray(hearthsteadMarket)) return;
  Object.entries(paths).forEach(([id,file])=>{
    const item=hearthsteadMarket.find(x=>x.id===id);
    if(item) item.asset='decorations/hearthstead-marketplace/'+file;
  });
  window.egHearthsteadPilotArtPathsFixed={count:Object.keys(paths).length,folder:'assets/decorations/hearthstead-marketplace/'};
})();