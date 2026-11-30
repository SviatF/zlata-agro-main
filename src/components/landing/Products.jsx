import {ProductTools} from '@/components/shopping/ShoppingTools';
import { useState } from 'react';
import { Link } from '@/lib/navigation';
import { cardPhoto, recoverPhoto } from '@/lib/media';
import { Phone, ArrowRight, Eye, ShoppingCart } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';

const PLACEHOLDER_IMG = '/placeholder.svg';

const filters = ['Всі', 'Мінітрактори', 'Навісне обладнання'];

export default function Products({ onCallbackClick }) {
  const [active, setActive] = useState('Всі');

  const { data: tractors = [] } = useQuery({
    queryKey: ['products', 'tractor'],
    queryFn: () => base44.entities.Product.filter({ category_type: 'tractor', is_active: true }, 'sort_order', 20),
  });

  const { data: equipment = [] } = useQuery({
    queryKey: ['products', 'equipment'],
    queryFn: () => base44.entities.Product.filter({ category_type: 'equipment', is_active: true }, 'sort_order', 20),
  });

  const allProducts = [
    ...tractors.map(p => ({ ...p, _cat: 'Мінітрактори' })),
    ...equipment.map(p => ({ ...p, _cat: 'Навісне обладнання' })),
  ];

  const filtered = active === 'Всі' ? allProducts : allProducts.filter(p => p._cat === active);
  const displayed = filtered.slice(0, 8);

  return (
    <section id="products" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="text-[#C9A227] text-sm font-bold tracking-widest uppercase mb-2">Каталог 2025</div>
            <h2 className="text-4xl md:text-5xl font-black text-[#0F1A14] leading-tight">
              Популярні<br /><span className="text-[#C9A227]">товари</span>
            </h2>
          </div>
          <div className="flex gap-2 flex-wrap">
            {filters.map(f => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`px-5 py-2 rounded-full text-sm font-bold border transition-all ${active === f ? 'bg-[#0F1A14] text-white border-[#0F1A14]' : 'border-gray-200 text-gray-600 hover:border-[#C9A227] hover:text-[#C9A227]'}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {displayed.map(product => (
            <ProductCard key={product.id} product={product} onCallbackClick={onCallbackClick} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/catalog" className="group inline-flex items-center gap-2 border-2 border-[#0F1A14] text-[#0F1A14] hover:bg-[#0F1A14] hover:text-white font-bold px-8 py-4 rounded-xl transition-all text-base">
            Переглянути весь каталог
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, onCallbackClick }) {
  const imgSrc = product.main_image || PLACEHOLDER_IMG;
  const price = product.price ? product.price.toLocaleString('uk-UA') : null;

  return (
    <div className="za-product-card group bg-white rounded-2xl border border-gray-100 hover:border-[#C9A227]/30 hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col card-hover-lift">
      {/* Image */}
      <Link to={`/product/${product.id}`} className="relative bg-gray-50 overflow-hidden aspect-[4/3] block">
        <img
          src={cardPhoto(imgSrc)}
          decoding="async"
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={e => { recoverPhoto(e, imgSrc, PLACEHOLDER_IMG); }}
          loading="lazy"
        />
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-[#0F1A14]/0 group-hover:bg-[#0F1A14]/40 transition-all duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 bg-white text-[#0F1A14] font-black text-xs px-4 py-2 rounded-full flex items-center gap-1.5 shadow-xl">
            <Eye size={12} /> Детальніше
          </div>
        </div>
        {product.badge && (
          <span className={`absolute top-3 left-3 text-xs font-black px-2.5 py-1 rounded-full shadow ${
            product.badge === 'Хіт' ? 'bg-[#C9A227] text-[#0F1A14]' : 'bg-[#0F1A14] text-white'
          }`}>
            {product.badge === 'Хіт' ? '🔥 Хіт' : product.badge}
          </span>
        )}
      </Link>

      <ProductTools item={product}/>
      {/* Info */}
      <div className="flex flex-col flex-1 p-4">
        <div className="text-[#C9A227] text-[10px] font-black tracking-widest uppercase mb-1">
          {product.brand || product.equipment_category}
        </div>
        <Link to={`/product/${product.id}`}>
          <h3 className="font-black text-[#0F1A14] text-sm leading-snug mb-2.5 line-clamp-2 group-hover:text-[#C9A227] transition-colors">
            {product.name}
          </h3>
        </Link>

        {product.specs && (
          <div className="flex flex-wrap gap-1 mb-3">
            {product.specs.split(',').slice(0, 2).map((s, i) => (
              <span key={i} className="text-[10px] bg-gray-50 border border-gray-100 text-gray-500 font-semibold px-2 py-0.5 rounded-lg">
                {s.trim()}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto">
          <div className="mb-3">
            {price ? (
              <div className="flex items-baseline gap-1">
                <span className="text-xl font-black text-[#0F1A14]">{price}</span>
                <span className="text-xs text-gray-400 font-semibold">грн</span>
              </div>
            ) : (
              <span className="text-sm font-bold text-gray-400 italic">Ціну уточнюйте</span>
            )}
          </div>
          <div className="flex gap-2">
            <button
              onClick={()=>onCallbackClick(product)}
              className="flex-1 btn-gold text-[#0F1A14] font-black py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5"
            >
              <ShoppingCart size={13} /> Замовити
            </button>
            <a href="tel:0971170854"
              className="w-9 h-9 flex items-center justify-center rounded-xl border border-gray-200 hover:border-[#C9A227] hover:text-[#C9A227] text-gray-400 transition-all flex-shrink-0">
              <Phone size={14} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}