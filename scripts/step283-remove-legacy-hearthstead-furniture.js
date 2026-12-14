/* Step 283 — remove legacy general Hearthstead furniture artwork and Decorate entries.
   Keeps the six audited pilot furnishings, all regional collections, and all recipe/crafted assets. */
(function(){
  const keepIds = new Set([
    'market-wardrobe-oak',
    'market-reading-bench-bloom',
    'market-bookcase-reading-nook',
    'market-tea-table-round',
    'market-vanity-flower',
    'market-pouf-petal'
  ]);
  const keepAssets = new Set([
    'furniture-wardrobe-oak.png',
    'furniture-reading-bench-bloom.png',
    'furniture-bookcase-reading-nook.png',
    'furniture-tea-table-round.png',
    'furniture-vanity-flower.png',
    'furniture-pouf-petal.png'
  ]);
  if (typeof spatialDefs !== 'undefined') {
    Object.keys(spatialDefs).forEach(id => {
      const def = spatialDefs[id];
      if (!def) return;
      const asset = String(def.asset || '');
      const isLegacyGeneral = asset.startsWith('furniture-') && !keepAssets.has(asset);
      const isStarterDemo = id.startsWith('hearth-');
      if ((isLegacyGeneral || isStarterDemo) && !keepIds.has(id)) delete spatialDefs[id];
    });
  }
  if (typeof hearthsteadMarket !== 'undefined' && Array.isArray(hearthsteadMarket)) {
    for (let i = hearthsteadMarket.length - 1; i >= 0; i--) {
      const item = hearthsteadMarket[i];
      const asset = String(item && item.asset || '');
      if (asset.startsWith('furniture-') && !keepAssets.has(asset) && !keepIds.has(item.id)) hearthsteadMarket.splice(i, 1);
    }
  }
  if (typeof spatialState !== 'undefined' && spatialState && Array.isArray(spatialState.items)) {
    spatialState.items = spatialState.items.filter(item => !!spatialDefs[item.id]);
    if (spatialState.selected && !spatialState.items.some(item => item.uid === spatialState.selected)) spatialState.selected = null;
    try { localStorage.setItem(SPATIAL_KEY, JSON.stringify({version:3, items:spatialState.items})); } catch (_) {}
  }
  const render = window.renderSpatial;
  if (typeof render === 'function' && !render.__step283Wrapped) {
    const wrapped = function(){
      if (typeof spatialState !== 'undefined' && Array.isArray(spatialState.items)) {
        spatialState.items = spatialState.items.filter(item => !!spatialDefs[item.id]);
      }
      return render.apply(this, arguments);
    };
    wrapped.__step283Wrapped = true;
    window.renderSpatial = wrapped;
    try { renderSpatial = wrapped; } catch (_) {}
  }
  window.egLegacyFurnitureCleanup = {step:283, keptPilotIds:Array.from(keepIds), removedFromCatalog:true};
})();
