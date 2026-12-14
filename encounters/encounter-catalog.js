/* Companion Encounters — data catalog. Add new events here without changing the engine. */
(function(g){
 'use strict';
 g.EGEncounters=g.EGEncounters||{};
 // Companion IDs must match egWorld.creatures; art paths are relative to repository root.
 g.EGEncounters.catalog=[
  {id:'pip-found-acorns',type:'discovery',companions:['pip'],title:'A Lucky Little Find',text:'Pip spots something glimmering beneath the leaves.',art:'encounters/art/solo/pip-found-acorns.png',weight:1},
  {id:'fern-forest-find',type:'discovery',companions:['fern'],title:'A Gift from the Woods',text:'Fern returns from a winding forest trail with a small discovery.',art:'encounters/art/solo/fern-forest-find.png',weight:1},
  {id:'pip-brook-riverside',type:'friendship',companions:['pip','brook'],title:'Riverside Mischief',text:'Pip and Brook have been investigating the riverbank together.',art:'encounters/art/duo/pip-brook-riverside.png',weight:1}
 ];
})(window);
