import { Shield, Truck, RefreshCw, Wrench, Users, Tag } from 'lucide-react';

const benefits = [
  { icon: Tag, title: 'Прямі ціни', desc: 'Без посередників. Прямі поставки від виробників — найкращі ціни на ринку.', num: '01' },
  { icon: Truck, title: 'Власна доставка', desc: 'Власний автопарк забезпечує швидку доставку по всій Україні прямо до вашого двору.', num: '02' },
  { icon: RefreshCw, title: 'Trade-In програма', desc: 'Здайте старий трактор та доплатіть різницю. Найзручніший спосіб оновити техніку.', num: '03' },
  { icon: Wrench, title: 'Власний сервіс', desc: 'Сертифіковані механіки — гарантійний та постгарантійний ремонт і ТО.', num: '04' },
  { icon: Shield, title: 'Офіційна гарантія', desc: 'Гарантійний талон виробника на всю техніку. Термін — до 99 місяців.', num: '05' },
  { icon: Users, title: 'Підбір техніки', desc: 'Безкоштовна консультація: оптимальний комплект під ваш бюджет і завдання.', num: '06' },
];

const stats = [
  { val: '5+', label: 'Років на ринку' },
  { val: '500+', label: 'Клієнтів' },
  { val: '20+', label: 'Брендів' },
  { val: '100%', label: 'Гарантія' },
];

export default function WhyUs() {
  return (
    <section id="why" className="py-28 bg-[#080E09] relative overflow-hidden noise-texture">
      {/* Decorative orbs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#C9A227]/4 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#1B6B3A]/8 rounded-full translate-y-1/3 -translate-x-1/3 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#C9A227]/10 border border-[#C9A227]/20 rounded-full px-4 py-1.5 mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C9A227]" />
              <span className="text-[#C9A227] text-xs font-bold tracking-widest uppercase">Наші переваги</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight">
              Чому обирають<br />
              <span className="shimmer-gold">Zlata Agro</span>
            </h2>
          </div>
          <p className="text-gray-400 text-base max-w-xs leading-relaxed md:text-right">
            Понад 5 років допомагаємо фермерам по всій Україні обрати надійну техніку.
          </p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {benefits.map((b, i) => (
            <div key={b.title}
              className="group relative bg-white/3 hover:bg-white/6 border border-white/8 hover:border-[#C9A227]/25 rounded-2xl p-8 transition-all duration-400 cursor-default overflow-hidden card-hover-lift">
              {/* Number watermark */}
              <div className="absolute top-4 right-6 text-6xl font-black text-white/3 group-hover:text-[#C9A227]/8 transition-colors select-none">
                {b.num}
              </div>
              {/* Icon */}
              <div className="relative w-14 h-14 mb-6">
                <div className="absolute inset-0 bg-[#C9A227]/20 rounded-2xl blur-md group-hover:blur-lg transition-all" />
                <div className="relative w-14 h-14 bg-gradient-to-br from-[#C9A227]/20 to-[#C9A227]/5 border border-[#C9A227]/20 rounded-2xl flex items-center justify-center">
                  <b.icon size={24} className="text-[#C9A227]" />
                </div>
              </div>
              <h3 className="text-white font-black text-xl mb-3 group-hover:text-[#C9A227] transition-colors">{b.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-400 transition-colors">{b.desc}</p>
            </div>
          ))}
        </div>

        {/* Stats strip */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 border border-white/8 rounded-2xl overflow-hidden">
          {stats.map((s, i) => (
            <div key={s.label}
              className={`py-10 text-center relative ${i < 3 ? 'border-r border-white/8' : ''} hover:bg-white/3 transition-colors`}>
              <div className="text-5xl font-black shimmer-gold mb-2">{s.val}</div>
              <div className="text-gray-500 text-sm font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}