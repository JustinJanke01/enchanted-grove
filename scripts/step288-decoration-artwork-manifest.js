/* Step 288 — artwork manifest and read-only reference audit.
   Generated from the repository's actual decoration asset directories. */
(function(){
 'use strict';
 const folders={
  "frostfall-outfitters/alpine": ["aurora-frostglass-mirror.png","snowdrift-settee.png","winterberry-canopy-bed.png","silverpine-writing-desk.png","frostwoven-rocking-chair.png","snowflake-hearth-rug.png","glacial-oak-bookshelf.png","aurora-glass-chandelier.png","winterwood-wardrobe.png","alpine-stone-fireplace.png","frosted-evergreen-planter.png","starlit-mountain-tapestry.png"],
  "frostfall-outfitters": ["alpine-stone-fireplace.png","aurora-frostglass-mirror.png","aurora-glass-chandelier.png","frosted-evergreen-planter.png","frostwoven-rocking-chair.png","glacial-oak-bookshelf.png","silverpine-writing-desk.png","snowberry-window-box.png","snowdrift-settee.png","snowflake-hearth-rug.png","starlit-mountain-tapestry.png","winterberry-canopy-bed.png","winterwood-wardrobe.png"],
  "hearthstead-marketplace": [
    "bloomkeeper-wardrobe.png",
    "brookstone-book-nook.png",
    "buttercup-glasshouse-table.png",
    "craft-furniture-bookcase.png",
    "craft-furniture-lantern.png",
    "craft-furniture-tea-table.png",
    "craft-furniture-window-bench.png",
    "dewpetal-vanity.png",
    "evergold-conservatory.png",
    "furniture-bookcase-reading-nook.png",
    "furniture-pouf-petal.png",
    "furniture-reading-bench-bloom.png",
    "furniture-tea-table-round.png",
    "furniture-vanity-flower.png",
    "furniture-wardrobe-oak.png",
    "golden-acorn-planter.png",
    "golden-current-lantern.png",
    "golden-snowfall-lantern.png",
    "hearthpine-blanket-ladder.png",
    "honeyblossom-vanity.png",
    "icicle-hollow-bookcase.png",
    "marigold-tea-hutch.png",
    "moonstream-tea-table.png",
    "orchard-lantern-tree.png",
    "orchardglass-dining-table.png",
    "pearlbloom-pendant.png",
    "pebblebark-hearth-screen.png",
    "petaldrift-hearth-rug.png",
    "regional-fernwarden-chair.png",
    "regional-petalveil-daybed.png",
    "regional-riverheart-fountain.png",
    "ripplepetal-fountain.png",
    "sunlit-ripple-mirror.png",
    "wildwood-potting-table.png",
    "willowcurrent-rocking-chair.png"
  ],
  "whispering-woods": [
    "fern-mosswood-cottage.png",
    "regional-woods-fernweave-rug.png",
    "woods-acorn-lantern.png",
    "woods-bramble-basket.png",
    "woods-elderbark-writing-desk.png",
    "woods-fernwhisper-sconce.png",
    "woods-foxglove-reading-chair.png",
    "woods-hollow-birdhouse.png",
    "woods-moonmoss-rug.png",
    "woods-moonveil-canopy-bed.png",
    "woods-mossfall-fountain.png",
    "woods-oldroot-storycase.png",
    "woods-toadstool-seat.png",
    "woods-toadstool-side-table.png"
  ],
  "moonpetal-meadow": [
    "clover-meadow-cottage.png",
    "eg209-blossom-arch.png",
    "eg209-moonflower-lantern.png",
    "eg209-mossbell-fountain.png",
    "eg209-petalwind-chimes.png",
    "eg210-blossom-arch.png",
    "eg210-moonflower-lantern.png",
    "eg210-moonpetal-fountain.png",
    "eg210-petalwind-chimes.png",
    "meadow-blossom-blanket-basket.png",
    "meadow-blossom-fountain.png",
    "meadow-butterfly-perch.png",
    "meadow-dreambloom-canopy-bed.png",
    "meadow-lavender-reading-chair.png",
    "meadow-moonflower-lantern.png",
    "meadow-moonpetal-rug.png",
    "meadow-petalwind-sconces.png",
    "meadow-sakura-side-table.png",
    "meadow-starlight-vanity.png",
    "meadow-willow-birdhouse.png",
    "meadow-wisteria-storycase.png",
    "regional-meadow-blossom-pendant.png"
  ],
  "crystalbrook": [
    "brook-bluebird-birdhouse.png",
    "brook-crystal-tier-fountain.png",
    "brook-currentweave-rug.png",
    "brook-rippleglass-lantern.png",
    "brook-rippleglass-table.png",
    "brook-riverkeeper-desk.png",
    "brook-riverstone-pouf.png",
    "brook-shellkeeper-chair.png",
    "brook-shelllight-sconces.png",
    "brook-tideveil-canopy-bed.png",
    "brook-tideweave-basket.png",
    "brook-waterfall-storycase.png",
    "waterlily-reading-chair.png"
  ],
  "suncrest-gardens": [
    "suncrest-glasshouse-storycase.png",
    "suncrest-golden-bloom-rug.png",
    "suncrest-goldpetal-lantern.png",
    "suncrest-greenhouse-daybed.png",
    "suncrest-harvest-blanket-basket.png",
    "suncrest-orchard-birdhouse.png",
    "suncrest-potting-bench.png",
    "suncrest-sunburst-wall-lantern.png",
    "suncrest-sunflower-ottoman.png",
    "suncrest-sunflower-reading-chair.png",
    "suncrest-sunmosaic-garden-table.png",
    "suncrest-sunwater-cascade-fountain.png",
    "sunstream-conservatory-fountain.png"
  ],
"archive/suncrest-gardens-variants": [
    "suncrest-glasshouse-storycase-variant-2.png",
    "suncrest-golden-bloom-rug-variant-2.png",
    "suncrest-goldpetal-lantern-variant-2.png",
    "suncrest-greenhouse-daybed-variant-2.png",
    "suncrest-harvest-blanket-basket-variant-2.png",
    "suncrest-orchard-birdhouse-variant-2.png",
    "suncrest-potting-bench-variant-2.png",
    "suncrest-sunburst-wall-lantern-variant-2.png",
    "suncrest-sunflower-ottoman-variant-2.png",
    "suncrest-sunflower-reading-chair-variant-2.png",
    "suncrest-sunmosaic-garden-table-variant-2.png",
    "suncrest-sunwater-cascade-fountain-variant-2.png"
  ],
  "archive/suncrest-gardens-recipe-originals": [
    "golden-meadow-pergola.png",
    "suncrystal-display-armoire.png",
    "sunmoss-garden-arch.png",
    "sunpetal-conservatory-chair.png",
    "sunrise-petal-chandelier.png",
    "sunroot-conservatory-bench.png",
    "sunstream-conservatory-fountain.png"
  ],
  "frostfall-peaks": [
    "aurora-cascade-screen.png",
    "evergreen-snowglobe-table.png",
    "frostcurrent-floor-lamp.png",
    "frostfall-lantern.png",
    "frostfall-tea-table.png",
    "frostfall-wind-chime.png",
    "frostfall-wingback-chair.png",
    "frostflower-canopy-bed.png",
    "frostroot-lantern.png",
    "frostsun-conservatory-bed.png",
    "glacierfall-fountain.png",
    "glacierlace-chaise.png",
    "moonfrost-keepsake-cabinet.png",
    "mossfall-cascade-lamp.png",
    "pinecone-winter-chest.png",
    "snowglass-display-case.png",
    "snowmoss-fireside-chair.png",
    "snowpetal-dressing-screen.png",
    "tansy-mountain-cottage.png",
    "winter-solstice-garden-arch.png",
    "winterbell-chandelier.png"
  ],
  "recipes": [
    "mossfall-cascade-lamp.png",
    "brookstone-book-nook.png",
    "willowcurrent-rocking-chair.png",
    "pebblebark-hearth-screen.png",
    "sunroot-conservatory-bench.png",
    "golden-acorn-planter.png",
    "orchard-lantern-tree.png",
    "wildwood-potting-table.png",
    "bloomkeeper-wardrobe.png",
    "sunmoss-garden-arch.png",
    "dewpetal-vanity.png",
    "moonstream-tea-table.png",
    "pearlbloom-pendant.png",
    "ripplepetal-fountain.png",
    "frostflower-canopy-bed.png",
    "snowpetal-dressing-screen.png",
    "winterbell-chandelier.png",
    "glacierlace-chaise.png",
    "moonfrost-keepsake-cabinet.png",
    "petaldrift-hearth-rug.png",
    "sunpetal-conservatory-chair.png",
    "buttercup-glasshouse-table.png",
    "marigold-tea-hutch.png",
    "honeyblossom-vanity.png",
    "golden-meadow-pergola.png",
    "sunrise-petal-chandelier.png",
    "glacierfall-fountain.png",
    "snowglass-display-case.png",
    "frostcurrent-floor-lamp.png",
    "aurora-cascade-screen.png",
    "orchardglass-dining-table.png",
    "golden-current-lantern.png",
    "sunlit-ripple-mirror.png",
    "frostsun-conservatory-bed.png",
    "suncrystal-display-armoire.png",
    "golden-snowfall-lantern.png",
    "winter-solstice-garden-arch.png",
    "snowmoss-fireside-chair.png",
    "frostroot-lantern.png",
    "pinecone-winter-chest.png",
    "evergreen-snowglobe-table.png",
    "hearthpine-blanket-ladder.png",
    "icicle-hollow-bookcase.png",
    "evergold-conservatory.png",
    "fernwater-fountain.png",
    "icebrook-tea-table.png",
    "lakesong-display-cabinet.png",
    "regional-brook-lavender-sconce.png",
    "riverbloom-planter-wall.png",
    "riverroot-side-table.png",
    "riversnow-reading-nook.png",
    "watergarden-daybed.png",
    "waterlily-reading-chair.png",
    "ancient-ward-fireplace.png",
    "blend-woods-meadow-1.png",
    "blend-woods-meadow-2.png",
    "blend-woods-meadow-3.png",
    "blend-woods-meadow-4.png",
    "blend-woods-meadow-5.png",
    "blend-woods-meadow-6.png",
    "celestial-rootglass-mirror.png",
    "evermore-starfall-fountain.png",
    "everwinter-orchard-bench.png",
    "five-realms-tapestry.png",
    "fivefold-aurora-canopy-bed.png",
    "heart-of-the-grove-bookcase.png",
    "prismatic-worldtree-lantern.png",
    "prismheart-grand-piano.png",
    "solstice-crystal-chandelier.png",
    "worldroot-crystal-throne.png",
    "worldsong-chandelier.png",
    "worldtree-sanctuary-seat.png"
  ]
};
 const files=Object.entries(folders).flatMap(([folder,names])=>names.map(name=>({name,path:'decorations/'+folder+'/'+name})));
 const byName={};files.forEach(file=>(byName[file.name]||(byName[file.name]=[])).push(file.path));
 const folderForId=id=>{
  if(/^market-/.test(id))return 'hearthstead-marketplace';
  if(/^woods-/.test(id))return 'whispering-woods';
  if(/^meadow-/.test(id))return 'moonpetal-meadow';
  if(/^brook-/.test(id))return 'crystalbrook';
  if(/^suncrest-/.test(id))return 'suncrest-gardens';
  if(/^peaks-/.test(id))return 'frostfall-peaks';
  if(/^blend-woods-meadow-/.test(id)||/^gem-wonder-/.test(id))return 'recipes';
  if(/^blend-woods-brook-|^blend-meadow-brook-|^blend-brook-gardens-/.test(id))return id.startsWith('blend-brook-gardens-')?'suncrest-gardens':'crystalbrook';
  if(/^blend-woods-peaks-|^blend-meadow-peaks-|^blend-brook-peaks-|^blend-peaks-gardens-/.test(id))return 'frostfall-peaks';
  if(/^blend-woods-gardens-|^blend-meadow-gardens-/.test(id))return 'suncrest-gardens';
  return null;
 };
 const catalog=window.egDecorationMasterCatalog||[];
 const checked=catalog.filter(item=>item.asset).map(item=>{
  let raw=String(item.asset);if(raw.startsWith('assets/'))raw=raw.slice(7);if(raw.startsWith('/'))raw=raw.slice(1);
  const exact=files.find(file=>file.path===raw);
  const filename=raw.split('/').pop(),candidates=byName[filename]||[];
  const expectedFolder=folderForId(item.id);
  const expected=expectedFolder?files.find(file=>file.path==='decorations/'+expectedFolder+'/'+filename):null;
  const resolved=exact||expected||(candidates.length===1?files.find(file=>file.path===candidates[0]):null);
  const status=exact?'matched':expected?'path-needs-normalizing':candidates.length===1?'path-needs-normalizing':candidates.length>1?'ambiguous-filename':'file-not-found';
  return {id:item.id,asset:item.asset,status,actualPath:resolved?.path||null,candidates,expectedPath:expected?.path||null};
 });
 const used=new Set(checked.map(row=>row.actualPath).filter(Boolean));
 const report={version:2,readOnly:true,totalFiles:files.length,filesByFolder:Object.fromEntries(Object.entries(folders).map(([k,v])=>[k,v.length])),catalogAssetsChecked:checked.length,matched:checked.filter(x=>x.status==='matched').length,pathNeedsNormalizing:checked.filter(x=>x.status==='path-needs-normalizing').length,ambiguous:checked.filter(x=>x.status==='ambiguous-filename').length,fileNotFound:checked.filter(x=>x.status==='file-not-found').length,unusedFiles:files.filter(file=>!used.has(file.path)).map(file=>file.path),rows:checked};
 window.egDecorationArtworkManifest=files;
 window.egDecorationArtworkAudit=report;
 console.info('[Enchanted Grove] Read-only artwork manifest built.',{files:report.totalFiles,checked:report.catalogAssetsChecked,matched:report.matched,needsPath:report.pathNeedsNormalizing,ambiguous:report.ambiguous,missing:report.fileNotFound});
})();