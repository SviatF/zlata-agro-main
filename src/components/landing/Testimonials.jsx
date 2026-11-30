import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Василь Петрович',
    role: 'Фермер, Київська обл.',
    text: 'Купив мінітрактор SCOUT TY-404. Доставили швидко, прямо у двір. Механік провів передпродажну підготовку прямо на місці. Технікою задоволений, рекомендую компанію!',
    rating: 5,
    initials: 'ВП',
    color: 'bg-green-600',
  },
  {
    name: 'Іван Коваленко',
    role: 'Приватне господарство, Львівська обл.',
    text: 'Скористався Trade-In — здав старий трактор і доплатив за новий ДМТЗ 544X. Все оформили чисто, без бюрократії. Ціна обміну чесна. Дуже зручна послуга!',
    rating: 5,
    initials: 'ІК',
    color: 'bg-blue-600',
  },
  {
    name: 'Олексій Стеценко',
    role: 'Агрогосподарство, Полтавська обл.',
    text: 'Назар дуже допоміг підібрати техніку під наші потреби. Взяли Forte RD-244 + навісне обладнання. Якість відмінна, гарантія є. Однозначно звернуся ще раз.',
    rating: 5,
    initials: 'ОС',
    color: 'bg-amber-600',
  },
  {
    name: 'Микола Бойченко',
    role: 'Фермер, Вінницька обл.',
    text: 'Дуже задоволений сервісом компанії. Замовив ґрунтофрезу ФН-1,4. Доставка швидка, товар відповідає опису. Буду замовляти ще запчастини.',
    rating: 5,
    initials: 'МБ',
    color: 'bg-purple-600',
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <div className="text-[#C9A227] text-sm font-bold tracking-widest uppercase mb-3">Відгуки клієнтів</div>
          <h2 className="text-4xl md:text-5xl font-black text-[#0F1A14] mb-4">
            Що кажуть наші<br /><span className="text-[#C9A227]">клієнти</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Реальні відгуки від задоволених власників техніки Zlata Agro.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((r) => (
            <div key={r.name} className="bg-[#F8F6F0] rounded-2xl p-8 relative hover:shadow-lg transition-shadow">
              <Quote size={40} className="absolute top-6 right-8 text-[#C9A227]/20" />
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-12 h-12 rounded-full ${r.color} flex items-center justify-center text-white font-black text-sm flex-shrink-0`}>
                  {r.initials}
                </div>
                <div>
                  <div className="font-bold text-[#0F1A14]">{r.name}</div>
                  <div className="text-gray-500 text-sm">{r.role}</div>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} size={14} className="fill-[#C9A227] text-[#C9A227]" />
                  ))}
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed text-sm">{r.text}</p>
            </div>
          ))}
        </div>

        {/* Trust bar */}
        <div className="mt-16 bg-[#0F1A14] rounded-2xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { val: '4.9/5', label: 'Середня оцінка', sub: 'За відгуками клієнтів' },
            { val: '500+', label: 'Клієнтів', sub: 'По всій Україні' },
            { val: '98%', label: 'Рекомендують', sub: 'Наших послуг' },
            { val: '5+', label: 'Років роботи', sub: 'На ринку агротехніки' },
          ].map(s => (
            <div key={s.label}>
              <div className="text-3xl font-black text-[#C9A227] mb-1">{s.val}</div>
              <div className="text-white font-bold text-sm">{s.label}</div>
              <div className="text-gray-500 text-xs mt-1">{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}