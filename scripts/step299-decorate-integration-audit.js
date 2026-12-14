/* Step 299 — read-only end-to-end audit of recipe decorations in Decorate.
   Checks the 72-recipe catalog, placement definitions, category coverage, artwork
   manifest references, ownership eligibility, and inventory projection. Never repairs
   data or writes to the player's save. */
(function(){
 'use strict';
 const recipes=Array.isArray(window.egCrossRegionRecipeCatalog)?window.egCrossRegionRecipeCatalog:[];
 const decor=typeof decorCatalog!=='undefined'&&Array.isArray(decorCatalog)?decorCatalog:[];
 const defs=typeof spatialDefs!=='undefined'?spatialDefs:(window.spatialDefs||{});
 const groups=Array.isArray(window.spatialCategoryGroups)?window.spatialCategoryGroups:[];
 const manifest=Array.isArray(window.egDecorationArtworkManifest)?window.egDecorationArtworkManifest:[];
 const inventory=typeof groveItems!=='undefined'&&groveItems?groveItems:{};
 const crafted=Array.isArray(inventory.crafted)?inventory.crafted:[];
 const stored=Array.isArray(inventory.stored)?inventory.stored:[];
 const placed=Array.isArray(inventory.placed)?inventory.placed:[];
 const projection=Array.isArray(window.egDecorateInventoryProjection)?window.egDecorateInventoryProjection:[];
 const recipeIds=new Set(recipes.map(x=>x.id));
 const decorIds=new Set(decor.map(x=>x.id));
 const manifestPaths=new Set(manifest.map(x=>String(x.path||'').replace(/^assets\\//,'').replace(/^\\.\\//,'')));
 const manifestNames=new Set(manifest.map(x=>String(x.name||x.path?.split('/').pop()||'').toLowerCase()));
 const coveredTypes=new Set(groups.flatMap(g=>Array.isArray(g.types)?g.types:[]));
 const craftedGroup=groups.find(g=>g.id==='crafted');
 const count=(arr,id)=>arr.filter(x=>x===id).length;
 const expectedType=kind=>({seating:'chair',chair:'chair',sofa:'sofa',ottoman:'ottoman',bench:'bench',table:'table',desk:'desk',lamp:'lamp',floorlamp:'floorlamp',lighting:'ceiling',ceiling:'ceiling',wall:'wall',tapestry:'wall',bookcase:'bookcase',cabinet:'cabinet',storage:'cabinet',plant:'plant',garden:'garden',fountain:'garden',bed:'bed',wardrobe:'wardrobe',vanity:'vanity',fireplace:'fireplace',rug:'rug',accent:'accent',magical:'accent'})[String(kind||'accent').toLowerCase()]||'accent';
 const categoryFor=type=>groups.filter(g=>g.id!=='crafted'&&(g.types||[]).includes(type)).map(g=>g.id);
 const rows=recipes.map(r=>{
  const d=defs[r.id],c=decor.find(x=>x.id===r.id),asset=String(d?.asset||'').replace(/^assets\\//,'').replace(/^\\.\\//,'');
  const owned=count(crafted,r.id)>0||Number(inventory.craftedCounts?.[r.id])>0;
  const storedN=count(stored,r.id),placedN=count(placed,r.id);
  const eligible=owned&&typeof window.isCraftedDecorItem==='function'?!!window.isCraftedDecorItem(r.id):(!owned?null:false);
  const p=projection.find(x=>x.id===r.id);
  return {id:r.id,line:r.recipeLine,kind:r.kind||c?.kind||null,type:d?.type||null,typeMatchesRecipe:!!d&&d.type===expectedType(r.kind||c?.kind),catalog:!!c,placement:!!d&&Number(d.w)>0&&Number(d.h)>0,
   categoryGroups:d?categoryFor(d.type):[],categoryCovered:!!d&&categoryFor(d.type).length>0,
   artworkAssigned:!!asset,artworkVerified:!!asset&&(manifestPaths.has(asset)||manifestNames.has(asset.split('/').pop().toLowerCase())),
   owned,stored:storedN,placed:placedN,craftedCount:Math.max(count(crafted,r.id),Number(inventory.craftedCounts?.[r.id])||0),
   craftedCategoryEligible:eligible,projectionPresent:!!p};
 });
 const regional=rows.filter(x=>x.line==='regional-blend'),gems=rows.filter(x=>x.line==='gemstone-wonder');
 const duplicateIds=arr=>{const seen=new Set(),dupes=new Set();arr.forEach(id=>{if(seen.has(id))dupes.add(id);seen.add(id)});return [...dupes];};
 const issues={
  wrongRecipeCounts:{regionalBlend:regional.length!==60,gemstoneWonder:gems.length!==12,total:rows.length!==72},
  duplicateRecipeIds:duplicateIds(recipes.map(x=>x.id)),
  missingCatalog:rows.filter(x=>!x.catalog).map(x=>x.id),
  missingOrInvalidPlacement:rows.filter(x=>!x.placement).map(x=>x.id),
  unsupportedCategoryTypes:rows.filter(x=>!x.categoryCovered).map(x=>({id:x.id,type:x.type})),\n  recipeTypeMismatches:rows.filter(x=>!x.typeMatchesRecipe).map(x=>({id:x.id,kind:x.kind,type:x.type})),
  missingCraftedGroup:!craftedGroup,
  missingArtworkAssignment:rows.filter(x=>!x.artworkAssigned).map(x=>x.id),
  artworkNotVerifiedInManifest:rows.filter(x=>x.artworkAssigned&&!x.artworkVerified).map(x=>({id:x.id,asset:defs[x.id]?.asset})),
  ownedRecipeNotEligibleForCraftedCategory:rows.filter(x=>x.owned&&x.craftedCategoryEligible!==true).map(x=>x.id),
  ownedRecipeMissingProjection:rows.filter(x=>x.owned&&!x.projectionPresent).map(x=>x.id),
  inventoryCountMismatch:rows.filter(x=>x.owned&&x.craftedCount<(x.stored+x.placed)).map(x=>x.id),
  duplicateOwnedRecipeIds:duplicateIds(crafted.filter(id=>recipeIds.has(id)))
 };
 const issueCount=Object.values(issues).reduce((n,v)=>n+(Array.isArray(v)?v.length:(v===true?1:0)),0);
 const report={version:1,readOnly:true,playerSaveMutated:false,generatedAt:new Date().toISOString(),
  totals:{recipes:rows.length,regionalBlend:regional.length,gemstoneWonder:gems.length,catalogEntries:rows.filter(x=>x.catalog).length,
   validPlacementDefinitions:rows.filter(x=>x.placement).length,categoryCovered:rows.filter(x=>x.categoryCovered).length,
   artworkAssigned:rows.filter(x=>x.artworkAssigned).length,artworkManifestVerified:rows.filter(x=>x.artworkVerified).length,
   ownedRecipes:rows.filter(x=>x.owned).length,ownedEligibleForCrafted:rows.filter(x=>x.craftedCategoryEligible===true).length,
   ownedProjectionRecords:rows.filter(x=>x.owned&&x.projectionPresent).length,issueCount},
  checks:{expectedRecipeSet:rows.length===72&&regional.length===60&&gems.length===12,
   allCataloged:rows.every(x=>x.catalog),allPlacementReady:rows.every(x=>x.placement),
   allTypesCovered:rows.every(x=>x.categoryCovered),recipeTypesMatch:rows.every(x=>x.typeMatchesRecipe),craftedGroupExists:!!craftedGroup,
   allArtworkAssigned:rows.every(x=>x.artworkAssigned),allOwnedVisible:rows.filter(x=>x.owned).every(x=>x.craftedCategoryEligible===true)},
  issues,items:rows};
 window.egDecorateIntegrationAudit=report;
 console.info('[Enchanted Grove] Read-only Decorate integration audit.',report.totals);
 if(issueCount)console.warn('[Enchanted Grove] Decorate integration audit found items to review.',issues);
 return report;
})();