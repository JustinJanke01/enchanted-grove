/* Fix Hearthstead pilot artwork paths after the asset folder reorganization.
   The market cards, Decorate catalog, and room object definitions each keep an asset path.
   Update all three while preserving IDs, ownership, purchases, and placement data. */
(function(){
  const paths={
    'market-wardrobe-oak':'furniture-wardrobe-oak.png',
    'market-reading-bench-bloom':'furniture-reading-bench-bloom.png',
    'market-bookcase-reading-nook':'furniture-bookcase-reading-nook.png',
    'market-tea-table-round':'furniture-tea-table-round.png',
    'market-vanity-flower':'furniture-vanity-flower.png',
    'market-pouf-petal':'furniture-pouf-petal.png'
  };
  if(typeof hearthsteadMarket!=='undefined' && Array.isArray(hearthsteadMarket)){
    Object.entries(paths).forEach(([id,file])=>{
      const asset='decorations/hearthstead-marketplace/'+file;
      const item=hearthsteadMarket.find(x=>x.id===id);
      if(item) item.asset=asset;
      if(typeof decorCatalog!=='undefined' && Array.isArray(decorCatalog)){
        const decor=decorCatalog.find(x=>x.id===id);
        if(decor) decor.asset=asset;
      }
      if(typeof spatialDefs!=='undefined' && spatialDefs[id]){
        spatialDefs[id].asset=asset;
      }
    });
  }
  window.egHearthsteadPilotArtPathsFixed={count:Object.keys(paths).length,targets:['market','decorCatalog','spatialDefs'],folder:'assets/decorations/hearthstead-marketplace/'};
})();