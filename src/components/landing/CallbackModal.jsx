import { useState } from 'react';
import { useNavigate } from '@/lib/navigation';
import { sendToTelegram } from '../../utils/telegram';
import { X, Phone, RefreshCw } from 'lucide-react';

const CALLBACK_FIELDS = { title: 'Замовити дзвінок', subtitle: 'Наш менеджер зателефонує вам протягом 15 хвилин', icon: Phone, label: '📞 Замовлення дзвінка' };
const TRADEIN_FIELDS = { title: 'Заявка на обмін', subtitle: 'Заповніть форму — ми оцінимо вашу техніку та запропонуємо обмін', icon: RefreshCw, label: '🔄 Заявка на Trade-In' };

export default function CallbackModal({ onClose, mode = 'callback' }) {
  const isTradeIn = mode === 'tradein';
  const cfg = isTradeIn ? TRADEIN_FIELDS : CALLBACK_FIELDS;

  const [form, setForm] = useState({ name: '', phone: '', city: '', condition: '', brand: '' });
  const [phoneError, setPhoneError] = useState('');
  const navigate = useNavigate();
  const [submitting,setSubmitting]=useState(false);
  const [submitError,setSubmitError]=useState('');

  const handlePhoneChange = (e) => {
    let val = e.target.value.replace(/\D/g, '');
    if (val.startsWith('380')) val = val.slice(3);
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
    setSubmitting(true);
    try{await sendToTelegram(msg);await navigate('/thank-you');}
    catch(e){setSubmitError(e.message||'Не вдалося надіслати заявку.');}
    finally{setSubmitting(false);}
  };

  const IconCmp = cfg.icon;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="bg-[#0F1A14] px-8 pt-8 pb-6 relative">
          <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors">
            <X size={16} />
          </button>
          <div className="w-12 h-12 bg-[#C9A227]/20 border border-[#C9A227]/30 rounded-2xl flex items-center justify-center mb-4">
            <IconCmp size={22} className="text-[#C9A227]" />
          </div>
          <h2 className="text-white text-2xl font-black mb-1">{cfg.title}</h2>
          <p className="text-gray-400 text-sm">{cfg.subtitle}</p>
        </div>

        {/* Body */}
        <div className="px-8 py-8">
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

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1.5">З якого ви міста/області?</label>
              <input
                value={form.city}
                onChange={e => setForm({ ...form, city: e.target.value })}
                placeholder="Наприклад: Київ, Львівська обл."
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#C9A227] focus:ring-2 focus:ring-[#C9A227]/20 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1.5">Ваше ім'я *</label>
              <input
                required
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                placeholder="Введіть ваше ім'я"
                className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#C9A227] focus:ring-2 focus:ring-[#C9A227]/20 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1.5">Ваш номер телефону *</label>
              <div className={`flex items-center border rounded-xl overflow-hidden transition-all focus-within:ring-2 focus-within:ring-[#C9A227]/20 ${phoneError ? 'border-red-400' : 'border-gray-200 focus-within:border-[#C9A227]'}`}>
                <span className="px-3 py-3 bg-gray-50 border-r border-gray-200 text-sm font-bold text-gray-600 select-none whitespace-nowrap">+380</span>
                <input
                  required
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
              className="w-full bg-[#C9A227] hover:bg-[#b8921f] text-[#0F1A14] font-black py-4 rounded-xl transition-all hover:shadow-lg active:scale-[0.98] text-base mt-2"
            >
              {isTradeIn ? 'Залишити заявку на обмін' : 'Замовити дзвінок'}
            </button>
            <p className="text-xs text-gray-400 text-center">
              Натискаючи кнопку, ви погоджуєтесь з обробкою персональних даних
            </p>
          {submitError&&<p role="alert" className="text-sm text-red-600">{submitError}</p>}
          </form>
        </div>
      </div>
    </div>
  );
}