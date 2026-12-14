/* Step 280/281 — Hearthstead Market pilot collection.
   Keep only six standard-pilot furnishings in the central market. Regional stock,
   recipe systems, definitions, ownership, and Decorate placements remain untouched. */
(function(){
  if(window.egStep280HearthsteadMarketReset && window.egStep281HearthsteadPilot) return;
  const shop = Array.isArray(artisanShops) ? artisanShops.find(s=>s.id==='hearthstead') : null;
  if(!shop) return;
  const pilotIds = [
    'market-wardrobe-oak',
    'market-reading-bench-bloom',
    'market-bookcase-reading-nook',
    'market-tea-table-round',
    'market-vanity-flower',
    'market-pouf-petal'
  ];
  const known = new Set(Array.isArray(hearthsteadMarket) ? hearthsteadMarket.map(x=>x.id) : []);
  shop.stock = pilotIds.filter(id=>known.has(id));
  shop.tagline = 'A small, carefully curated collection while the Hearthstead furnishings are refreshed.';

  // Do not remove the rendered item grid: the six pilot pieces must remain purchasable.
  const originalRender = window.renderWorkshop;
  if(typeof originalRender === 'function'){
    window.renderWorkshop = function(tab){
      const result = originalRender.apply(this, arguments);
      if(tab === 'market' && typeof activeArtisanShop !== 'undefined' && activeArtisanShop === 'hearthstead'){
        const host = document.getElementById('workshopContent');
        if(host){
          host.querySelectorAll('.eg-hearthstead-market-refresh-note').forEach(node=>node.remove());
        }
      }
      return result;
    };
  }
  window.egStep280HearthsteadMarketReset={cleared:true,scope:'Hearthstead Market generic stock reduced to six pilot items'};
  window.egStep281HearthsteadPilot={items:shop.stock.slice(),count:shop.stock.length,preserved:['regional artisan shop stock','crafting recipes and discoveries','Gemstone Wonders','Frostfall and other regional collections','owned furnishings','stored and placed Decorate items','furniture definitions and PNG assets']};
})();
