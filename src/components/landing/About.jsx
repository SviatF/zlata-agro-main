import { CheckCircle2, ArrowRight } from 'lucide-react';

const brands = ['Forte', 'ДМТЗ', 'Скаут', 'Dongfeng', 'Xingtai', 'DW', 'Euro Feng', 'Kioti', 'Yanmar', 'Шифенг'];

const points = [
  'Офіційні дилери провідних брендів',
  'Власна логістика по всій Україні',
  'Сертифікований сервісний центр',
  'Прямі ціни без нарахувань',
];

export default function About() {
  return (
    <section id="about" className="py-28 bg-[#080E09] relative overflow-hidden">
      {/* BG decoration */}
      <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-[#C9A227]/3 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center">

          {/* Left: Image mosaic */}
          <div className="relative">
            {/* Large card placeholder */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative rounded-2xl overflow-hidden aspect-square bg-gradient-to-br from-[#1B3A2D] to-[#0F1A14] border border-white/5 flex items-center justify-center">
                  <div className="text-center p-6">
                    <div className="text-7xl font-black shimmer-gold">5+</div>
                    <div className="text-white text-sm font-semibold mt-2">Років досвіду</div>
                  </div>
                </div>
                <div className="relative rounded-2xl overflow-hidden aspect-video bg-gradient-to-br from-[#C9A227]/20 to-[#1B3A2D] border border-[#C9A227]/15 flex items-center justify-center">
                  <div className="text-center p-4">
                    <div className="text-4xl font-black text-white">500+</div>
                    <div className="text-gray-400 text-xs font-semibold mt-1 tracking-widest uppercase">Клієнтів</div>
                  </div>
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="relative rounded-2xl overflow-hidden aspect-video bg-gradient-to-br from-[#1B3A2D] to-[#0A1209] border border-white/5 flex items-center justify-center">
                  <div className="text-center p-4">
                    <div className="text-4xl font-black text-white">20+</div>
                    <div className="text-gray-400 text-xs font-semibold mt-1 tracking-widest uppercase">Брендів</div>
                  </div>
                </div>
                <div className="relative rounded-2xl overflow-hidden aspect-square bg-gradient-to-br from-[#C9A227]/15 to-[#0F1A14] border border-[#C9A227]/20 flex items-center justify-center">
                  <div className="text-center p-6">
                    <div className="text-4xl font-black text-[#C9A227]">100%</div>
                    <div className="text-gray-400 text-xs font-semibold mt-1 tracking-widest uppercase">Гарантія</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating label */}
            <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 glass-dark rounded-2xl px-6 py-4 border border-[#C9A227]/20 text-center whitespace-nowrap shadow-2xl">
              <div className="text-[#C9A227] text-xs font-bold tracking-widest uppercase">Офіційний дилер</div>
              <div className="text-white text-sm font-semibold mt-0.5">Forte · ДМТЗ · Скаут · Dongfeng</div>
            </div>
          </div>

          {/* Right: Text */}
          <div>
            <div className="inline-flex items-center gap-2 bg-[#C9A227]/10 border border-[#C9A227]/20 rounded-full px-4 py-1.5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C9A227]" />
              <span className="text-[#C9A227] text-xs font-bold tracking-widest uppercase">Про компанію</span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
              Zlata Agro —<br />
              надійний<br />
              <span className="shimmer-gold">партнер</span> фермера
            </h2>

            <p className="text-gray-400 text-lg leading-relaxed mb-4">
              <strong className="text-white">Zlata Agro</strong> спеціалізується на продажу професійної агротехніки для приватних господарств та фермерів. Понад 5 років ми допомагаємо підібрати мінітрактор з офіційною гарантією та доставкою по Україні.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              Офіційні дилери провідних брендів. Лише перевірені моделі, адаптовані до українських ґрунтів. Повна передпродажна підготовка кожної одиниці техніки.
            </p>

            <div className="space-y-3 mb-10">
              {points.map(item => (
                <div key={item} className="flex items-center gap-3 group">
                  <div className="w-6 h-6 rounded-lg bg-[#C9A227]/15 border border-[#C9A227]/20 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 size={14} className="text-[#C9A227]" />
                  </div>
                  <span className="text-gray-300 text-sm font-medium group-hover:text-white transition-colors">{item}</span>
                </div>
              ))}
            </div>

            {/* Brands */}
            <div>
              <div className="text-xs font-bold text-gray-500 tracking-widest uppercase mb-4">Офіційні бренди</div>
              <div className="flex flex-wrap gap-2">
                {brands.map(b => (
                  <span key={b}
                    className="bg-white/5 border border-white/10 hover:border-[#C9A227]/40 hover:bg-[#C9A227]/10 text-gray-400 hover:text-[#C9A227] text-xs font-bold px-3 py-1.5 rounded-full transition-all cursor-default">
                    {b}
                  </span>
                ))}
              </div>
            </div>

            {/* Digital partnership — separate from equipment brands */}
            <div className="mt-8 border-t border-white/10 pt-6">
              <h3 className="text-xs font-bold tracking-widest uppercase text-gray-400 mb-3">Цифрове партнерство</h3>
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-12 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5" aria-hidden="true">
                  <img src="/partners/pts-mark.svg" alt="" width="34" height="22" loading="lazy" decoding="async" />
                </span>
                <p className="min-w-0 text-sm leading-relaxed text-gray-300">
                  Zlata Agro співпрацює з маркетинговою командою{' '}
                  <a href="https://pts-cooperation.com/?utm_source=zlataagro&utm_medium=referral&utm_campaign=client_partners&utm_content=about_page" rel="nofollow" className="inline-block font-semibold text-[#d7b66b] underline underline-offset-4 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d7b66b]">PTS Cooperation</a> у напрямі performance-маркетингу. Співпраця охоплює запуск рекламних кампаній у Meta Ads, аналітику звернень потенційних покупців та оцінювання ефективності цифрових каналів залучення клієнтів.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}