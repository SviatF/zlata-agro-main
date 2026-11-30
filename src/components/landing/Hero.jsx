import { ArrowRight, Shield, Truck, RefreshCw, Phone, ChevronLeft, ChevronRight, Headphones } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link } from '@/lib/navigation';
const slides=[
 {img:'/media/imported/home-hero-1.webp',tag:'Мінітрактори · Агротехніка',title:['Потужна техніка','для вашого','господарства'],sub:'Офіційні дилери провідних брендів. Допоможемо підібрати техніку під ваші завдання та бюджет.',cta:'Переглянути каталог',href:'/catalog'},
 {img:'/media/imported/home-hero-2.webp',tag:'Trade-In · Обмін техніки',title:['Оновіть техніку','на вигідних','умовах'],sub:'Розкажіть про ваш трактор — допоможемо оцінити можливості обміну та підібрати нову модель.',cta:'Дізнатися про обмін',href:'#tradein'},
 {img:'/media/imported/home-hero-3.webp',tag:'Навісне обладнання',title:['Повний комплект','для ваших','агрозавдань'],sub:'Плуги, фрези, сівалки та косарки. Підберемо обладнання під вашу техніку.',cta:'Обрати обладнання',href:'/catalog?category=equipment'}
];
const benefits=[{icon:Shield,title:'Офіційна гарантія',sub:'Підтримка після покупки'},{icon:Truck,title:'Доставка по Україні',sub:'Умови уточнюйте у менеджера'},{icon:RefreshCw,title:'Trade-In',sub:'Оновлення вашої техніки'},{icon:Headphones,title:'Підбір техніки',sub:'Безкоштовна консультація'}];
export default function Hero({onCallbackClick}){
 const [current,setCurrent]=useState(0);const [paused,setPaused]=useState(false);
 useEffect(()=>{if(paused||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const id=setInterval(()=>{if(document.visibilityState==='visible')setCurrent(i=>(i+1)%slides.length)},10000);return()=>clearInterval(id)},[paused]);
 const select=i=>{setCurrent((i+slides.length)%slides.length);setPaused(true)};
 const slide=slides[current];
 return <section className="za-hero" aria-label="Zlata Agro">
   <div className="za-hero-inner">
     <div className="za-hero-copy">
       <div className="za-eyebrow"><span/>{slide.tag}</div>
       <h1 key={current} className="za-hero-title">{slide.title.map((t,i)=><span key={i} className={i===2?'za-gold-text':''}>{t}{i<2?' ':''}</span>)}</h1>
       <p className="za-hero-sub">{slide.sub}</p>
       <div className="za-hero-actions">
         <Link to={slide.href} className="btn-gold za-main-cta">{slide.cta}<ArrowRight size={18}/></Link>
         <button type="button" className="za-outline-cta" onClick={onCallbackClick}><Headphones size={18}/>Консультація</button>
       </div>
       <div className="za-hero-phone"><span className="za-phone-icon"><Phone size={18}/></span><div><a href="tel:0971170854">097 117 08 54</a><small>Назар · консультант Zlata Agro</small></div></div>
     </div>
     <div className="za-hero-visual" onMouseEnter={()=>setPaused(true)}>
       <div className="za-hero-photo">
         {slides.map((s,i)=><img key={s.img} src={s.img} alt={s.tag} width={1024} height={1024} fetchPriority={i===0?'high':'low'} decoding="async" loading={i===0?'eager':'lazy'} className={i===current?'is-active':''} aria-hidden={i!==current}/>)}
         <div className="za-visual-shade"/>
         <span className="za-photo-label"><span/> ZLATA AGRO</span>
         <div className="za-photo-caption"><small>ТЕХНІКА ДЛЯ РЕАЛЬНОЇ РОБОТИ</small><strong>{slide.tag}</strong></div>
       </div>
       <div className="za-slide-controls"><div className="za-slide-number"><b>0{current+1}</b><span>/ 03</span></div><div className="za-slide-lines">{slides.map((s,i)=><button type="button" key={s.img} aria-label={'Слайд '+(i+1)} aria-current={i===current} className={i===current?'active':''} onClick={()=>select(i)}/>)}</div><div className="za-slide-arrows"><button type="button" aria-label="Попередній слайд" onClick={()=>select(current-1)}><ChevronLeft size={18}/></button><button type="button" aria-label="Наступний слайд" onClick={()=>select(current+1)}><ChevronRight size={18}/></button></div></div>
     </div>
   </div>
   <div className="za-trust-strip">{benefits.map(({icon:Icon,title,sub})=><div key={title}><span className="za-trust-icon"><Icon size={21}/></span><div><strong>{title}</strong><small>{sub}</small></div></div>)}</div>
 </section>;
}