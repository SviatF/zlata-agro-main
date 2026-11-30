import { Phone, Mail, MapPin, Instagram, Facebook, Youtube, ArrowUpRight } from 'lucide-react';

const navGroups = [
  {
    title: 'Каталог',
    links: ['Мінітрактори', 'Навісне обладнання', 'Запчастини', 'Trade-In трактори'],
  },
  {
    title: 'Інформація',
    links: ['Про компанію', 'Доставка і оплата', 'Гарантія', 'Контакти'],
  },
  {
    title: 'Бренди',
    links: ['Forte', 'ДМТЗ', 'Скаут', 'Dongfeng', 'Xingtai'],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#050C06] text-gray-500 relative overflow-hidden">
      {/* Top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-[#C9A227]/30 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px bg-[#C9A227]/40 blur-sm" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="relative w-11 h-11">
                <div className="absolute inset-0 bg-[#C9A227]/30 rounded-xl blur-md" />
                <div className="relative w-11 h-11 bg-gradient-to-br from-[#C9A227] to-[#9b7a1a] rounded-xl flex items-center justify-center">
                  <span className="text-[#0F1A14] font-black text-sm">ZA</span>
                </div>
              </div>
              <div>
                <div className="text-white font-black text-xl tracking-tight">ZLATA<span className="text-[#C9A227]"> AGRO</span></div>
                <div className="text-gray-600 text-xs tracking-widest uppercase">Агротехніка України</div>
              </div>
            </div>

            <p className="text-sm leading-relaxed mb-6 max-w-xs text-gray-500">
              Надійний постачальник мінітракторів та агротехніки по всій Україні. Офіційні дилери провідних брендів.
            </p>

            <div className="space-y-2.5">
              <a href="tel:0971170854" className="flex items-center gap-2.5 text-sm hover:text-[#C9A227] transition-colors group">
                <div className="w-7 h-7 rounded-lg bg-white/5 group-hover:bg-[#C9A227]/10 flex items-center justify-center transition-colors">
                  <Phone size={13} className="text-[#C9A227]" />
                </div>
                097 117 08 54 — Назар
              </a>
              <a href="tel:0679844411" className="flex items-center gap-2.5 text-sm hover:text-[#C9A227] transition-colors group">
                <div className="w-7 h-7 rounded-lg bg-white/5 group-hover:bg-[#C9A227]/10 flex items-center justify-center transition-colors">
                  <Phone size={13} className="text-[#C9A227]" />
                </div>
                067 984 44 11 — Василь
              </a>
              <a href="mailto:vladovskijnazarij@gmail.com" className="flex items-center gap-2.5 text-sm hover:text-[#C9A227] transition-colors group break-all">
                <div className="w-7 h-7 rounded-lg bg-white/5 group-hover:bg-[#C9A227]/10 flex items-center justify-center flex-shrink-0 transition-colors">
                  <Mail size={13} className="text-[#C9A227]" />
                </div>
                vladovskijnazarij@gmail.com
              </a>
              <div className="flex items-start gap-2.5 text-sm">
                <div className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin size={13} className="text-[#C9A227]" />
                </div>
                вул. Василя Стуса 43, смт Стоянів, Львівська обл.
              </div>
            </div>

            {/* Social */}
            <div className="flex gap-2.5 mt-6">
              {[
                { Ic: Instagram },
                { Ic: Facebook },
                { Ic: Youtube },
              ].map(({ Ic }, i) => (
                <a key={i} href="#"
                  className="w-9 h-9 bg-white/5 hover:bg-[#C9A227] border border-white/8 rounded-xl flex items-center justify-center text-gray-500 hover:text-[#0F1A14] transition-all">
                  <Ic size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav groups */}
          {navGroups.map(group => (
            <div key={group.title}>
              <h4 className="text-white font-black text-sm mb-5 tracking-wide">{group.title}</h4>
              <ul className="space-y-2.5">
                {group.links.map(link => (
                  <li key={link}>
                    <a href="#" className="text-sm hover:text-[#C9A227] transition-colors flex items-center gap-1 group">
                      {link}
                      <ArrowUpRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity text-[#C9A227]" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-gray-600">
          <span>Пн–Пт: 09:00–19:00 &nbsp;·&nbsp; Сб: 10:00–18:00 &nbsp;·&nbsp; Нд: вихідний</span>
          <span>© {new Date().getFullYear()} Zlata Agro. Всі права захищені.</span>
        </div>
      </div>
    </footer>
  );
}