/* Step 294 — give Hearthstead its own Marketplace entrance and drawer.
   Regional artisan storefronts continue using their existing regional entry flow. */
(function(){
 'use strict';
 const drawer=()=>document.getElementById('marketplaceDrawer');
 const content=()=>document.getElementById('marketplaceContent');
 window.renderHearthsteadMarketplace=function(){
  const host=content();
  if(host&&typeof window.egRenderMarketplaceV1==='function')host.innerHTML=window.egRenderMarketplaceV1();
 };
 window.openMarketplaceShop=function(id){
  if(id!=='hearthstead'&&id!=='emporium')return;
  if(typeof activeArtisanShop!=='undefined')activeArtisanShop=id;
  window.renderHearthsteadMarketplace();
 };
 window.closeHearthsteadMarket=function(){
  drawer()?.classList.remove('open');
  document.getElementById('backdrop')?.classList.remove('open');
 };
 window.openHearthsteadMarket=function(){
  if(typeof activeArtisanShop!=='undefined')activeArtisanShop='hearthstead';
  if(typeof closePanels==='function')closePanels();
  drawer()?.classList.add('open');
  document.getElementById('backdrop')?.classList.add('open');
  window.renderHearthsteadMarketplace();
 };
 // Existing purchase logic remains the single source of truth. Refresh the
 // dedicated Marketplace after the legacy handler has updated currency/inventory.
 const priorBuy=window.buyMarketItem;
 if(typeof priorBuy==='function'&&!priorBuy.__egMarketplaceRefresh){
  const wrapped=function(id){
   const result=priorBuy.apply(this,arguments);
   if(drawer()?.classList.contains('open'))window.renderHearthsteadMarketplace();
   return result;
  };
  wrapped.__egMarketplaceRefresh=true;
  window.buyMarketItem=wrapped;
 }
})();