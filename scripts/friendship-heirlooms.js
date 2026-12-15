
window.egFriendshipHeirlooms=Object.freeze([
  {
    "id": "friendship-pip-400",
    "companion": "pip",
    "threshold": 400,
    "name": "Forest Scout's Treasure Chest",
    "asset": "assets/decorations/friendship-heirlooms/pip-400.png",
    "source": "friendship",
    "artReady": false
  },
  {
    "id": "friendship-pip-600",
    "companion": "pip",
    "threshold": 600,
    "name": "Keeper's Woodland Armchair",
    "asset": "assets/decorations/friendship-heirlooms/pip-600.png",
    "source": "friendship",
    "artReady": false
  },
  {
    "id": "friendship-fern-400",
    "companion": "fern",
    "threshold": 400,
    "name": "Miniature Moss Terrarium",
    "asset": "assets/decorations/friendship-heirlooms/fern-400.png",
    "source": "friendship",
    "artReady": false
  },
  {
    "id": "friendship-fern-600",
    "companion": "fern",
    "threshold": 600,
    "name": "Enchanted Lily Pond",
    "asset": "assets/decorations/friendship-heirlooms/fern-600.png",
    "source": "friendship",
    "artReady": false
  },
  {
    "id": "friendship-clover-400",
    "companion": "clover",
    "threshold": 400,
    "name": "Pressed Meadow Flower Frame",
    "asset": "assets/decorations/friendship-heirlooms/clover-400.png",
    "source": "friendship",
    "artReady": false
  },
  {
    "id": "friendship-clover-600",
    "companion": "clover",
    "threshold": 600,
    "name": "Moonpetal Embroidery Settee",
    "asset": "assets/decorations/friendship-heirlooms/clover-600.png",
    "source": "friendship",
    "artReady": false
  },
  {
    "id": "friendship-brook-400",
    "companion": "brook",
    "threshold": 400,
    "name": "Riverglass Tabletop Fountain",
    "asset": "assets/decorations/friendship-heirlooms/brook-400.png",
    "source": "friendship",
    "artReady": false
  },
  {
    "id": "friendship-brook-600",
    "companion": "brook",
    "threshold": 600,
    "name": "Crystalbrook Reading Nook",
    "asset": "assets/decorations/friendship-heirlooms/brook-600.png",
    "source": "friendship",
    "artReady": false
  },
  {
    "id": "friendship-tansy-400",
    "companion": "tansy",
    "threshold": 400,
    "name": "Mountain Keeper's Lantern",
    "asset": "assets/decorations/friendship-heirlooms/tansy-400.png",
    "source": "friendship",
    "artReady": false
  },
  {
    "id": "friendship-tansy-600",
    "companion": "tansy",
    "threshold": 600,
    "name": "Frostfall Hearth Bench",
    "asset": "assets/decorations/friendship-heirlooms/tansy-600.png",
    "source": "friendship",
    "artReady": false
  },
  {
    "id": "friendship-marigold-400",
    "companion": "marigold",
    "threshold": 400,
    "name": "Golden Blossom Arrangement",
    "asset": "assets/decorations/friendship-heirlooms/marigold-400.png",
    "source": "friendship",
    "artReady": false
  },
  {
    "id": "friendship-marigold-600",
    "companion": "marigold",
    "threshold": 600,
    "name": "Suncrest Garden Arbor",
    "asset": "assets/decorations/friendship-heirlooms/marigold-600.png",
    "source": "friendship",
    "artReady": false
  }
].map(Object.freeze));

window.egInitFriendshipHeirloomShelf=function(){

(function(){
 const category='friendship-heirlooms';
 const sizes=[[1.5,1.3],[2.1,2.2],[1.2,1.5],[2.5,1.6],[1.2,1.5],[2.7,1.8],[1.4,1.6],[2.5,2.3],[1.1,1.7],[2.4,1.5],[1.2,1.5],[2.6,2.7]];
 function placed(id){
  if(spatialState.items.some(o=>o.id===id))return true;
  const current=window.egRoomFurnitureStorageKey?.(activeHomeRoom||'hearth');
  for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(!k||!k.startsWith('eg_spatial_room_v2_')||k===current)continue;try{if(JSON.parse(localStorage.getItem(k))?.items?.some(o=>o.id===id))return true}catch(e){}}
  return false;
 }
 window.egPlaceFriendHeirloom=function(id){
  const item=(window.egGetUnlockedFriendshipHeirlooms?.()||[]).find(x=>x.id===id);
  if(!item?.artReady||placed(id)||!spatialDefs[id])return;
  spatialState.items.push({uid:'heirloom-'+id+'-'+Date.now(),id,x:50,y:65,scale:1,flip:false,rot:0,layer:2});
  spatialState.selected=spatialState.items.at(-1).uid;saveSpatialSilently();window.renderSpatial();
 };
 function register(){
  (window.egFriendshipHeirlooms||[]).forEach((item,i)=>{if(item.artReady){const [w,h]=sizes[i];spatialDefs[item.id]={name:item.name,asset:item.asset.replace(/^assets\//,''),type:'friendship-heirloom',w,h,x:50,y:65};}});
  if(!spatialCategoryGroups.some(g=>g.id===category))spatialCategoryGroups.push({id:category,label:'Friendship Heirlooms',types:['friendship-heirloom']});
 }
 function shelf(){
  const items=window.egFriendshipHeirlooms||[],unlocked=window.egGetUnlockedFriendshipHeirlooms?.()||[],owned=new Set(unlocked.map(x=>x.id));
  const tabs=document.getElementById('spatialCategoryTabs');
  if(tabs){const tab=[...tabs.querySelectorAll('button')].find(b=>(b.getAttribute('onclick')||'').includes(category));if(tab)tab.textContent='Friendship Heirlooms ('+owned.size+')';}
  if(spatialActiveCategory!==category)return;
  const cat=document.getElementById('spatialCatalog');if(!cat)return;
  cat.replaceChildren();
  const intro=document.createElement('p');intro.textContent=owned.size+' of '+items.length+' heirlooms unlocked through friendship.';cat.append(intro);
  for(const item of items){
   const row=document.createElement('div');row.className='eg-heirloom-shelf-row';
   const img=document.createElement('img');img.src=item.artReady?item.asset:'assets/characters/pixel/'+item.companion+'-pixel.png';img.alt='';row.append(img);
   const copy=document.createElement('div'),name=document.createElement('strong'),status=document.createElement('small');name.textContent=item.name;status.textContent=owned.has(item.id)?(item.artReady?(placed(item.id)?'Placed in cottage':'Stored · Ready to place'):'Unlocked · Artwork coming soon'):item.companion[0].toUpperCase()+item.companion.slice(1)+' · '+item.threshold+' friendship required';copy.append(name,status);row.append(copy);if(owned.has(item.id)&&item.artReady&&!placed(item.id)){const b=document.createElement('button');b.type='button';b.textContent='Place';b.onclick=()=>window.egPlaceFriendHeirloom(item.id);row.append(b)}cat.append(row);
  }
 }
 register();
 const render=window.renderSpatial;window.renderSpatial=function(){register();const result=render.apply(this,arguments);shelf();return result};
 const select=window.setSpatialCategory;window.setSpatialCategory=function(id){if(id===category){spatialActiveCategory=id;return window.renderSpatial()}return select.apply(this,arguments)};
 const open=window.openSpatialDecorator;if(typeof open==='function')window.openSpatialDecorator=function(){const result=open.apply(this,arguments);register();window.renderSpatial();return result};
})();

};
