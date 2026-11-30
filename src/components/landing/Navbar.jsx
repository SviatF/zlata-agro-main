import { useState, useEffect } from 'react';
import { Link } from '@/lib/navigation';
import { Menu, X, Phone, ChevronDown } from 'lucide-react';

const navLinks = [
  { label: 'Каталог', href: '#products', sub: ['Мінітрактори', 'Навісне обладнання', 'Запчастини', 'Trade-In'] },
  { label: 'Доставка', href: '#delivery' },
  { label: 'Trade-In', href: '#tradein' },
  { label: 'Про нас', href: '#about' },
  { label: 'Контакти', href: '#contact' },
];

export default function Navbar({ onCallbackClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (href) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`za-nav fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled
        ? 'bg-[#0A1209]/95 backdrop-blur-xl border-b border-white/5'
        : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-18 py-4">
        {/* Logo */}
        <a href="#" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 flex-shrink-0">
            <div className="absolute inset-0 bg-[#C9A227]/30 rounded-xl blur-md group-hover:blur-lg transition-all" />
            <div className="relative w-10 h-10 bg-gradient-to-br from-[#C9A227] to-[#9b7a1a] rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-[#0F1A14] font-black text-sm tracking-tight">ZA</span>
            </div>
          </div>
          <div className="leading-none">
            <div className="font-black text-lg tracking-tight text-white">ZLATA<span className="text-[#C9A227]"> AGRO</span></div>
            <div className="text-[10px] tracking-widest uppercase text-gray-400 mt-0.5">Агротехніка України</div>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map(link => (
            <div key={link.label} className="relative group">
              <button
                onClick={() => scrollTo(link.href)}
                className="flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 transition-all"
              >
                {link.label}
                {link.sub && <ChevronDown size={12} className="mt-0.5 text-gray-500" />}
              </button>
              {link.sub && (
                <div className="absolute top-full left-0 mt-2 w-52 glass-dark rounded-2xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 shadow-2xl">
                  {link.sub.map(s => (
                    <button key={s} onClick={() => scrollTo('#products')}
                      className="block w-full text-left px-4 py-2.5 text-sm text-gray-300 hover:text-[#C9A227] hover:bg-white/5 transition-colors">
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-2">
          <a href="tel:0971170854" className="flex items-center gap-1.5 text-sm font-bold text-white hover:text-[#C9A227] transition-colors whitespace-nowrap">
            <Phone size={14} className="text-[#C9A227]" />
            097 117 08 54
          </a>
          <button onClick={onCallbackClick}
            className="btn-gold text-[#0F1A14] font-black text-sm px-4 py-2.5 rounded-xl whitespace-nowrap">
            Замовити дзвінок
          </button>
        </div>

        {/* Mobile burger */}
        <button aria-label="Меню" aria-expanded={mobileOpen} onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden w-10 h-10 flex items-center justify-center text-white hover:text-[#C9A227] transition-colors">
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div data-za-menu-open className="lg:hidden glass-dark border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 py-4 space-y-1">
            {navLinks.map(link => (
              <button key={link.label} onClick={() => scrollTo(link.href)}
                className="block w-full text-left px-4 py-3 rounded-xl text-gray-300 font-medium hover:bg-white/5 hover:text-[#C9A227] transition-all text-sm">
                {link.label}
              </button>
            ))}
            <div className="pt-3 border-t border-white/10 space-y-2">
              <a href="tel:0971170854" className="flex items-center gap-2 px-4 py-3 text-white font-bold text-sm">
                <Phone size={16} className="text-[#C9A227]" /> 097 117 08 54
              </a>
              <button onClick={onCallbackClick}
                className="w-full btn-gold text-[#0F1A14] font-black py-3 rounded-xl text-sm">
                Замовити дзвінок
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}