import { useState, useEffect, useId, useRef } from 'react';
import { useNavigate } from '@/lib/navigation';
import { sendToTelegram } from '../../utils/telegram';
import { X, Phone, RefreshCw, ArrowRight, ShieldCheck, Headphones } from 'lucide-react';
import { markCallbackSeen } from '@/lib/callback-session';

const CALLBACK_FIELDS = { title: 'Замовити дзвінок', subtitle: 'Наш менеджер зателефонує вам протягом 15 хвилин', icon: Phone, label: '📞 Замовлення дзвінка' };
const TRADEIN_FIELDS = { title: 'Заявка на обмін', subtitle: 'Заповніть форму — ми оцінимо вашу техніку та запропонуємо обмін', icon: RefreshCw, label: '🔄 Заявка на Trade-In' };

export default function CallbackModal({ onClose, mode = 'callback', source='manual', product=null, requestDetails='', requestTitle='' }) {
  const isTradeIn = mode === 'tradein';
  const baseCfg = isTradeIn ? TRADEIN_FIELDS : source==='timed' ? {...CALLBACK_FIELDS,title:'Допоможемо обрати техніку',subtitle:'Залиште номер — консультант допоможе підібрати модель та відповість на ваші запитання.'} : CALLBACK_FIELDS;
  const cfg=requestTitle?{...baseCfg,title:requestTitle,subtitle:'Залиште контакти — консультант уточнить деталі вашого запиту.'}:baseCfg;
  const dialogRef=useRef(null); const closeRef=useRef(onClose); closeRef.current=onClose; const titleId=useId(); const descId=useId();
  useEffect(()=>{markCallbackSeen();const previous=document.activeElement;const oldOverflow=document.body.style.overflow;document.body.style.overflow='hidden';const dialog=dialogRef.current;dialog?.querySelector('[data-close-dialog]')?.focus();const key=e=>{if(e.key==='Escape'){e.preventDefault();closeRef.current();}else if(e.key==='Tab'){const els=[...dialog.querySelectorAll('button:not([disabled]), input:not([disabled]), a[href], select, textarea')].filter(el=>el.getClientRects().length);if(!els.length)return;const first=els[0],last=els[els.length-1];if(e.shiftKey&&(document.activeElement===first||!dialog.contains(document.activeElement))){e.preventDefault();last.focus();}else if(!e.shiftKey&&(document.activeElement===last||!dialog.contains(document.activeElement))){e.preventDefault();first.focus();}}};document.addEventListener('keydown',key);return()=>{document.removeEventListener('keydown',key);document.body.style.overflow=oldOverflow;if(previous?.isConnected)previous.focus({preventScroll:true});}},[]);

  const [form, setForm] = useState({ name: '', phone: '', city: '', condition: '', brand: '' });
  const [phoneError, setPhoneError] = useState('');
  const navigate = useNavigate();
  const [submitting,setSubmitting]=useState(false);
  const [submitError,setSubmitError]=useState('');

  const handlePhoneChange = (e) => {
    let val = e.target.value.replace(/\D/g, '');
    if (val.startsWith('380')) val = val.slice(3);
    else if (val.length>=10 && val.startsWith('0')) val=val.slice(1);
    val = val.slice(0, 9);
    setForm({ ...form, phone: val });
    setPhoneError(val.length > 0 && val.length < 9 ? 'Введіть 9 цифр після +380' : '');
  };

  const fullPhone = `+380${form.phone}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(submitting)return;
    setSubmitError('');
    if (form.phone.length < 9) { setPhoneError('Введіть 9 цифр після +380'); return; }
    let msg = `<b>${cfg.label}</b>\n\n👤 Ім'я: ${form.name}\n📱 Телефон: ${fullPhone}`;
    if (isTradeIn) {
      msg += `\n🔧 Стан техніки: ${form.condition || '—'}\n🏭 Марка техніки: ${form.brand || '—'}`;
    }
    msg += `\n📍 Місто/область: ${form.city || '—'}`;
    if(product?.name)msg += `\n🚜 Товар: ${product.name}\nID: ${product.id || '—'}`;
    msg += `\nДжерело форми: ${source==='timed'?'Автоматичний попап 60 с':'Ручна заявка'}`;
    if(requestDetails)msg += '\n'+requestDetails.slice(0,2200).replace(/[<>&]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;'}[c]));
    setSubmitting(true);
    try{await sendToTelegram(msg);await navigate('/thank-you');}
    catch(e){setSubmitError(e.message||'Не вдалося надіслати заявку.');}
    finally{setSubmitting(false);}
  };

  const IconCmp = cfg.icon;

  return (
    <div className="za-modal-layer fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby={titleId} aria-describedby={descId} data-callback-dialog className="za-modal-panel relative bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="za-modal-head bg-[#0F1A14] px-8 pt-8 pb-6 relative">
          <button type="button" data-close-dialog aria-label="Закрити форму" onClick={onClose} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors">
            <X size={16} />
          </button>
          <div className="w-12 h-12 bg-[#C9A227]/20 border border-[#C9A227]/30 rounded-2xl flex items-center justify-center mb-4">
            <IconCmp size={22} className="text-[#C9A227]" />
          </div>
          <div className="za-modal-eyebrow">ZLATA AGRO · КОНСУЛЬТАЦІЯ</div><h2 id={titleId} className="text-white text-2xl font-black mb-1">{cfg.title}</h2>
          <p id={descId} className="text-gray-300 text-sm">{cfg.subtitle}</p>
        </div>

        {/* Body */}
        <div className="za-modal-body px-8 py-8">{product?.name&&<div className="za-modal-product"><small>Вас цікавить</small><strong>{product.name}</strong></div>}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Trade-In specific fields */}
            {isTradeIn && (
              <>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1.5">Який стан вашої техніки на обмін?</label>
                  <input
                    value={form.condition}
                    onChange={e => setForm({ ...form, condition: e.target.value })}
                    placeholder="Наприклад: відмінний, робочий, потребує ремонту"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#C9A227] focus:ring-2 focus:ring-[#C9A227]/20 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-1.5">Яка марка вашої техніки?</label>
                  <input
                    value={form.brand}
                    onChange={e => setForm({ ...form, brand: e.target.value })}
                    placeholder="Наприклад: Dongfeng, Forte, ДМТЗ"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#C9A227] focus:ring-2 focus:ring-[#C9A227]/20 transition-all"
                  />
                </div>
              </>
            )}

            {source!=='timed'&&<div>
              <label className="block text-sm font-bold text-gray-700 mb-1.5">З якого ви міста/області?</label>
              <input
                value={form.city}
                onChange={e => setForm({ ...form, city: e.target.value })}
                placeholder="Наприклад: Київ, Львівська обл."
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#C9A227] focus:ring-2 focus:ring-[#C9A227]/20 transition-all"
              />
            </div>}
            <div>
              <label htmlFor={titleId+'-name'} className="block text-sm font-bold text-gray-700 mb-1.5">Ваше ім'я *</label>
              <input
                required id={titleId+'-name'} autoComplete="name"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                placeholder="Введіть ваше ім'я"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#C9A227] focus:ring-2 focus:ring-[#C9A227]/20 transition-all"
              />
            </div>
            <div>
              <label htmlFor={titleId+'-phone'} className="block text-sm font-bold text-gray-700 mb-1.5">Ваш номер телефону *</label>
              <div className={`flex items-center border rounded-xl overflow-hidden transition-all focus-within:ring-2 focus-within:ring-[#C9A227]/20 ${phoneError ? 'border-red-400' : 'border-gray-200 focus-within:border-[#C9A227]'}`}>
                <span className="px-3 py-3 bg-gray-50 border-r border-gray-200 text-sm font-bold text-gray-600 select-none whitespace-nowrap">+380</span>
                <input
                  required id={titleId+'-phone'} autoComplete="tel-national" type="tel"
                  value={form.phone}
                  onChange={handlePhoneChange}
                  placeholder="XX XXX XX XX"
                  inputMode="numeric"
                  className="flex-1 px-3 py-3 text-sm focus:outline-none bg-white"
                />
              </div>
              {phoneError && <p className="text-red-500 text-xs mt-1">{phoneError}</p>}
            </div>
            <button
              type="submit" disabled={submitting} aria-busy={submitting}
              className="btn-gold za-modal-submit w-full text-[#0F1A14] font-black py-4 rounded-xl text-base mt-2"
            >
              {submitting?'Надсилаємо…':isTradeIn ? 'Залишити заявку на обмін' : 'Замовити дзвінок'} <ArrowRight size={18}/>
            </button>
            <p className="za-privacy text-xs text-gray-500 text-center"><ShieldCheck size={15}/>
              Натискаючи кнопку, ви погоджуєтесь з обробкою персональних даних
            </p>
          {submitError&&<p role="alert" className="text-sm text-red-600">{submitError}</p>}
          </form>
        </div>
      </div>
    </div>
  );
}