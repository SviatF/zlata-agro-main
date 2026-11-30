import { Truck, CreditCard, Shield, Wrench, ArrowRight } from 'lucide-react';

const cards = [
  {
    icon: Truck,
    title: 'Доставка по Україні',
    gradient: 'from-emerald-500/20 to-emerald-500/5',
    border: 'border-emerald-500/20',
    iconColor: 'text-emerald-400',
    glow: 'bg-emerald-500/20',
    items: ['Власний автопарк — без посередників', 'Великогабаритна техніка', 'Точні терміни та відстеження', 'Страхування вантажу'],
  },
  {
    icon: CreditCard,
    title: 'Зручна оплата',
    gradient: 'from-blue-500/20 to-blue-500/5',
    border: 'border-blue-500/20',
    iconColor: 'text-blue-400',
    glow: 'bg-blue-500/20',
    items: ['Оплата при отриманні', 'Безготівковий розрахунок', 'Часткова передоплата', 'Кредит та розстрочка'],
  },
  {
    icon: Shield,
    title: 'Гарантія якості',
    gradient: 'from-[#C9A227]/20 to-[#C9A227]/5',
    border: 'border-[#C9A227]/20',
    iconColor: 'text-[#C9A227]',
    glow: 'bg-[#C9A227]/20',
    items: ['Офіційний гарантійний талон', 'До 99 місяців гарантії', 'Гарантія на навісне', 'Заводські дефекти'],
  },
  {
    icon: Wrench,
    title: 'Сервіс',
    gradient: 'from-purple-500/20 to-purple-500/5',
    border: 'border-purple-500/20',
    iconColor: 'text-purple-400',
    glow: 'bg-purple-500/20',
    items: ['Власний штат механіків', 'Гарантійний ремонт', 'Виїзне обслуговування', 'Оригінальні запчастини'],
  },
];

export default function DeliveryGuarantee() {
  return (
    <section id="delivery" className="py-28 bg-[#F5F3EE] relative overflow-hidden">
      {/* Subtle pattern */}
      <div className="absolute inset-0 opacity-30"
        style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #C9A227 1px, transparent 0)', backgroundSize: '40px 40px' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-[#0F1A14]/8 border border-[#0F1A14]/10 rounded-full px-4 py-1.5 mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C9A227]" />
            <span className="text-[#0F1A14] text-xs font-bold tracking-widest uppercase">Умови роботи</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-[#0F1A14] leading-tight mb-4">
            Доставка та<br /><span className="text-[#C9A227]">гарантія</span>
          </h2>
          <p className="text-gray-500 max-w-lg mx-auto text-base leading-relaxed">
            Супроводжуємо клієнта на кожному етапі — від вибору до сервісного обслуговування.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {cards.map(card => (
            <div key={card.title}
              className={`group relative bg-white rounded-2xl p-7 border ${card.border} hover:shadow-2xl transition-all duration-400 overflow-hidden card-hover-lift`}>
              {/* Gradient bg */}
              <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-400`} />

              <div className="relative">
                {/* Icon */}
                <div className="relative w-14 h-14 mb-6">
                  <div className={`absolute inset-0 ${card.glow} rounded-2xl blur-lg group-hover:blur-xl transition-all opacity-50`} />
                  <div className={`relative w-14 h-14 bg-gradient-to-br ${card.gradient} border ${card.border} rounded-2xl flex items-center justify-center`}>
                    <card.icon size={24} className={card.iconColor} />
                  </div>
                </div>

                <h3 className="font-black text-[#0F1A14] text-xl mb-5">{card.title}</h3>

                <ul className="space-y-2.5">
                  {card.items.map(item => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-gray-500 group-hover:text-gray-700 transition-colors">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#C9A227] mt-1.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}