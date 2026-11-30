export const CALLBACK_DELAY=60000;
const SEEN='za_callback_seen_v1',ELAPSED='za_callback_elapsed_v1';
let seen=false,elapsed=0;
const read=k=>{try{return sessionStorage.getItem(k)}catch{return null}};
const write=(k,v)=>{try{sessionStorage.setItem(k,v)}catch{}};
export function callbackSeen(){return seen||read(SEEN)==='1';}
export function markCallbackSeen(){seen=true;write(SEEN,'1');}
export function getCallbackElapsed(){return Math.max(elapsed,Number(read(ELAPSED))||0);}
export function advanceCallback(previous,delta,visible,blocked,alreadySeen){return alreadySeen||blocked||!visible?previous:Math.min(CALLBACK_DELAY,previous+Math.max(0,Math.min(1000,delta)));}
export function recordCallbackElapsed(value){elapsed=value;write(ELAPSED,String(value));}
export function isCallbackPage(path){return path==='/'||path==='/catalog'||path.startsWith('/product/');}
