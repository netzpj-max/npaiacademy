export function validateOffer(value){
 const end=Date.parse(value?.endsAt);
 if(!Number.isFinite(end)||!Number.isSafeInteger(value.earlyPrice)||value.earlyPrice<=0||
    !Number.isSafeInteger(value.regularPrice)||value.regularPrice<=value.earlyPrice){
  throw Error('Invalid Academy offer');
 }
 return {...value,end};
}
export function offerAt(config,now=Date.now()){
 const offer=validateOffer(config);
 if(!Number.isFinite(now))throw Error('Invalid current time');
 const active=now<offer.end;
 return {active,price:active?offer.earlyPrice:offer.regularPrice,remainingMs:Math.max(0,offer.end-now),endsAt:offer.endsAt};
}
export function countdownParts(ms){const seconds=Math.max(0,Math.ceil(ms/1000));return {hours:String(Math.floor(seconds/3600)).padStart(2,'0'),minutes:String(Math.floor(seconds%3600/60)).padStart(2,'0'),seconds:String(seconds%60).padStart(2,'0')};}
