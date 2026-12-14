/* Step 291 — canonical model integrity checks.
   Compares the normalized catalog with live source arrays and expected recipe totals.
   Read-only: findings are exposed for review; no game state is changed. */
(function(){
 'use strict';
 const canonical=window.egCanonicalDecorationCatalog||[];
 const byId=window.egCanonicalDecorationById||{};
 const decor=typeof decorCatalog!=='undefined'&&Array.isArray(decorCatalog)?decorCatalog:[];
 const market=typeof hearthsteadMarket!=='undefined'&&Array.isArray(hearthsteadMarket)?hearthsteadMarket:[];
 const shops=typeof artisanShops!=='undefined'&&Array.isArray(artisanShops)?artisanShops:[];
 const defs=window.spatialDefs||{};
 const cross=window.egCrossRegionRecipeCatalog||[];
 const moon=window.egMoonpetalRecipeCatalog||[];
 const ids=arr=>arr.map(x=>x.id).filter(Boolean);
 const unique=arr=>[...new Set(arr)];
 const duplicateIds=arr=>{const seen=new Set(),dupes=new Set();arr.forEach(id=>{if(seen.has(id))dupes.add(id);seen.add(id)});return [...dupes];};
 const shopRefs=shops.flatMap(shop=>(shop.stock||[]).map(id=>({shopId:shop.id,id})));
 const missingShopItems=shopRefs.filter(ref=>!byId[ref.id]);
 const sourceIds={decorCatalog:ids(decor),market:ids(market),placement:Object.keys(defs),crossRegionRecipes:ids(cross),moonpetalRecipes:ids(moon)};
 const missingFromCanonical=Object.fromEntries(Object.entries(sourceIds).map(([source,list])=>[source,unique(list.filter(id=>!byId[id]))]));
 const canonicalMissingFromMaster=canonical.filter(item=>!item.id||!item.name).map(item=>item.id||'(missing id/name)');
 const missingCore=canonical.filter(item=>!item.id||!item.name||!item.classification.kind).map(item=>item.id);
 const regional=cross.filter(x=>x.recipeLine==='regional-blend');
 const gemstone=cross.filter(x=>x.recipeLine==='gemstone-wonder');
 const missingRecipeData=canonical.filter(item=>item.recipe&&(!item.recipe.materials||!Object.keys(item.recipe.materials).length)).map(item=>item.id);
 const report={
  version:1,readOnly:true,generatedAt:new Date().toISOString(),
  totals:{canonicalItems:canonical.length,decorCatalog:decor.length,marketItems:market.length,regionalShops:shops.length,placementDefinitions:Object.keys(defs).length,crossRegionRecipes:cross.length,regionalBlendRecipes:regional.length,gemstoneWonderRecipes:gemstone.length,moonpetalRecipes:moon.length,shopStockReferences:shopRefs.length,shopItemsMissingFromCanonical:missingShopItems.length,sourceRecordsMissingFromCanonical:Object.values(missingFromCanonical).reduce((n,a)=>n+a.length,0),duplicateSourceIds:Object.values(sourceIds).reduce((n,a)=>n+duplicateIds(a).length,0)},
  expected:{regionalBlendRecipes:60,gemstoneWonderRecipes:12},
  checks:{
   recipeCounts:regional.length===60&&gemstone.length===12,
   everyShopStockItemMapped:missingShopItems.length===0,
   allSourceRecordsMapped:Object.values(missingFromCanonical).every(a=>a.length===0),
   canonicalCoreFieldsPresent:missingCore.length===0,
   recipeMaterialsPresent:missingRecipeData.length===0
  },
  issues:{missingShopItems,missingFromCanonical,duplicateSourceIds:Object.fromEntries(Object.entries(sourceIds).map(([k,v])=>[k,duplicateIds(v)])),missingCoreFields:missingCore,recipesMissingMaterials:missingRecipeData}
 };
 report.passed=Object.values(report.checks).every(Boolean);
 window.egCanonicalDecorationValidation=report;
 console.info('[Enchanted Grove] Canonical decoration integrity checks complete.',{passed:report.passed,totals:report.totals,checks:report.checks});
})();