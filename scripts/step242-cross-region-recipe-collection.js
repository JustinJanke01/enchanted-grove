/* Step 242 — 60 cross-region decoration recipes and 12 rare gemstone wonders. */
(function(){
  'use strict';
  const KEY='enchantedGroveKnownRecipesV1';
  const resourceInfo={
    Moonwood:{label:'Moonwood',icon:'🪵'}, MoonpetalSilk:{label:'Moonpetal Silk',icon:'🌸'},
    Riverglass:{label:'Riverglass',icon:'💧'}, Frostcrystal:{label:'Frostcrystal',icon:'❄️'},
    Sunpetal:{label:'Sunpetal',icon:'🌻'}, Sticks:{label:'Sticks',icon:'🪾'}, Gemstones:{label:'Gemstones',icon:'💎'}
  };
  const regions=[
    {id:'woods',name:'Whispering Woods',resource:'Moonwood',icon:'🌲'},
    {id:'meadow',name:'Moonpetal Meadow',resource:'MoonpetalSilk',icon:'🌸'},
    {id:'brook',name:'Crystalbrook',resource:'Riverglass',icon:'💧'},
    {id:'peaks',name:'Frostfall Peaks',resource:'Frostcrystal',icon:'❄️'},
    {id:'gardens',name:'Suncrest Gardens',resource:'Sunpetal',icon:'🌻'}
  ];
  const pairs=[
    ['woods','meadow',[
      ['Mossblossom Reading Chair','🪑','A carved woodland chair softened with moonpetal cushions.','chair'],
      ['Wisteria Storycase','📚','A living bookcase where wisteria winds through oldroot shelves.','bookcase'],
      ['Mooncap Glow Lantern','🏮','A mushroom-capped lantern with a warm petal-glass glow.','lamp'],
      ['Bramblepetal Garden Bench','🌿','A woven bench where woodland vines meet meadow blossoms.','bench'],
      ['Butterfly Canopy Bed','🛏️','A leafy canopy bed embroidered with tiny moonpetal wings.','bed'],
      ['Blossomroot Birdbath','⛲','A little stone basin ringed with moss and flowering roots.','garden']]],
    ['woods','brook',[
      ['Riverroot Side Table','🪵','A polished rootwood table with a clear rippleglass inset.','table'],
      ['Mossfall Cascade Lamp','💡','A lantern whose glass shade catches the shimmer of a tiny waterfall.','lamp'],
      ['Brookstone Book Nook','📖','A hollow-root reading shelf with smooth riverstone details.','bookcase'],
      ['Willowcurrent Rocking Chair','🪑','A curved woodland rocker with cool blue woven cushions.','chair'],
      ['Fernwater Fountain','⛲','A mossy fountain with a gentle riverglass cascade.','garden'],
      ['Pebblebark Hearth Screen','🔥','A carved wooden screen set with polished brook stones.','accent']]],
    ['woods','peaks',[
      ['Snowmoss Fireside Chair','🪑','A deep woodland chair with a snow-soft wool throw.','chair'],
      ['Frostroot Lantern','🏮','A root-carved lantern holding a cool crystal flame.','lamp'],
      ['Pinecone Winter Chest','🧰','A sturdy keepsake chest trimmed with frost and pinecones.','cabinet'],
      ['Evergreen Snowglobe Table','🪵','A stump table holding a tiny snowbound evergreen scene.','table'],
      ['Hearthpine Blanket Ladder','🧣','A branchwood ladder for thick winter blankets.','accent'],
      ['Icicle Hollow Bookcase','📚','A mossy storycase edged with delicate ice crystals.','bookcase']]],
    ['woods','gardens',[
      ['Sunroot Conservatory Bench','🌼','A carved root bench brightened with golden garden blooms.','bench'],
      ['Golden Acorn Planter','🪴','A large acorn-shaped planter overflowing with suncrest leaves.','plant'],
      ['Orchard Lantern Tree','🏮','A little tree-form lamp with warm golden flowerlight.','lamp'],
      ['Wildwood Potting Table','🌱','A practical potting table with leafy drawers and sunpetal trim.','table'],
      ['Bloomkeeper Wardrobe','🚪','A tall carved wardrobe decorated with climbing orchard vines.','wardrobe'],
      ['Sunmoss Garden Arch','🌿','A woodland arch woven with golden flowers and soft moss.','garden']]],
    ['meadow','brook',[
      ['Dewpetal Vanity','🪞','A flower-framed vanity with a rippleglass mirror.','vanity'],
      ['Moonstream Tea Table','🫖','A petal-shaped table with a cool flowing-glass surface.','table'],
      ['Waterlily Reading Chair','🪑','A soft floral chair with river-blue embroidered cushions.','chair'],
      ['Pearlbloom Pendant','💡','A hanging blossom lamp with a luminous riverglass core.','ceiling'],
      ['Ripplepetal Fountain','⛲','A tiered flower fountain with clear cascading water.','garden'],
      ['Lakesong Display Cabinet','🗄️','A curved glass cabinet for treasured meadow finds.','cabinet']]],
    ['meadow','peaks',[
      ['Frostflower Canopy Bed','🛏️','A dreamy flower canopy edged with delicate frostwork.','bed'],
      ['Snowpetal Dressing Screen','🪷','A folding screen with embroidered petals and icy filigree.','accent'],
      ['Winterbell Chandelier','✨','A cluster of pale blossoms with tiny crystal bells.','ceiling'],
      ['Glacierlace Chaise','🛋️','A graceful chaise with quilted petal fabric and winter trim.','sofa'],
      ['Moonfrost Keepsake Cabinet','🗄️','A lavender cabinet with crystalline floral inlays.','cabinet'],
      ['Petaldrift Hearth Rug','🧶','A plush rug woven with snowflakes and meadow flowers.','rug']]],
    ['meadow','gardens',[
      ['Sunpetal Conservatory Chair','🪑','A flower-backed chair with golden orchard upholstery.','chair'],
      ['Buttercup Glasshouse Table','🌼','A bright glass-topped table framed with curling vines.','table'],
      ['Marigold Tea Hutch','🫖','A delicate hutch for floral china and garden teas.','cabinet'],
      ['Honeyblossom Vanity','🪞','A sunburst mirror above a flower-carved dressing table.','vanity'],
      ['Golden Meadow Pergola','🌿','A graceful pergola draped in blossoms and warm greenery.','garden'],
      ['Sunrise Petal Chandelier','✨','A radiant flower chandelier with layered golden petals.','ceiling']]],
    ['brook','peaks',[
      ['Glacierfall Fountain','⛲','A sculpted water feature where clear water meets blue ice.','garden'],
      ['Snowglass Display Case','🗄️','A crystalline cabinet with river-polished edges.','cabinet'],
      ['Frostcurrent Floor Lamp','💡','A tall lamp with a flowing glass column and icy glow.','floorlamp'],
      ['Riversnow Reading Nook','📚','A cozy reading seat framed by water-smoothed stone.','chair'],
      ['Icebrook Tea Table','🫖','A sturdy stone table with a frozen rippleglass top.','table'],
      ['Aurora Cascade Screen','🌌','A decorative screen with shimmering water-and-ice panels.','accent']]],
    ['brook','gardens',[
      ['Sunstream Conservatory Fountain','⛲','A bright fountain with golden flowers and clear water.','garden'],
      ['Orchardglass Dining Table','🍐','A polished dining table with a sunlit glass inlay.','table'],
      ['Riverbloom Planter Wall','🪴','A tiered planter display fed by a tiny water channel.','plant'],
      ['Golden Current Lantern','🏮','A warm lantern with a flowing riverglass core.','lamp'],
      ['Watergarden Daybed','🛏️','A leafy daybed with cool blue cushions and golden trim.','bed'],
      ['Sunlit Ripple Mirror','🪞','A round mirror framed with flowers and polished glass.','vanity']]],
    ['peaks','gardens',[
      ['Solstice Crystal Chandelier','✨','A radiant crystal chandelier warmed by golden petals.','ceiling'],
      ['Everwinter Orchard Bench','🪑','A snow-dusted garden bench with sunny floral cushions.','bench'],
      ['Frostsun Conservatory Bed','🛏️','A grand canopy bed with icy carvings and golden linens.','bed'],
      ['Suncrystal Display Armoire','🚪','A tall armoire with crystalline panels and orchard carvings.','wardrobe'],
      ['Golden Snowfall Lantern','🏮','A lantern that glows like sunlight through falling snow.','lamp'],
      ['Winter Solstice Garden Arch','🌿','A statement arch woven with evergreen, crystal, and flowers.','garden']]]
  ];
  const recipes=[];
  pairs.forEach(([a,b,entries],pi)=>{
    const ra=regions.find(r=>r.id===a), rb=regions.find(r=>r.id===b);
    entries.forEach((entry,i)=>{
      const tier=i<2?'everyday':i<4?'special':'showpiece';
      const materials={};materials[ra.resource]=i<2?3+i:i<4?5+i:7+i;materials[rb.resource]=i<2?3+i:i<4?5+i:7+i;materials.Sticks=i<2?2:i<4?3:4;
      recipes.push({id:`blend-${a}-${b}-${i+1}`,name:entry[0],icon:entry[1],desc:entry[2],category:'decoration',kind:entry[3],pair:[a,b],pairName:`${ra.name} + ${rb.name}`,tier,materials,recipeLine:'regional-blend',visual:'cross-region-recipe'});
    });
  });
  const gemDefs=[
    ['Worldroot Crystal Throne','👑','A monumental throne grown around a luminous heartstone.','chair'],
    ['Prismatic Worldtree Lantern','🏮','A radiant lantern holding five intertwined regional lights.','lamp'],
    ['Evermore Starfall Fountain','⛲','A grand fountain whose waters shimmer with every region’s magic.','garden'],
    ['Fivefold Aurora Canopy Bed','🛏️','A legendary canopy woven with five elemental crystal threads.','bed'],
    ['Heart of the Grove Bookcase','📚','An ancient storycase with gemstone branches and living light.','bookcase'],
    ['Celestial Rootglass Mirror','🪞','A full-length mirror framed by roots and five brilliant gems.','vanity'],
    ['Worldsong Chandelier','✨','A spectacular chandelier resonating with all five regions.','ceiling'],
    ['Evergold Conservatory','🌿','A lavish botanical pavilion powered by the five regional elements.','garden'],
    ['Prismheart Grand Piano','🎹','A rare heirloom instrument with a glowing gemstone heart.','accent'],
    ['Ancient Ward Fireplace','🔥','A monumental hearth that carries the warmth of the whole Grove.','fireplace'],
    ['Five Realms Tapestry','🧵','An intricate woven map of the five restored regions.','wall'],
    ['Worldtree Sanctuary Seat','🌳','A legendary statement seat blessed by the living roots of Evermore.','chair']
  ];
  gemDefs.forEach((d,i)=>{
    const materials={Moonwood:5+i%4,MoonpetalSilk:5+i%4,Riverglass:5+i%4,Frostcrystal:5+i%4,Sunpetal:5+i%4,Sticks:4+i%3,Gemstones:1+Math.floor(i/3)};
    recipes.push({id:`gem-wonder-${i+1}`,name:d[0],icon:d[1],desc:d[2],category:'decoration',kind:d[3],tier:'gemstone-wonder',materials,recipeLine:'gemstone-wonder',visual:'gemstone-recipe'});
  });
  const allIds=recipes.map(x=>x.id);
  window.egCrossRegionRecipeCatalog=recipes;
  window.egCrossRegionRecipeIds=allIds;
  window.egCrossRegionPairs=pairs.map(([a,b])=>({a,b,ids:recipes.filter(x=>x.pair?.[0]===a&&x.pair?.[1]===b).map(x=>x.id)}));
  window.egGemstoneRecipeIds=recipes.filter(x=>x.recipeLine==='gemstone-wonder').map(x=>x.id);
  window.egMoonpetalAllowedRecipeIds=[...new Set([...(window.egMoonpetalAllowedRecipeIds||[]),...allIds])];
  window.egSharedRecipeIds=[...new Set([...(window.egSharedRecipeIds||[]),...allIds])];
  recipes.forEach(x=>{
    if(typeof decorCatalog!=='undefined'&&!decorCatalog.some(y=>y.id===x.id))decorCatalog.push({...x,region:null,unlockLevel:1});
    if(typeof spatialDefs!=='undefined'&&!spatialDefs[x.id])spatialDefs[x.id]={name:x.name,asset:null,type:x.kind,w:x.kind==='bed'||x.kind==='sofa'?2.2:1.5,h:x.kind==='bed'?2.0:1.4,x:50,y:65};
  });
  function readKnown(){try{const x=JSON.parse(localStorage.getItem(KEY)||'[]');return Array.isArray(x)?x:[]}catch(e){return []}}
  function writeKnown(ids){const x=[...new Set(ids)];try{localStorage.setItem(KEY,JSON.stringify(x))}catch(e){}window.egKnownRecipes=x;return x}
  window.egLearnRecipe=function(id,regionId){
    const item=recipes.find(x=>x.id===id);if(!item)return false;
    if((regionId||'meadow')!=='meadow'||(typeof keeperLevel==='function'&&keeperLevel()<5)){if(typeof showToast==='function')showToast('The Forgotten Archive is in Moonpetal Meadow and opens at Keeper Level 5.');return false;}
    const known=readKnown();if(!known.includes(id))known.push(id);writeKnown(known);
    if(typeof renderWorkshop==='function')renderWorkshop('craft');
    if(typeof showToast==='function')showToast(item.name+' recipe learned! ✨');
    return true;
  };
  function resourceCount(k){return Math.max(0,Number(window.egWorld?.resources?.[k])||0)}
  function materialCost(x){return Object.entries(x.materials).map(([key,need])=>({key,need,have:resourceCount(key),meta:resourceInfo[key]}))}
  function canCraft(x){return materialCost(x).every(m=>m.have>=m.need)}
  window.egCraftCrossRegionRecipe=function(id){
    const x=recipes.find(r=>r.id===id);if(!x||!readKnown().includes(id))return showToast('Discover this recipe in the Forgotten Archive first.');
    if(!canCraft(x)){const m=materialCost(x).find(v=>v.have<v.need);return showToast('You need '+(m.need-m.have)+' more '+m.meta.label+'.');}
    materialCost(x).forEach(m=>window.egWorld.resources[m.key]=m.have-m.need);
    groveItems.crafted=Array.isArray(groveItems.crafted)?groveItems.crafted:[];groveItems.stored=Array.isArray(groveItems.stored)?groveItems.stored:[];groveItems.craftedCounts=groveItems.craftedCounts||{};
    groveItems.crafted.push(id);groveItems.stored.push(id);groveItems.craftedCounts[id]=(Number(groveItems.craftedCounts[id])||0)+1;
    if(typeof saveItems==='function')saveItems();if(typeof egSave==='function')egSave();
    if(typeof window.refreshCraftedDecorationInventory==='function')window.refreshCraftedDecorationInventory();
    showToast(x.name+' crafted and added to Workshop Creations!');render();
  };
  let activePair='all',activeLine='regional';
  function render(){
    const host=document.getElementById('workshopContent');if(!host)return;
    const known=readKnown();const regional=recipes.filter(x=>x.recipeLine==='regional-blend');const gems=recipes.filter(x=>x.recipeLine==='gemstone-wonder');
    const available=activeLine==='regional'?(activePair==='all'?regional:regional.filter(x=>x.pair.join('-')===activePair)):gems;const filtered=available.filter(x=>known.includes(x.id));
    const mats=[...new Set(filtered.flatMap(x=>Object.keys(x.materials)))];
    const materialBar='<section class="eg-cross-materials"><b>🎒 Crafting materials</b><div>'+mats.map(k=>`<span>${resourceInfo[k].icon} ${resourceCount(k)} ${resourceInfo[k].label}</span>`).join('')+'</div></section>';
    const pairOptions=window.egCrossRegionPairs.map(p=>{const r=regions.find(x=>x.id===p.a),s=regions.find(x=>x.id===p.b);const n=p.ids.filter(id=>known.includes(id)).length;return `<button class="eg-cross-pair ${activePair===p.a+'-'+p.b?'active':''}" onclick="egCrossPair('${p.a}-${p.b}')">${r.icon} + ${s.icon}<small>${n}/6</small></button>`}).join('');
    const cards=filtered.map(x=>{const learned=known.includes(x.id),count=Number(groveItems.craftedCounts?.[x.id])||groveItems.crafted.filter(y=>y===x.id).length;const costs=materialCost(x).map(m=>`${m.meta.icon} ${m.need} ${m.meta.label}`).join(' · ');return `<article class="eg-workshop-card ${learned?'':'eg-cross-locked'}"><div class="eg-workshop-card-art">${learned?x.icon:'🔒'}</div><div class="eg-workshop-card-body"><h3>${learned?x.name:'Undiscovered recipe'}</h3><p>${learned?x.desc:(x.recipeLine==='gemstone-wonder'?'A rare gemstone design hidden in the Forgotten Archive.':'A regional design waiting to be recovered from the Forgotten Archive.')}</p><small>${learned?(x.pairName||'Five-region gemstone design'):'Find this recipe in the Archive'}</small><div class="eg-card-cost">${costs}</div><button ${!learned||!canCraft(x)?'disabled':''} onclick="egCraftCrossRegionRecipe('${x.id}')">${!learned?'Not yet discovered':canCraft(x)?'Craft decoration':'Gather materials'}${count?' · Crafted '+count:''}</button></div></article>`}).join('');
    const legacy=(window.egMoonpetalRecipeCatalog||[]).filter(x=>known.includes(x.id));
    const legacyHtml=legacy.length?'<section class="eg-legacy-recipes"><h3>Earlier Workshop Recipes</h3><p>Your previously discovered shared recipes and companion treats remain available.</p><div class="eg-workshop-card-grid">'+legacy.map(x=>{const mats=Object.entries(x.materials||{}).map(([k,v])=>(resourceInfo[k]?.icon||'📦')+' '+v+' '+(resourceInfo[k]?.label||k)).join(' · ');return '<article class="eg-workshop-card"><div class="eg-workshop-card-art">'+(x.icon||'✧')+'</div><div class="eg-workshop-card-body"><h3>'+x.name+'</h3><p>'+x.desc+'</p><div class="eg-card-cost">'+mats+'</div><button onclick="egCraftSharedRecipe(\''+x.id+'\')">Craft / make another</button></div></article>'}).join('')+'</div></section>':'';
    host.innerHTML=materialBar+'<nav class="eg-cross-lines"><button class="'+(activeLine==='regional'?'active':'')+'" onclick="egCrossLine(\'regional\')">🌿 Regional Blends <small>'+regional.filter(x=>known.includes(x.id)).length+' / 60 learned</small></button><button class="'+(activeLine==='gemstone'?'active':'')+'" onclick="egCrossLine(\'gemstone\')">💎 Gemstone Wonders <small>'+gems.filter(x=>known.includes(x.id)).length+' / 12 learned</small></button></nav>'+(activeLine==='regional'?'<div class="eg-cross-pairs"><button class="eg-cross-pair '+(activePair==='all'?'active':'')+'" onclick="egCrossPair(\'all\')">All pairs<small>'+regional.filter(x=>known.includes(x.id)).length+'/60</small></button>'+pairOptions+'</div>':'<div class="eg-zone-intro">These exceptional decorations combine all five regional materials, Sticks, and rare Gemstones earned through monthly cleaning quests after cottage expansions are complete.</div>')+'<div class="quest-section-title"><span>'+(activeLine==='regional'?'Discovered two-region decorations':'Discovered gemstone wonders')+'</span><span class="quest-count">'+filtered.length+' / '+available.length+' learned</span></div>'+(filtered.length?'<div class="eg-workshop-card-grid">'+cards+'</div>':'<div class="eg-workshop-empty">'+(activeLine==='regional'?'No regional blend recipes discovered here yet. Visit Clover at the Forgotten Archive to uncover one.':'No Gemstone Wonders discovered yet. Visit Clover at the Forgotten Archive to uncover one.')+'</div>')+legacyHtml;
  }
  window.egCrossPair=function(k){activePair=k;render()};window.egCrossLine=function(k){activeLine=k==='gemstone'?'gemstone':'regional';activePair='all';render()};
  const oldRender=window.renderWorkshop;window.renderWorkshop=function(tab){if(tab==='craft'){render();return}return oldRender.apply(this,arguments)};
  const oldSelect=window.selectWorkshopTab; if(typeof oldSelect==='function')window.selectWorkshopTab=function(tab){if(tab==='craft'){document.getElementById('workshopTitle').textContent='The Workshop';document.getElementById('workshopIntro').textContent='Discover forgotten designs and craft decorations from materials gathered across the Grove.';document.getElementById('workshopDrawer')?.classList.add('open');render();return}return oldSelect.apply(this,arguments)};
  const style=document.createElement('style');style.id='step242-cross-region-workshop-style';style.textContent=`.eg-cross-materials{padding:12px;border:1px solid #d9d0ba;border-radius:12px;background:#f7f4e9;margin-bottom:12px}.eg-cross-materials>b{font:700 12px Georgia;color:#526345}.eg-cross-materials>div{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}.eg-cross-materials span{font:10px Arial;background:#fffdf6;border:1px solid #e3dccb;border-radius:20px;padding:5px 8px;color:#655f50}.eg-cross-lines{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}.eg-cross-lines button,.eg-cross-pair{border:1px solid #d9d0ba;background:#f7f3e8;color:#536148;border-radius:11px;padding:9px 7px;font:700 11px Georgia}.eg-cross-lines button.active,.eg-cross-pair.active{background:#e7eddc;border-color:#91a17e}.eg-cross-lines small,.eg-cross-pair small{display:block;font:10px Arial;margin-top:4px;color:#7c7867}.eg-cross-pairs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:10px 0}.eg-legacy-recipes{margin-top:18px;padding-top:12px;border-top:1px solid #ded6c4}.eg-legacy-recipes h3{font:700 15px Georgia;color:#536148;margin:0 0 4px}.eg-legacy-recipes>p{font:11px Arial;color:#77715f;margin:0 0 8px}.eg-cross-locked{opacity:.82}.eg-cross-locked .eg-workshop-card-art{filter:grayscale(.4)}.eg-workshop-empty{padding:22px 14px;text-align:center;border:1px dashed #cfc6b2;border-radius:12px;background:#fbf8ef;color:#77715f;font:12px/1.5 Georgia}@media(max-width:390px){.eg-cross-pairs{grid-template-columns:repeat(2,minmax(0,1fr))}}`;document.head.appendChild(style);
  window.egCrossRegionRecipeStatus={regionalRecipes:60,gemstoneRecipes:12,total:72,archive:'Forgotten Archive · Moonpetal Meadow',workshop:'Hearthstead Crafting Workshop'};
  // Existing Archive event handler reads these IDs from the live recipe/decor catalogs.
  if(typeof window.egRefreshSharedArchive==='function')window.egRefreshSharedArchive();
})();
