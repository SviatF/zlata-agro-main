import {useShopping} from '@/components/shopping/ShoppingTools';
import { ArrowRight, CheckCircle2, RefreshCw } from 'lucide-react';

const steps = [
  { num: '01', title: 'Залишіть заявку', desc: 'Зателефонуйте або заповніть форму — наш менеджер зв\u2019яжеться з вами.' },
  { num: '02', title: 'Оцінка техніки', desc: 'Ми безкоштовно оцінимо ваш трактор та запропонуємо справедливу ціну обміну.' },
  { num: '03', title: 'Оберіть нову модель', desc: 'Підберіть новий трактор з каталогу — ми допоможемо з вибором.' },
  { num: '04', title: 'Доплата і доставка', desc: 'Доплатіть лише різницю і отримайте новий трактор з доставкою додому.' },
];

const perks = [
  'Об\u2019єктивна оцінка без заниження ціни',
  'Документальне оформлення обміну',
  'Доставка нового трактора у вашу локацію',
  'Переваги постійного клієнта',
];

export default function TradeIn({ onCallbackClick }) {
  const {openPanel}=useShopping();
  return (
    <section id="tradein" className="py-24 bg-[#F8F6F0] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-5"
          style={{ background: 'radial-gradient(ellipse at 80% 20%, #C9A227 0%, transparent 70%)' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <div className="inline-flex items-center gap-2 bg-[#C9A227]/15 border border-[#C9A227]/30 rounded-full px-4 py-1.5 mb-6">
              <RefreshCw size={14} className="text-[#C9A227]" />
              <span className="text-[#C9A227] text-sm font-bold">Trade-In програма</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-[#0F1A14] leading-tight mb-6">
              Обміняйте старий<br />трактор на новий<br /><span className="text-[#C9A227]">з вигодою</span>
            </h2>
            <p className="text-gray-500 text-lg mb-8 leading-relaxed">
              Програма Trade-In від Zlata Agro — найпростіший спосіб оновити техніку. Ми приймаємо б/в трактори будь-яких брендів та марок.
            </p>
            <ul className="space-y-3 mb-10">
              {perks.map(p => (
                <li key={p} className="flex items-center gap-3 text-gray-700">
                  <CheckCircle2 size={18} className="text-[#C9A227] flex-shrink-0" />
                  <span className="font-medium">{p}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={()=>openPanel('trade')}
              className="group flex items-center gap-2 bg-[#0F1A14] hover:bg-[#1B3A2D] text-white font-bold px-8 py-4 rounded-xl transition-all text-base hover:shadow-xl active:scale-95"
            >
              Розрахувати доплату
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Right — steps */}
          <div className="space-y-5">
            {steps.map((step) => (
              <div key={step.num} className="flex gap-5 bg-white rounded-2xl p-6 border border-gray-100 hover:border-[#C9A227]/30 hover:shadow-lg transition-all group">
                <div className="w-14 h-14 rounded-xl bg-[#0F1A14] group-hover:bg-[#C9A227] flex items-center justify-center flex-shrink-0 transition-colors">
                  <span className="text-[#C9A227] group-hover:text-[#0F1A14] font-black text-xl transition-colors">{step.num}</span>
                </div>
                <div>
                  <h4 className="font-bold text-[#0F1A14] text-lg mb-1">{step.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}