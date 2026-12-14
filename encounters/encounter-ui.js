/* Popup renderer is intentionally separate from engine and catalog.
   Not activated: placeholder for upcoming encounter artwork and claim UI. */
(function(g){
 'use strict';
 const api=g.EGEncounters=g.EGEncounters||{};
 api.getViewModel=function(){
  const pending=api.pending&&api.pending();if(!pending)return null;
  return {id:pending.event.id,title:pending.event.title,text:pending.event.text,art:pending.event.art,companions:pending.event.companions,rewards:api.rewardsFor(pending.event)};
 };
})(window);
