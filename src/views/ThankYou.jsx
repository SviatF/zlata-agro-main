import { useEffect } from 'react';
import { consumeLeadConversion } from '../utils/telegram';
import { CheckCircle2, Phone, ArrowLeft } from 'lucide-react';

export default function ThankYou() {
  useEffect(() => {
    const leadId=consumeLeadConversion();
    if (leadId) {
      window.dataLayer=window.dataLayer||[];
      window.dataLayer.push({
        event_id: leadId,
        event: 'conversion',
        eventCategory: 'Lead',
        eventAction: 'form_submit',
        eventLabel: 'thank_you_page',
      });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F6F0] flex items-center justify-center px-4">
      <div className="max-w-lg w-full text-center">
        {/* Logo */}
        <a href="/" className="inline-flex items-center gap-2 mb-10 group">
          <div className="w-10 h-10 bg-[#0F1A14] rounded-lg flex items-center justify-center border border-[#C9A227]/40">
            <span className="text-[#C9A227] font-black text-sm tracking-tight">ZA</span>
          </div>
          <div className="leading-none text-left">
            <div className="font-black text-lg tracking-tight text-[#0F1A14]">ZLATA<span className="text-[#C9A227]"> AGRO</span></div>
            <div className="text-[10px] tracking-widest uppercase text-gray-500">Агротехніка України</div>
          </div>
        </a>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 px-8 py-12">
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} className="text-green-500" />
          </div>

          <h1 className="text-3xl font-black text-[#0F1A14] mb-3">Дякуємо за заявку!</h1>
          <p className="text-gray-500 text-base mb-8 leading-relaxed">
            Ваше повідомлення отримано. Наш менеджер зв'яжеться з вами <strong className="text-[#0F1A14]">протягом 15 хвилин</strong> у робочий час.
          </p>

          <div className="bg-[#F8F6F0] rounded-2xl px-6 py-4 mb-8 flex items-center gap-4">
            <div className="w-10 h-10 bg-[#C9A227]/20 rounded-xl flex items-center justify-center flex-shrink-0">
              <Phone size={18} className="text-[#C9A227]" />
            </div>
            <div className="text-left">
              <div className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-0.5">Або телефонуйте самі</div>
              <a href="tel:0971170854" className="font-black text-[#0F1A14] hover:text-[#C9A227] transition-colors text-lg">
                097 117 08 54
              </a>
            </div>
          </div>

          <a
            href="/"
            className="inline-flex items-center gap-2 text-gray-500 hover:text-[#C9A227] font-semibold transition-colors text-sm"
          >
            <ArrowLeft size={15} />
            Повернутися на головну
          </a>
        </div>

        <p className="text-xs text-gray-400 mt-6">© 2025 Zlata Agro. Всі права захищені.</p>
      </div>
    </div>
  );
}