import {ProductTools,RecentProducts,TrackProduct} from '@/components/shopping/ShoppingTools';
import {productDescription} from '@/lib/product-seo.mjs';
import { useState } from 'react';
import { Link, useParams } from '@/lib/navigation';
import { ArrowLeft, Phone, ShoppingCart, ChevronRight, Shield, Truck, RefreshCw } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import CallbackModal from '../components/landing/CallbackModal';
import FloatingButtons from '../components/landing/FloatingButtons';
import ProductImageCarousel from '../components/catalog/ProductImageCarousel';

const PLACEHOLDER_IMG = 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80';
const formatPrice = (price) => price ? price.toLocaleString('uk-UA') + ' грн' : 'Ціну уточнюйте';

const getTractorSpecs = (item) => [
  { label: 'Бренд', value: item.brand || '—' },
  { label: 'Потужність', value: item.power_hp ? `${item.power_hp} к.с.` : '—' },
  { label: 'Привід', value: item.drive_type || '—' },
  { label: 'Гарантія', value: item.warranty || '—' },
  { label: 'Тип палива', value: item.fuel_type || '—' },
  { label: 'Доставка', value: item.delivery || '—' },
].filter(s => s.value && s.value !== '—');

const getEquipmentSpecs = (item) => [
  { label: 'Категорія', value: item.equipment_category || item.category || '—' },
  { label: 'Параметри', value: item.parameters || item.specs || '—' },
  { label: 'Гарантія', value: item.warranty || '—' },
  { label: 'Доставка', value: item.delivery || '—' },
  { label: 'Виробник', value: item.manufacturer_country || '—' },
  { label: 'Сумісність', value: item.compatibility || '—' },
].filter(s => s.value && s.value !== '—');

export default function ProductDetail({initialProductId} = {}) {
  const params = useParams();
  const productId = initialProductId || params.productId;
  const [showModal, setShowModal] = useState(false);

  const { data: item, isLoading } = useQuery({
    queryKey: ['product', productId],
    enabled: !!productId,
    queryFn: async () => {
      const results = await base44.entities.Product.filter({ id: productId });
      return results[0] || null;
    },
  });

  if (!productId || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F6F0]">
        <div className="w-8 h-8 border-4 border-gray-200 border-t-[#C9A227] rounded-full animate-spin" />
      </div>
    );
  }

  if (!item) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F6F0]">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Товар не знайдено</p>
          <Link to="/catalog" className="text-[#C9A227] font-bold hover:underline">← Повернутись до каталогу</Link>
        </div>
      </div>
    );
  }

  const isTractor = item.category_type === 'tractor';
  const specs = isTractor ? getTractorSpecs(item) : getEquipmentSpecs(item);
  const description = productDescription(item);

  // Build images array: main_image first, then gallery
  const images = [
    item.main_image,
    ...(item.gallery || []),
  ].filter(Boolean);
  const displayImages = images.length > 0 ? images : [PLACEHOLDER_IMG];

  return (
    <div className="za-premium za-product min-h-screen bg-[#F8F6F0]">
      <TrackProduct id={item.id}/>
      {/* Top nav */}
      <div className="bg-[#0F1A14]">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 bg-[#C9A227]/20 border border-[#C9A227]/40 rounded-lg flex items-center justify-center">
              <span className="text-[#C9A227] font-black text-xs">ZA</span>
            </div>
            <div className="font-black text-base tracking-tight text-white">ZLATA<span className="text-[#C9A227]"> AGRO</span></div>
          </Link>
          <a href="tel:0971170854" className="flex items-center gap-1.5 text-sm font-semibold text-white hover:text-[#C9A227] transition-colors">
            <Phone size={14} className="text-[#C9A227]" /> 097 117 08 54
          </a>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center gap-2 text-sm text-gray-400">
        <Link to="/" className="hover:text-[#C9A227] transition-colors">Головна</Link>
        <ChevronRight size={13} />
        <Link to="/catalog" className="hover:text-[#C9A227] transition-colors">Каталог</Link>
        <ChevronRight size={13} />
        <span className="text-[#0F1A14] font-semibold line-clamp-1">{item.name}</span>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 pb-16">
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Carousel */}
            <ProductImageCarousel images={displayImages} badge={item.badge} name={item.name} />

            {/* Info */}
            <div className="p-5 sm:p-8 lg:p-10 flex flex-col">
              <div className="text-[#C9A227] text-xs font-bold tracking-widest uppercase mb-2">
                {isTractor ? item.brand : (item.equipment_category || item.category)}
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#0F1A14] leading-tight mb-3">{item.name}</h1>

              {item.specs && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {item.specs.split(',').filter(s=>s.trim()).map((s, i) => (
                    <span key={i} className="bg-gray-100 text-gray-700 text-sm font-semibold px-3 py-1 rounded-lg">{s.trim()}</span>
                  ))}
                </div>
              )}

              {/* Price */}
              <div className="mb-5">
                {item.price ? (
                  <div>
                    <div className="text-3xl sm:text-4xl font-black text-[#0F1A14]">{item.price.toLocaleString('uk-UA')} <span className="text-lg sm:text-xl text-gray-400 font-bold">грн</span></div>
                    <div className="text-xs text-gray-400 mt-1">Ціна актуальна. Уточнюйте наявність.</div>
                  </div>
                ) : (
                  <div>
                    <div className="text-2xl font-black text-gray-500">Ціну уточнюйте</div>
                    <div className="text-xs text-gray-400 mt-1">Зателефонуйте нам для отримання актуальної ціни</div>
                  </div>
                )}
              </div>

              {/* Buttons */}
              <div className="flex gap-3 mb-5">
                <button onClick={() => setShowModal(true)}
                  className="flex-1 bg-[#C9A227] hover:bg-[#b8921f] text-[#0F1A14] font-black py-4 rounded-xl text-base transition-all hover:shadow-lg active:scale-95 flex items-center justify-center gap-2">
                  <ShoppingCart size={18} /> Замовити
                </button>
                <a href="tel:0971170854"
                  className="flex items-center gap-2 border-2 border-gray-200 hover:border-[#C9A227] text-[#0F1A14] font-bold px-5 py-4 rounded-xl transition-all hover:text-[#C9A227]">
                  <Phone size={18} />
                  <span className="hidden sm:inline">Подзвонити</span>
                </a>
              </div>

              <ProductTools item={item} inline/>
              {/* Trust badges */}
              <div className="grid grid-cols-3 gap-2 mb-5">
                {[
                  { icon: Shield, label: 'Офіційна гарантія' },
                  { icon: Truck, label: 'Доставка по Україні' },
                  { icon: RefreshCw, label: 'Trade-In' },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="bg-[#F8F6F0] rounded-xl p-3 text-center">
                    <Icon size={18} className="text-[#C9A227] mx-auto mb-1" />
                    <div className="text-xs text-gray-600 font-semibold leading-tight">{label}</div>
                  </div>
                ))}
              </div>

              {/* Specs table */}
              <div className="border border-gray-100 rounded-2xl overflow-hidden">
                {specs.map((s, i) => (
                  <div key={i} className={`flex justify-between px-4 py-3 text-sm ${i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
                    <span className="text-gray-500 font-medium">{s.label}</span>
                    <span className="font-bold text-[#0F1A14] text-right">{s.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        {description && (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 mt-6">
            <h2 className="text-2xl font-black text-[#0F1A14] mb-4">Опис та особливості</h2>
            <div className="text-gray-600 leading-relaxed whitespace-pre-line text-base">{description}</div>
          </div>
        )}

        <section className="bg-white rounded-3xl border border-gray-100 p-5 sm:p-8 mt-6">
          <h2 className="text-xl sm:text-2xl font-black text-[#0F1A14] mb-3">Що уточнити перед замовленням</h2>
          <p className="text-gray-600 leading-relaxed">{isTractor ? 'Перевірте паспортні характеристики, комплектацію, тип навісної системи та відповідність техніки вашим роботам. Менеджер допоможе уточнити умови доставки й гарантії.' : 'Для підбору обладнання уточніть модель трактора, спосіб кріплення, потрібну робочу ширину та вимоги до потужності. Підтвердіть сумісність і ціну з менеджером до замовлення.'}</p>
          <Link to={isTractor?'/catalog/equipment':'/catalog'} className="inline-block mt-4 font-bold text-[#0F1A14] underline underline-offset-4">{isTractor?'Переглянути навісне обладнання':'Переглянути мінітрактори'}</Link>
        </section>
        <div className="mt-8 text-center">
          <Link to="/catalog" className="inline-flex items-center gap-2 text-gray-500 hover:text-[#C9A227] font-semibold transition-colors">
            <ArrowLeft size={16} /> Повернутись до каталогу
          </Link>
        </div>
      </div>

      <RecentProducts exclude={item.id}/>
      <FloatingButtons onCallbackClick={()=>setShowModal(true)}/>
      {showModal && <CallbackModal product={item} onClose={() => setShowModal(false)} />}
    </div>
  );
}