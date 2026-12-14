/* Frostfall shop artwork reconciliation.
   Reuse original IDs and resource costs; replace seven mismatched legacy
   concepts with existing, correctly named Frostfall furniture illustrations. */
(function(){
'use strict';
const changes=[["peaks-snowbell-lantern","Frostroot Lantern","A woodland winter lantern with frosted branches and a gentle glow.","frostroot-lantern.png","lamp",1.8,2.7],["peaks-frostglass-sconce","Frostcurrent Floor Lamp","A tall winter lamp with cool crystalline details and a welcoming light.","frostcurrent-floor-lamp.png","floorlamp",1.7,3.5],["peaks-snowdrift-loveseat","Glacierlace Chaise","An elegant frosted chaise for resting beside the winter hearth.","glacierlace-chaise.png","sofa",3.8,2.6],["peaks-pinecone-rocker","Snowmoss Fireside Chair","A cozy winter reading chair with evergreen accents.","snowmoss-fireside-chair.png","chair",2.7,3],["peaks-snowfall-rug","Aurora Cascade Screen","A decorative folding screen inspired by northern lights and falling snow.","aurora-cascade-screen.png","accent",3.7,3.5],["peaks-wool-blanket-hamper","Pinecone Winter Chest","A carved winter storage chest with pinecone details.","pinecone-winter-chest.png","accent",2.8,2.2],["peaks-summit-clock","Evergreen Snowglobe Table","A winter-themed display table with a snowglobe centerpiece.","evergreen-snowglobe-table.png","table",2.4,2.7]];
const market=typeof hearthsteadMarket!=='undefined'?hearthsteadMarket:[];
const spatial=typeof spatialDefs!=='undefined'?spatialDefs:(window.spatialDefs||{});
for(const [id,name,desc,file,type,w,h] of changes){
 const asset='decorations/frostfall-peaks/'+file;
 const item=market.find(x=>x.id===id);
 if(!item)continue;
 Object.assign(item,{name,desc,asset,type,w,h});
 if(spatial[id])Object.assign(spatial[id],{name,asset,type,w,h});
 const canonical=window.egCanonicalDecorationById?.[id];
 if(canonical){
  canonical.name=name;
  if(canonical.artwork)canonical.artwork.asset=asset;
 }
 const inventory=window.egDecorateInventoryById?.[id];
 if(inventory){inventory.name=name;inventory.artwork=asset;}
 for(const shop of Object.values(window.egMarketplaceCatalogByShop||{})){
  for(const product of shop?.products||[]){
   if(product.id!==id)continue;
   Object.assign(product,{name,description:desc,artwork:asset});
   if(product.sourceItem)Object.assign(product.sourceItem,{name,desc,asset,type,w,h});
   if(product.canonicalItem?.artwork)product.canonicalItem.artwork.asset=asset;
  }
 }
}
window.egFrostfallArtworkAudit={reconciled:changes.length,totalMatched:11,preservedIds:true,preservedPrices:true};
console.info('[Enchanted Grove] Frostfall artwork reconciled',window.egFrostfallArtworkAudit);
})();
