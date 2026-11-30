import {ProductTools} from '@/components/shopping/ShoppingTools';
import { Phone, ShoppingCart, Eye } from 'lucide-react';
import { Link } from '@/lib/navigation';
import { cardPhoto, recoverPhoto } from '@/lib/media';

const PLACEHOLDER_IMG = '/placeholder.svg';

const formatPrice = (price) => {
  if (!price) return null;
  return price.toLocaleString('uk-UA');
};

export default function CatalogCard({ item, onOrder }) {
  const price = formatPrice(item.price);
  const imgSrc = item.main_image || item.img || PLACEHOLDER_IMG;
  const showLoading = false;

  return (
    <div className="za-product-card group relative bg-white rounded-2xl overflow-hidden border border-gray-100/80 hover:border-[#C9A227]/40 transition-all duration-400 flex flex-col card-hover-lift"
      style={{ boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>

      {/* Image area */}
      <Link to={`/product/${item.id}`} className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 aspect-[4/3] block flex-shrink-0">
        {showLoading ? (
          <div className="w-full h-full flex items-center justify-center bg-gray-100 animate-pulse">
            <div className="w-12 h-12 rounded-full border-4 border-[#C9A227]/30 border-t-[#C9A227] animate-spin" />
          </div>
        ) : (
          <img
            src={cardPhoto(imgSrc)}
            decoding="async"
            alt={item.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-600"
            style={{ transition: 'transform 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)' }}
            loading="lazy"
            onError={e => {
              recoverPhoto(e, imgSrc, PLACEHOLDER_IMG);
            }}
          />
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-[#0F1A14]/0 group-hover:bg-[#0F1A14]/40 transition-all duration-400 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-300 bg-white text-[#0F1A14] font-black text-xs px-5 py-2.5 rounded-full flex items-center gap-2 shadow-xl">
            <Eye size={13} /> Детальніше
          </div>
        </div>

        {/* Badge */}
        {item.badge && (
          <div className="absolute top-3 left-3">
            <span className={`text-xs font-black px-3 py-1 rounded-full shadow-lg ${
              item.badge === 'Хіт'
                ? 'bg-[#C9A227] text-[#0F1A14]'
                : 'bg-[#0F1A14] text-white'
            }`}>
              {item.badge === 'Хіт' ? '🔥 Хіт' : item.badge}
            </span>
          </div>
        )}

        {/* Price floating badge */}
        {price && (
          <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
            <div className="bg-[#C9A227] text-[#0F1A14] font-black text-xs px-3 py-1.5 rounded-xl shadow-lg">
              {price} грн
            </div>
          </div>
        )}
      </Link>

      <ProductTools item={item}/>
      {/* Body */}
      <div className="p-4 flex flex-col flex-1">
        {/* Brand / category */}
        <div className="text-[10px] text-[#C9A227] font-black tracking-widest uppercase mb-1.5">
          {item.brand || item.category}
        </div>

        {/* Name */}
        <Link to={`/product/${item.id}`}>
          <h3 className="font-black text-[#0F1A14] text-sm leading-snug mb-2.5 line-clamp-2 group-hover:text-[#C9A227] transition-colors">
            {item.name}
          </h3>
        </Link>

        {/* Specs chips */}
        {item.specs && (
          <div className="flex flex-wrap gap-1 mb-3">
            {item.specs.split(',').map((s, i) => (
              <span key={i} className="text-[10px] bg-gray-50 border border-gray-100 text-gray-500 font-semibold px-2 py-0.5 rounded-lg">
                {s.trim()}
              </span>
            ))}
          </div>
        )}

        {/* Price + buttons */}
        <div className="mt-auto">
          {/* Price row */}
          <div className="flex items-center justify-between mb-3">
            {price ? (
              <div className="flex items-baseline gap-1">
                <span className="text-xl font-black text-[#0F1A14]">{price}</span>
                <span className="text-xs text-gray-400 font-semibold">грн</span>
              </div>
            ) : (
              <span className="text-sm font-bold text-gray-400 italic">Ціну уточнюйте</span>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex gap-2">
            <button
              onClick={onOrder}
              className="flex-1 btn-gold text-[#0F1A14] font-black text-xs py-2.5 rounded-xl flex items-center justify-center gap-1.5">
              <ShoppingCart size={13} />
              Замовити
            </button>
            <a href="tel:0971170854"
              className="w-10 h-10 rounded-xl border-2 border-gray-100 hover:border-[#C9A227] hover:bg-[#C9A227]/5 flex items-center justify-center transition-all text-gray-400 hover:text-[#C9A227] flex-shrink-0">
              <Phone size={14} />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}