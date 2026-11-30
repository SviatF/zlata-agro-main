import { ArrowRight } from 'lucide-react';

const cats = [
  {
    title: 'Мінітрактори',
    desc: 'Потужні мінітрактори від 24 до 55 к.с. для будь-яких угідь',
    img: 'https://media.base44.com/images/public/6a0f64c852e104fedcac396a/f03e1c86d_generated_image.png',
    count: '20+ моделей',
    color: 'from-[#0F1A14] to-[#1B3A2D]',
  },
  {
    title: 'Навісне обладнання',
    desc: 'Плуги, фрези, сівалки, косарки та мульчери для вашого трактора',
    img: 'https://media.base44.com/images/public/6a0f64c852e104fedcac396a/b5133b06e_generated_image.png',
    count: '50+ найменувань',
    color: 'from-[#1B2C1B] to-[#2D4A2D]',
  },
  {
    title: 'Trade-In трактори',
    desc: 'Обміняйте старий трактор на новий з мінімальною доплатою',
    img: 'https://media.base44.com/images/public/6a0f64c852e104fedcac396a/ee66ceaaf_generated_image.png',
    count: 'Вигідні умови',
    color: 'from-[#2A1A00] to-[#4A3000]',
  },
  {
    title: 'Запчастини',
    desc: 'Оригінальні запчастини та витратні матеріали з гарантією',
    img: 'https://media.base44.com/images/public/6a0f64c852e104fedcac396a/263dca857_generated_image.png',
    count: '500+ позицій',
    color: 'from-[#1a1a2e] to-[#2d2d4a]',
  },
];

export default function Categories() {
  return (
    <section id="categories" className="py-24 bg-[#F8F6F0]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
          <div>
            <div className="text-[#C9A227] text-sm font-bold tracking-widest uppercase mb-2">Каталог техніки</div>
            <h2 className="text-4xl md:text-5xl font-black text-[#0F1A14] leading-tight">Категорії<br /><span className="text-[#C9A227]">товарів</span></h2>
          </div>
          <p className="text-gray-500 max-w-sm text-sm leading-relaxed">
            Понад 100 найменувань техніки та обладнання для вашого господарства. Все в одному місці.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {cats.map((cat) => (
            <div
              key={cat.title}
              onClick={() => document.querySelector('#products')?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative overflow-hidden rounded-2xl cursor-pointer aspect-[3/4] bg-gray-900"
            >
              <img
                src={cat.img}
                alt={cat.title}
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 group-hover:scale-105 transition-all duration-500"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${cat.color} opacity-70`} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <span className="text-[#C9A227] text-xs font-bold tracking-widest uppercase mb-2 opacity-80">{cat.count}</span>
                <h3 className="text-white text-xl font-black mb-2 leading-tight">{cat.title}</h3>
                <p className="text-gray-300 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  {cat.desc}
                </p>
                <div className="mt-4 flex items-center gap-2 text-[#C9A227] text-sm font-bold">
                  Переглянути
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}