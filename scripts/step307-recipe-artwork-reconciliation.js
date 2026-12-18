/* Recipe artwork reconciliation against verified GitHub paths.
   No recipe IDs, material costs, discovery, crafting or saved ownership changed. */
(function(){
'use strict';
const paths={"blend-woods-meadow-1":"decorations/recipes/blend-woods-meadow-1.png","blend-woods-meadow-2":"decorations/recipes/blend-woods-meadow-2.png","blend-woods-meadow-3":"decorations/recipes/blend-woods-meadow-3.png","blend-woods-meadow-4":"decorations/recipes/blend-woods-meadow-4.png","blend-woods-meadow-5":"decorations/recipes/blend-woods-meadow-5.png","blend-woods-meadow-6":"decorations/recipes/blend-woods-meadow-6.png","blend-woods-brook-1":"decorations/recipes/riverroot-side-table.png","blend-woods-brook-2":"decorations/recipes/mossfall-cascade-lamp.png","blend-woods-brook-3":"decorations/recipes/brookstone-book-nook.png","blend-woods-brook-4":"decorations/recipes/willowcurrent-rocking-chair.png","blend-woods-brook-5":"decorations/recipes/fernwater-fountain.png","blend-woods-brook-6":"decorations/recipes/pebblebark-hearth-screen.png","blend-woods-gardens-1":"decorations/recipes/sunroot-conservatory-bench.png","blend-woods-gardens-2":"decorations/recipes/golden-acorn-planter.png","blend-woods-gardens-3":"decorations/recipes/orchard-lantern-tree.png","blend-woods-gardens-4":"decorations/recipes/wildwood-potting-table.png","blend-woods-gardens-5":"decorations/recipes/bloomkeeper-wardrobe.png","blend-woods-gardens-6":"decorations/recipes/sunmoss-garden-arch.png","blend-meadow-brook-1":"decorations/recipes/dewpetal-vanity.png","blend-meadow-brook-2":"decorations/recipes/moonstream-tea-table.png","blend-meadow-brook-3":"decorations/recipes/waterlily-reading-chair.png","blend-meadow-brook-4":"decorations/recipes/pearlbloom-pendant.png","blend-meadow-brook-5":"decorations/recipes/ripplepetal-fountain.png","blend-meadow-brook-6":"decorations/recipes/lakesong-display-cabinet.png","blend-meadow-peaks-1":"decorations/recipes/frostflower-canopy-bed.png","blend-meadow-peaks-2":"decorations/recipes/snowpetal-dressing-screen.png","blend-meadow-peaks-3":"decorations/recipes/winterbell-chandelier.png","blend-meadow-peaks-4":"decorations/recipes/glacierlace-chaise.png","blend-meadow-peaks-5":"decorations/recipes/moonfrost-keepsake-cabinet.png","blend-meadow-peaks-6":"decorations/recipes/petaldrift-hearth-rug.png","blend-meadow-gardens-1":"decorations/recipes/sunpetal-conservatory-chair.png","blend-meadow-gardens-2":"decorations/recipes/buttercup-glasshouse-table.png","blend-meadow-gardens-3":"decorations/recipes/marigold-tea-hutch.png","blend-meadow-gardens-4":"decorations/recipes/honeyblossom-vanity.png","blend-meadow-gardens-5":"decorations/recipes/golden-meadow-pergola.png","blend-meadow-gardens-6":"decorations/recipes/sunrise-petal-chandelier.png","blend-brook-peaks-1":"decorations/recipes/glacierfall-fountain.png","blend-brook-peaks-2":"decorations/recipes/snowglass-display-case.png","blend-brook-peaks-3":"decorations/recipes/frostcurrent-floor-lamp.png","blend-brook-peaks-4":"decorations/recipes/riversnow-reading-nook.png","blend-brook-peaks-5":"decorations/recipes/icebrook-tea-table.png","blend-brook-peaks-6":"decorations/recipes/aurora-cascade-screen.png","blend-brook-gardens-1":"decorations/recipes/sunstream-conservatory-fountain.png","blend-brook-gardens-2":"decorations/recipes/orchardglass-dining-table.png","blend-brook-gardens-3":"decorations/recipes/riverbloom-planter-wall.png","blend-brook-gardens-4":"decorations/recipes/golden-current-lantern.png","blend-brook-gardens-5":"decorations/recipes/watergarden-daybed.png","blend-brook-gardens-6":"decorations/recipes/sunlit-ripple-mirror.png","blend-peaks-gardens-1":"decorations/recipes/solstice-crystal-chandelier.png","blend-peaks-gardens-2":"decorations/recipes/everwinter-orchard-bench.png","blend-peaks-gardens-3":"decorations/recipes/frostsun-conservatory-bed.png","blend-peaks-gardens-4":"decorations/recipes/suncrystal-display-armoire.png","blend-peaks-gardens-5":"decorations/recipes/golden-snowfall-lantern.png","blend-peaks-gardens-6":"decorations/recipes/winter-solstice-garden-arch.png","blend-woods-peaks-1":"decorations/recipes/snowmoss-fireside-chair.png","blend-woods-peaks-2":"decorations/recipes/frostroot-lantern.png","blend-woods-peaks-3":"decorations/recipes/pinecone-winter-chest.png","blend-woods-peaks-4":"decorations/recipes/evergreen-snowglobe-table.png","blend-woods-peaks-5":"decorations/recipes/hearthpine-blanket-ladder.png","blend-woods-peaks-6":"decorations/recipes/icicle-hollow-bookcase.png","gem-wonder-1":"decorations/recipes/worldroot-crystal-throne.png","gem-wonder-2":"decorations/recipes/prismatic-worldtree-lantern.png","gem-wonder-3":"decorations/recipes/evermore-starfall-fountain.png","gem-wonder-4":"decorations/recipes/fivefold-aurora-canopy-bed.png","gem-wonder-5":"decorations/recipes/heart-of-the-grove-bookcase.png","gem-wonder-6":"decorations/recipes/celestial-rootglass-mirror.png","gem-wonder-7":"decorations/recipes/worldsong-chandelier.png","gem-wonder-8":"decorations/recipes/evergold-conservatory.png","gem-wonder-9":"decorations/recipes/prismheart-grand-piano.png","gem-wonder-10":"decorations/recipes/ancient-ward-fireplace.png","gem-wonder-11":"decorations/recipes/five-realms-tapestry.png","gem-wonder-12":"decorations/recipes/worldtree-sanctuary-seat.png"};
const recipes=window.egCrossRegionRecipeCatalog||[];
const decor=typeof decorCatalog!=='undefined'?decorCatalog:[];
const defs=typeof spatialDefs!=='undefined'?spatialDefs:(window.spatialDefs||{});
function apply(){
 for(const [id,asset] of Object.entries(paths)){
  const recipe=recipes.find(x=>x.id===id);
  if(recipe)recipe.asset=asset;
  const item=decor.find(x=>x.id===id);
  if(item)item.asset=asset;
  if(defs[id])defs[id].asset=asset;
  const canonical=window.egCanonicalDecorationById?.[id];
  if(canonical?.artwork)canonical.artwork.asset=asset;
  const inventory=window.egDecorateInventoryById?.[id];
  if(inventory)inventory.artwork=asset;
 }
}
apply();
// Earlier gemstone scripts refresh their legacy basename mappings when rendering.
// Reapply the verified full paths after those refreshes.
for(const key of ['syncCraftedDecorDefs','renderSpatial','renderHomeSpatial','openSpatialDecorator']){
 const original=window[key];
 if(typeof original!=='function')continue;
 window[key]=function(){const result=original.apply(this,arguments);apply();return result;};
}
window.egRecipeArtworkReconciliation={
 paths:Object.freeze({...paths}),
 total:Object.keys(paths).length,
 regionalBlends:Object.keys(paths).filter(id=>id.startsWith('blend-')).length,
 gemstoneWonders:Object.keys(paths).filter(id=>id.startsWith('gem-')).length,
 missingFiles:0,
 note:'All referenced files exist in GitHub; visual PNG quality and live rendering require separate review.'
};
console.info('[Enchanted Grove] Recipe artwork paths reconciled.',window.egRecipeArtworkReconciliation);
})();
