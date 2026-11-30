import {useEffect,useState} from 'react';
import {useRouter} from 'next/router';
import CallbackModal from './CallbackModal';
import {CALLBACK_DELAY,callbackSeen,markCallbackSeen,getCallbackElapsed,recordCallbackElapsed,advanceCallback,isCallbackPage} from '@/lib/callback-session';
export default function TimedCallback(){
 const router=useRouter();const [open,setOpen]=useState(false);
 useEffect(()=>{setOpen(false);const path=router.asPath.split(/[?#]/)[0].replace(/\/$/,'')||'/';if(!isCallbackPage(path)||callbackSeen())return;
  let last=performance.now();const tick=()=>{const now=performance.now(),delta=now-last;last=now;
   if(callbackSeen())return;
   const active=document.activeElement;
   const blocked=!!document.querySelector('[data-callback-dialog], dialog[open], [data-za-menu-open], [data-contact-dock] [aria-expanded="true"]')||!!active?.matches('input,textarea,select,[contenteditable="true"]');
   const next=advanceCallback(getCallbackElapsed(),delta,document.visibilityState==='visible',blocked,false);
   recordCallbackElapsed(next);
   if(next>=CALLBACK_DELAY&&!blocked&&document.visibilityState==='visible'){markCallbackSeen();setOpen(true);}
  };
  const reset=()=>{last=performance.now()};document.addEventListener('visibilitychange',reset);const id=setInterval(tick,500);return()=>{clearInterval(id);document.removeEventListener('visibilitychange',reset)};
 },[router.asPath]);
 return open?<CallbackModal source="timed" onClose={()=>setOpen(false)}/>:null;
}