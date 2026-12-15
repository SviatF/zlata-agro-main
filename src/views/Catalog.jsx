import {ShoppingToolbar} from '@/components/shopping/ShoppingTools';
import { useState, useMemo, useEffect } from 'react';
import { useRouter } from 'next/router';
import FloatingButtons from '../components/landing/FloatingButtons';
import { Link } from '@/lib/navigation';
import { SlidersHorizontal, Search, Phone, ArrowLeft, ChevronDown, X, Sparkles } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import CatalogCard from '../components/catalog/CatalogCard';
import CallbackModal from '../components/landing/CallbackModal';

const SORT_OPTIONS = [
  { value: 'default', label: 'За популярністю' },
  { value: 'price_asc', label: 'Спочатку дешевші' },
  { value: 'price_desc', label: 'Спочатку дорожчі' },
  { value: 'name', label: 'За назвою' },
];

export default function Catalog({initialTab='tractors'}={}) {
  const [tab, setTab] = useState(initialTab);
  const [search, setSearch] = useState('');
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [sort, setSort] = useState('default');
  const [priceMax, setPriceMax] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct,setSelectedProduct]=useState(null);
  const openCallback=(item=null)=>{setSelectedProduct(item?.id?item:null);setShowModal(true)};
  const router=useRouter();useEffect(()=>{if(router.isReady){setTab(router.query.category==='equipment'?'equipment':initialTab);setSelectedBrands([]);setSelectedCategories([]);}},[router.isReady,router.query.category,initialTab]);

  const { data: allProducts = [], isLoading } = useQuery({
    queryKey: ['products', tab],
    queryFn: () => base44.entities.Product.filter({ category_type: tab === 'tractors' ? 'tractor' : 'equipment', is_active: true }, 'sort_order', 500),
  });

  const brands = useMemo(() => [...new Set(allProducts.filter(p => p.brand).map(p => p.brand))], [allProducts]);
  const categories = useMemo(() => [...new Set(allProducts.filter(p => p.equipment_category).map(p => p.equipment_category))], [allProducts]);

  const toggleBrand = (b) => setSelectedBrands(prev => prev.includes(b) ? prev.filter(x => x !== b) : [...prev, b]);
  const toggleCategory = (c) => setSelectedCategories(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c]);
  const clearFilters = () => { setSelectedBrands([]); setSelectedCategories([]); setPriceMax(''); setSearch(''); };

  const filtered = useMemo(() => {
    let items = allProducts;
    if (search) items = items.filter(i => i.name.toLowerCase().includes(search.toLowerCase()));
    if (tab === 'tractors' && selectedBrands.length > 0) items = items.filter(i => selectedBrands.includes(i.brand));
    if (tab === 'equipment' && selectedCategories.length > 0) items = items.filter(i => selectedCategories.includes(i.equipment_category));
    if (priceMax) items = items.filter(i => !i.price || i.price <= Number(priceMax));
    if (sort === 'price_asc') items = [...items].sort((a, b) => (a.price ?? 9999999) - (b.price ?? 9999999));
    else if (sort === 'price_desc') items = [...items].sort((a, b) => (b.price ?? 0) - (a.price ?? 0));
    else if (sort === 'name') items = [...items].sort((a, b) => a.name.localeCompare(b.name, 'uk'));
    return items;
  }, [allProducts, tab, search, selectedBrands, selectedCategories, sort, priceMax]);

  const activeFiltersCount = selectedBrands.length + selectedCategories.length + (priceMax ? 1 : 0);

  return (
    <div className="za-premium za-catalog min-h-screen bg-[#F5F3EE]">
      {/* Header */}
      <div className="bg-[#080E09] relative overflow-hidden">
        {/* BG grid */}
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'linear-gradient(rgba(201,162,39,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(201,162,39,0.5) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#C9A227]/5 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-5 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative w-9 h-9">
              <div className="absolute inset-0 bg-[#C9A227]/30 rounded-lg blur-sm" />
              <div className="relative w-9 h-9 bg-gradient-to-br from-[#C9A227] to-[#9b7a1a] rounded-lg flex items-center justify-center">
                <span className="text-[#0F1A14] font-black text-xs">ZA</span>
              </div>
            </div>
            <div>
              <div className="font-black text-base tracking-tight text-white">ZLATA<span className="text-[#C9A227]"> AGRO</span></div>
              <div className="text-[9px] tracking-widest uppercase text-gray-500">Агротехніка України</div>
            </div>
          </Link>
          <a href="tel:0971170854" className="flex items-center gap-2 text-sm font-semibold text-white hover:text-[#C9A227] transition-colors">
            <Phone size={14} className="text-[#C9A227]" />
            097 117 08 54
          </a>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pb-10">
          <Link to="/" className="inline-flex items-center gap-1.5 text-gray-500 hover:text-[#C9A227] text-sm mb-5 transition-colors">
            <ArrowLeft size={14} /> На головну
          </Link>
          <div className="flex items-end gap-4">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight">
                {initialTab==='equipment'?<>Навісне <span className="shimmer-gold">обладнання</span></>:<>Каталог <span className="shimmer-gold">мінітракторів</span></>}
              </h1>
              <p className="text-gray-400 text-base mt-3">{initialTab==='equipment'?'Підбір навісного обладнання за моделлю трактора, видом робіт і параметрами сумісності.':'Порівняйте моделі мінітракторів, ціни та характеристики. Гарантія, Trade-In, доставка по Україні.'}</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex border-b border-white/8">
            {[{ id: 'tractors', label: 'Трактори' }, { id: 'equipment', label: 'Навісне обладнання' }].map(t => (
              <Link key={t.id} to={t.id==='equipment'?'/catalog/equipment':'/catalog'} aria-current={t.id===tab?'page':undefined}
                className={`px-6 py-4 text-sm font-bold border-b-2 transition-all ${
                  tab === t.id
                    ? 'border-[#C9A227] text-[#C9A227]'
                    : 'border-transparent text-gray-500 hover:text-gray-300'
                }`}>
                {t.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky toolbar */}
      <div className="za-toolbar bg-white border-b border-gray-100 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center gap-3">
          {/* Search */}
          <div className="flex-1 min-w-[180px] relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Пошук..."
              className="w-full pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-100 rounded-xl text-sm focus:outline-none focus:border-[#C9A227] focus:bg-white transition-all"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                <X size={13} />
              </button>
            )}
          </div>

          {/* Filter toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-bold transition-all ${
              showFilters
                ? 'bg-[#0F1A14] border-[#0F1A14] text-white'
                : 'border-gray-200 text-gray-700 hover:border-[#C9A227] bg-white'
            }`}>
            <SlidersHorizontal size={14} />
            Фільтри
            {activeFiltersCount > 0 && (
              <span className="bg-[#C9A227] text-[#0F1A14] text-xs w-5 h-5 rounded-full flex items-center justify-center font-black">
                {activeFiltersCount}
              </span>
            )}
          </button>

          {/* Sort */}
          <div className="relative">
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="appearance-none pl-3 pr-8 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:border-[#C9A227] cursor-pointer bg-white font-medium">
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>

          <span className="text-sm text-gray-400 ml-auto hidden sm:block">
            Знайдено: <strong className="text-[#0F1A14] font-black">{filtered.length}</strong>
          </span>
        </div>

        {/* Filter panel */}
        {showFilters && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-4 border-t border-gray-50">
            <div className="flex flex-wrap gap-6 pt-4">
              <div className="flex-1 min-w-[200px]">
                <div className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">
                  {tab === 'tractors' ? 'Бренд' : 'Категорія'}
                </div>
                <div className="flex flex-wrap gap-2">
                  {(tab === 'tractors' ? brands : categories).map(item => (
                    <button key={item}
                      onClick={() => tab === 'tractors' ? toggleBrand(item) : toggleCategory(item)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                        (tab === 'tractors' ? selectedBrands : selectedCategories).includes(item)
                          ? 'bg-[#C9A227] border-[#C9A227] text-[#0F1A14]'
                          : 'border-gray-200 text-gray-600 hover:border-[#C9A227] bg-white'
                      }`}>
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              <div className="min-w-[200px]">
                <div className="text-xs font-black text-gray-400 uppercase tracking-widest mb-3">Макс. ціна (грн)</div>
                <input
                  type="number"
                  value={priceMax}
                  onChange={e => setPriceMax(e.target.value)}
                  placeholder="Наприклад: 400000"
                  className="border border-gray-200 rounded-xl px-3 py-2 text-sm w-full focus:outline-none focus:border-[#C9A227] bg-white"
                />
              </div>

              {activeFiltersCount > 0 && (
                <button onClick={clearFilters}
                  className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-red-500 self-end mb-1 transition-colors font-semibold">
                  <X size={14} /> Скинути
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      <ShoppingToolbar/>
      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden border border-gray-100 animate-pulse">
                <div className="aspect-[4/3] bg-gray-100" />
                <div className="p-4 space-y-2">
                  <div className="h-3 bg-gray-100 rounded w-1/2" />
                  <div className="h-4 bg-gray-100 rounded w-3/4" />
                  <div className="h-8 bg-gray-100 rounded mt-3" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-24">
            <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Search size={32} className="text-gray-300" />
            </div>
            <p className="text-xl font-black text-gray-400">Нічого не знайдено</p>
            <p className="text-gray-400 text-sm mt-2 mb-6">Спробуйте змінити параметри пошуку</p>
            <button onClick={clearFilters}
              className="btn-gold text-[#0F1A14] font-black px-6 py-3 rounded-xl text-sm">
              Скинути фільтри
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
            {filtered.map(item => (
              <CatalogCard key={item.id} item={item} onOrder={() => openCallback(item)} />
            ))}
          </div>
        ) }
      </div>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-12">
        <div className="bg-white rounded-2xl border border-gray-100 p-5 sm:p-8">
          <h2 className="text-xl md:text-2xl font-black text-[#0F1A14] mb-3">{initialTab==='equipment'?'Як підібрати навісне обладнання':'Як вибрати мінітрактор для господарства'}</h2>
          <p className="text-gray-600 leading-relaxed">{initialTab==='equipment'?'Для оранки, підготовки ґрунту, міжрядного обробітку й посіву потрібні різні типи обладнання. Врахуйте спосіб агрегатування, робочу ширину, потужність і характеристики вашого трактора. Не всі моделі універсально сумісні: уточніть параметри перед покупкою.':'Почніть із площі ділянки, типу ґрунту й переліку робіт. Для саду, обробітку землі та перевезення вантажів можуть знадобитися різні потужність, габарити та комплектація. Порівняйте моделі в каталозі, визначте потрібне навісне обладнання й уточніть паспортні характеристики та повну вартість у менеджера.'}</p>
          <Link to={initialTab==='equipment'?'/catalog':'/catalog/equipment'} className="inline-block mt-4 font-bold text-[#0F1A14] underline underline-offset-4">{initialTab==='equipment'?'Каталог мінітракторів':'Каталог навісного обладнання'}</Link>
        </div>
      </section>
      {/* CTA bottom */}
      <div className="bg-[#080E09] py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #C9A227 1px, transparent 0)', backgroundSize: '32px 32px' }} />
        <div className="relative max-w-2xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-[#C9A227]/15 border border-[#C9A227]/20 rounded-full px-4 py-1.5 mb-5">
            <Sparkles size={13} className="text-[#C9A227]" />
            <span className="text-[#C9A227] text-xs font-bold tracking-widest uppercase">Потрібна допомога?</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-white mb-3">Не знайшли потрібну модель?</h2>
          <p className="text-gray-400 mb-8">Зателефонуйте нам — підберемо техніку під ваші потреби та бюджет</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="tel:0971170854"
              className="btn-gold text-[#0F1A14] font-black px-8 py-3.5 rounded-xl flex items-center gap-2">
              <Phone size={16} /> 097 117 08 54
            </a>
            <button onClick={()=>openCallback()}
              className="border border-white/20 hover:border-[#C9A227]/50 text-white hover:text-[#C9A227] font-bold px-8 py-3.5 rounded-xl transition-all glass-dark">
              Замовити дзвінок
            </button>
          </div>
        </div>
      </div>

      <FloatingButtons onCallbackClick={()=>openCallback()}/>
      {showModal && <CallbackModal product={selectedProduct} onClose={() => setShowModal(false)} />}
    </div>
  );
}