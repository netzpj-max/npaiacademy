export const OFFER_DURATION_MS=24*60*60*1000;
export function validateOffer(value){
 const start=Date.parse(value?.startsAt);
 if(!Number.isFinite(start)||value.cycleHours!==24||value.price!==990)throw Error('Invalid Academy offer');
 return {...value,start};
}
export function offerAt(config,now=Date.now()){
 const offer=validateOffer(config);
 if(!Number.isFinite(now))throw Error('Invalid current time');
 const cycle=Math.floor((now-offer.start)/OFFER_DURATION_MS),start=offer.start+cycle*OFFER_DURATION_MS,end=start+OFFER_DURATION_MS;
 return {phase:'recurring',price:offer.price,cycle,remainingMs:end-now,startsAt:new Date(start).toISOString(),endsAt:new Date(end).toISOString()};
}
export function countdownParts(ms){const seconds=Math.max(0,Math.ceil(ms/1000));return {hours:String(Math.floor(seconds/3600)).padStart(2,'0'),minutes:String(Math.floor(seconds%3600/60)).padStart(2,'0'),seconds:String(seconds%60).padStart(2,'0')};}
