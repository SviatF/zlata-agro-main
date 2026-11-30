import { useState } from 'react';
import { Phone, MessageCircle, Headphones, X, Send, ArrowUpRight } from 'lucide-react';
export default function FloatingButtons({onCallbackClick}){
 const [expanded,setExpanded]=useState(false);
 return <div className="za-contact-dock" data-contact-dock>
   {expanded&&<div className="za-contact-menu">
    <div className="za-contact-menu-heading"><span>ЗВ’ЯЗОК З ZLATA AGRO</span><button type="button" aria-label="Закрити контакти" onClick={()=>setExpanded(false)}><X size={16}/></button></div>
    <a href="tel:0971170854"><Phone size={17}/><span>Зателефонувати<small>097 117 08 54</small></span><ArrowUpRight size={14}/></a>
    <a href="https://t.me/zlataagro" target="_blank" rel="noopener noreferrer"><Send size={17}/><span>Telegram<small>Написати консультанту</small></span><ArrowUpRight size={14}/></a>
    <a href="viber://chat?number=%2B380971170854"><MessageCircle size={17}/><span>Viber<small>Написати повідомлення</small></span><ArrowUpRight size={14}/></a>
    <button type="button" onClick={()=>{setExpanded(false);onCallbackClick?.()}} className="btn-gold za-dock-callback"><Headphones size={17}/>Замовити дзвінок</button>
   </div>}
   <button type="button" className="za-dock-trigger" onClick={()=>setExpanded(v=>!v)} aria-expanded={expanded} aria-label={expanded?'Закрити контакти':'Відкрити контакти'}>{expanded?<X size={21}/>:<Headphones size={21}/>}<span>{expanded?'Закрити':'Потрібна допомога?'}</span></button>
 </div>
}