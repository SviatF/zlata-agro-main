import { useState } from 'react';
import { useNavigate } from '@/lib/navigation';
import { sendToTelegram } from '../../utils/telegram';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';

const contactItems = [
  {
    icon: Phone,
    label: 'Телефон',
    lines: ['097 117 08 54 — Назар', '067 984 44 11 — Василь'],
    href: 'tel:0971170854',
  },
  {
    icon: Mail,
    label: 'Email',
    lines: ['vladovskijnazarij@gmail.com'],
    href: 'mailto:vladovskijnazarij@gmail.com',
  },
  {
    icon: MapPin,
    label: 'Адреса',
    lines: ['вул. Василя Стуса 43,', 'смт Стоянів, Львівська обл.'],
    href: null,
  },
  {
    icon: Clock,
    label: 'Графік роботи',
    lines: ['Пн–Пт: 09:00–19:00', 'Сб: 10:00–18:00, Нд: вихідний'],
    href: null,
  },
];

function ContactCard({ item }) {
  const Icon = item.icon;
  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 hover:border-[#C9A227]/30 hover:shadow-md transition-all">
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 bg-[#C9A227]/10 rounded-xl flex items-center justify-center flex-shrink-0">
          <Icon size={18} className="text-[#C9A227]" />
        </div>
        <div>
          <div className="text-xs font-bold text-gray-400 tracking-widest uppercase mb-1">{item.label}</div>
          {item.lines.map((line, i) => (
            item.href ? (
              <a key={i} href={item.href} className="block font-bold text-[#0F1A14] hover:text-[#C9A227] transition-colors text-sm">{line}</a>
            ) : (
              <div key={i} className="font-bold text-[#0F1A14] text-sm">{line}</div>
            )
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const navigate = useNavigate();
  const [submitting,setSubmitting]=useState(false);
  const [submitError,setSubmitError]=useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(submitting)return;
    setSubmitError('');
    const msg = `📩 <b>Нова заявка з сайту</b>\n\n👤 Ім'я: ${form.name}\n📱 Телефон: ${form.phone}${form.message ? '\n\n💬 Повідомлення: ' + form.message : ''}`;
    setSubmitting(true);
    try{await sendToTelegram(msg);await navigate('/thank-you');}
    catch(e){setSubmitError(e.message||'Не вдалося надіслати заявку.');}
    finally{setSubmitting(false);}
  };

  const mapSrc = 'https://maps.google.com/maps?q=Stoyaniv+Lvivska+Oblast+Ukraine&output=embed&z=13';

  return (
    <section id="contact" className="py-24 bg-[#F8F6F0]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="text-[#C9A227] text-sm font-bold tracking-widest uppercase mb-3">Контакти</div>
          <h2 className="text-4xl md:text-5xl font-black text-[#0F1A14] mb-4">
            {'Зв\'яжіться'}<br />з <span className="text-[#C9A227]">нами</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            {'Маєте питання? Ми готові допомогти підібрати техніку та відповісти на всі запитання.'}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Info */}
          <div className="space-y-5">
            {contactItems.map(item => (
              <ContactCard key={item.label} item={item} />
            ))}
          </div>

          {/* Form */}
          <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm">
            <h3 className="text-xl font-black text-[#0F1A14] mb-6">{'Форма зворотного зв\'язку'}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">{'Ваше ім\'я *'}</label>
                <input
                  required
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  placeholder="Введіть ваше ім'я"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#C9A227] focus:ring-2 focus:ring-[#C9A227]/20 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">Телефон *</label>
                <input
                  required
                  value={form.phone}
                  onChange={e => setForm({ ...form, phone: e.target.value })}
                  placeholder="+38 0XX XXX XX XX"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#C9A227] focus:ring-2 focus:ring-[#C9A227]/20 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1.5">Повідомлення</label>
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  placeholder="Яка техніка вас цікавить?"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#C9A227] focus:ring-2 focus:ring-[#C9A227]/20 transition-all resize-none"
                />
              </div>
              <button
                type="submit" disabled={submitting} aria-busy={submitting}
                className="w-full bg-[#C9A227] hover:bg-[#b8921f] text-[#0F1A14] font-black py-4 rounded-xl flex items-center justify-center gap-2 transition-all hover:shadow-lg active:scale-[0.98] text-base"
              >
                <Send size={16} />
                Надіслати заявку
              </button>
              <p className="text-xs text-gray-400 text-center">
                Натискаючи кнопку, ви погоджуєтесь з обробкою персональних даних
              </p>
            {submitError&&<p role="alert" className="text-sm text-red-600">{submitError}</p>}
          </form>
          </div>

          {/* Map */}
          <div className="bg-[#0F1A14] rounded-2xl overflow-hidden min-h-[400px] relative">
            <iframe
              src={mapSrc}
              className="w-full h-full min-h-[400px] opacity-80"
              style={{ border: 0 }}
              loading="lazy"
              title="Zlata Agro на карті"
            />
            <div className="absolute bottom-4 left-4 right-4 bg-[#0F1A14]/90 backdrop-blur rounded-xl p-4">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-[#C9A227] mt-0.5 flex-shrink-0" />
                <div>
                  <div className="text-white font-bold text-sm">Zlata Agro</div>
                  <div className="text-gray-400 text-xs">вул. Василя Стуса 43, смт Стоянів, Львівська обл.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}