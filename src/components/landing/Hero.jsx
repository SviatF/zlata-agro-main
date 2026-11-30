import { ArrowRight, Shield, Truck, RefreshCw, Star, Play } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link } from '@/lib/navigation';

const slides = [
  {
    img: 'https://media.base44.com/images/public/6a0f64c852e104fedcac396a/e1d98f285_generated_image.png',
    tag: 'Мінітрактори 2025',
    title: ['Потужна техніка', 'для вашого', 'господарства'],
    sub: 'Офіційні дилери провідних брендів. Доставка по всій Україні.',
    accent: 2,
  },
  {
    img: 'https://media.base44.com/images/public/6a0f64c852e104fedcac396a/14e1e4389_generated_image.png',
    tag: 'Trade-In програма',
    title: ['Обміняйте старий', 'трактор на', 'новий вигідно'],
    sub: 'Найкращі умови обміну вашої техніки. Доплата мінімальна.',
    accent: 2,
  },
  {
    img: 'https://media.base44.com/images/public/6a0f64c852e104fedcac396a/cdcb8540b_generated_image.png',
    tag: 'Навісне обладнання',
    title: ['Повний комплект', 'для будь-яких', 'агрозавдань'],
    sub: 'Плуги, фрези, сівалки та косарки. Професійна якість.',
    accent: 2,
  },
];

const badges = [
  { icon: Shield, label: 'Офіційна гарантія' },
  { icon: Truck, label: 'Доставка по Україні' },
  { icon: RefreshCw, label: 'Trade-In' },
  { icon: Star, label: '5+ років' },
];

export default function Hero({ onCallbackClick }) {
  const [current, setCurrent] = useState(0);
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    const t = setInterval(() => {
      setCurrent(p => (p + 1) % slides.length);
      setAnimKey(k => k + 1);
    }, 5500);
    return () => clearInterval(t);
  }, []);

  const slide = slides[current];

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-[#080E09]">
      {/* BG slides */}
      {slides.map((s, i) => (
        <div key={i} className={`absolute inset-0 transition-all duration-1500 ${i === current ? 'opacity-100 scale-100' : 'opacity-0 scale-105'}`}
          style={{ transitionDuration: '1.5s' }}>
          <img src={s.img} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050C06]/95 via-[#050C06]/70 to-[#050C06]/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050C06] via-transparent to-transparent" />
        </div>
      ))}

      {/* Ambient glow */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-[#C9A227]/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-[#1B6B3A]/10 rounded-full blur-3xl pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-28 pb-32 w-full">
          <div className="max-w-3xl">
            {/* Tag pill */}
            <div key={`tag-${animKey}`}
              className="inline-flex items-center gap-2.5 bg-[#C9A227]/15 border border-[#C9A227]/30 rounded-full px-5 py-2 mb-8"
              style={{ animation: 'fadeInDown 0.6s ease forwards' }}>
              <span className="w-2 h-2 rounded-full bg-[#C9A227] pulse-gold" />
              <span className="text-[#C9A227] text-sm font-bold tracking-widest uppercase">{slide.tag}</span>
            </div>

            {/* Title */}
            <h1 key={`title-${animKey}`} className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] mb-8 tracking-tight"
              style={{ animation: 'fadeInUp 0.7s 0.1s ease forwards', opacity: 0 }}>
              {slide.title.map((line, i) => (
                <div key={i} className="block overflow-hidden">
                  <span className={`block ${i === slide.accent ? 'shimmer-gold' : ''}`}>
                    {line}
                  </span>
                </div>
              ))}
            </h1>

            <p key={`sub-${animKey}`} className="text-gray-300 text-lg md:text-xl mb-12 leading-relaxed max-w-xl"
              style={{ animation: 'fadeInUp 0.7s 0.2s ease forwards', opacity: 0 }}>
              {slide.sub}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 mb-10">
              <Link to="/catalog"
                className="btn-gold group flex items-center gap-2.5 text-[#0F1A14] font-black px-8 py-4 rounded-2xl text-base">
                Переглянути каталог
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <button onClick={onCallbackClick}
                className="group flex items-center gap-2.5 border border-white/20 hover:border-[#C9A227]/60 text-white hover:text-[#C9A227] font-bold px-8 py-4 rounded-2xl text-base transition-all glass-dark hover:bg-[#C9A227]/5">
                <Play size={16} className="text-[#C9A227]" />
                Безкоштовна консультація
              </button>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-4">
              <div className="w-px h-10 bg-white/10" />
              <div>
                <a href="tel:0971170854"
                  className="block text-2xl font-black text-white hover:text-[#C9A227] transition-colors tracking-wide">
                  097 117 08 54
                </a>
                <span className="text-gray-500 text-xs tracking-widest uppercase">Назар — консультант</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 z-20 hidden md:flex flex-col gap-2">
        {slides.map((_, i) => (
          <button key={i} onClick={() => { setCurrent(i); setAnimKey(k => k + 1); }}
            className={`transition-all duration-300 rounded-full ${i === current ? 'h-8 w-1 bg-[#C9A227]' : 'h-4 w-1 bg-white/20 hover:bg-white/40'}`} />
        ))}
      </div>

      {/* Mobile dots */}
      <div className="absolute bottom-28 left-1/2 -translate-x-1/2 flex gap-2 z-20 md:hidden">
        {slides.map((_, i) => (
          <button key={i} onClick={() => { setCurrent(i); setAnimKey(k => k + 1); }}
            className={`transition-all duration-300 rounded-full h-1.5 ${i === current ? 'w-8 bg-[#C9A227]' : 'w-2 bg-white/30'}`} />
        ))}
      </div>

      {/* Bottom badges bar */}
      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 glass-dark border border-white/5 rounded-t-2xl overflow-hidden">
            {badges.map(({ icon: BadgeIcon, label }, i) => (
              <div key={label} className={`flex items-center gap-3 px-6 py-5 ${i < 3 ? 'border-r border-white/5' : ''} hover:bg-white/5 transition-colors`}>
                <div className="w-10 h-10 rounded-xl bg-[#C9A227]/15 border border-[#C9A227]/20 flex items-center justify-center flex-shrink-0">
                  <BadgeIcon size={18} className="text-[#C9A227]" />
                </div>
                <span className="text-white text-sm font-semibold">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-15px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}