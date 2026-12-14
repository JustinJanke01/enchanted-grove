/* Step 279 — Enchanted Grove asset standard and marketplace framing.
   Marketplace display is standardized independently of source-image whitespace:
   fixed stage, centered contain-fit, preserved aspect ratio, and safe padding. */
(function(){
  if(document.getElementById('eg-step279-asset-standard')) return;
  const style=document.createElement('style');
  style.id='eg-step279-asset-standard';
  style.textContent=`
    #workshopDrawer #workshopContent .market-card .market-art,
    .market-card .market-art{
      height:156px; min-height:156px; max-height:156px; width:100%;
      box-sizing:border-box; padding:10px; margin:0 0 10px;
      display:flex; align-items:center; justify-content:center;
      overflow:hidden; border-radius:12px; background:#f1ead7;
    }
    #workshopDrawer #workshopContent .market-card .market-art img,
    .market-card .market-art img{
      display:block; flex:0 0 auto; width:100%; height:100%;
      max-width:100%; max-height:100%; min-width:0; min-height:0;
      object-fit:contain; object-position:center center;
      aspect-ratio:auto; transform:none; filter:drop-shadow(0 4px 3px #39241430);
    }
  `;
  document.head.appendChild(style);
  window.egAssetStandard={version:1,canvas:'512x512',format:'PNG RGBA',background:'transparent',perspective:'consistent three-quarter isometric',visualBounds:{targetMaxDimension:410,safeMargin:51},marketplace:{stageHeight:156,fit:'contain',position:'center',aspectRatio:'preserved'},pilot:['furniture-wardrobe-oak.png','furniture-reading-bench-bloom.png','furniture-bookcase-reading-nook.png','furniture-tea-table-round.png','furniture-vanity-flower.png','furniture-pouf-petal.png']};
})();
