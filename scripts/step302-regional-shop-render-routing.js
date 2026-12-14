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
  window.egRenderMarketplaceV1=null;
  try{
   window.renderWorkshop('market');
   return host.innerHTML;
  }finally{
   window.egRenderMarketplaceV1=wrapped;
  }
 };
 wrapped.__egRegionalRouting302=true;
 window.egRenderMarketplaceV1=wrapped;
 console.info('[Enchanted Grove] Regional shop rendering is separated from Hearthstead Marketplace.');
})();
