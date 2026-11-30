import { useState, useRef } from 'react';
import { useMutation } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { X, Upload, Trash2, Star, Sparkles } from 'lucide-react';
import { optimizeUpload } from '@/lib/media';

const isTractor = (ct) => ct === 'tractor';

export default function ProductFormModal({ item, categoryType, onClose, onSaved }) {
  const isEdit = !!item;
  const ct = item?.category_type || categoryType;

  const [form, setForm] = useState({
    name: item?.name || '',
    category_type: ct,
    brand: item?.brand || '',
    price: item?.price || '',
    badge: item?.badge || '',
    description: item?.description || '',
    main_image: item?.main_image || '',
    gallery: item?.gallery || [],
    specs: item?.specs || '',
    power_hp: item?.power_hp || '',
    drive_type: item?.drive_type || '4х4',
    fuel_type: item?.fuel_type || 'Дизель',
    warranty: item?.warranty || (isTractor(ct) ? '12 місяців' : '6 місяців'),
    delivery: item?.delivery || 'По всій Україні',
    equipment_category: item?.equipment_category || '',
    parameters: item?.parameters || '',
    manufacturer_country: item?.manufacturer_country || '',
    compatibility: item?.compatibility || '',
    is_active: item?.is_active !== false,
    sort_order: item?.sort_order || 0,
  });

  const [uploadingMain, setUploadingMain] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [extracting, setExtracting] = useState(false);
  const [dragOverMain, setDragOverMain] = useState(false);
  const [dragOverGallery, setDragOverGallery] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const extractFromDescription = async () => {
    if (!form.description && !form.name) return;
    setExtracting(true);
    const prompt = `Ти — асистент для аграрного магазину. Витягни параметри товару з тексту нижче.
Назва товару: ${form.name}
Опис: ${form.description}

Поверни JSON з такими полями (якщо не знайдено — порожній рядок):
${isTractor(ct) ? `
- brand (бренд/виробник трактора)
- power_hp (потужність у к.с., тільки число)
- drive_type (привід: "4х4" або "2х4")
- fuel_type (тип палива: "Дизель" або "Бензин")
- warranty (гарантія, наприклад "12 місяців")
- specs (короткі характеристики через кому, наприклад "40 к.с., 4х4, дизель")
` : `
- equipment_category (категорія обладнання: Фрези, Сівалки, Плуги, Косарки, Культиватори і т.д.)
- parameters (параметри: ширина, об'єм, вага тощо)
- compatibility (сумісність з тракторами)
- manufacturer_country (країна виробника)
- warranty (гарантія)
- specs (короткі характеристики через кому)
`}`;

    try {
    const result = await base44.integrations.Core.InvokeLLM({
      prompt,
      response_json_schema: {
        type: 'object',
        properties: isTractor(ct) ? {
          brand: { type: 'string' },
          power_hp: { type: 'string' },
          drive_type: { type: 'string' },
          fuel_type: { type: 'string' },
          warranty: { type: 'string' },
          specs: { type: 'string' },
        } : {
          equipment_category: { type: 'string' },
          parameters: { type: 'string' },
          compatibility: { type: 'string' },
          manufacturer_country: { type: 'string' },
          warranty: { type: 'string' },
          specs: { type: 'string' },
        },
      },
    });

    setForm(f => ({ ...f, ...Object.fromEntries(Object.entries(result).filter(([, v]) => v)) }));
    } catch(e) { setUploadError('Помилка аналізу: '+e.message); } finally { setExtracting(false); }
  };
  const mainRef = useRef();
  const galleryRef = useRef();

  const saveMutation = useMutation({
    mutationFn: (data) => isEdit
      ? base44.entities.Product.update(item.id, data)
      : base44.entities.Product.create(data),
    onSuccess: onSaved,
    onError: (e) => setUploadError('Помилка збереження: ' + (e.message || 'невідома помилка')),
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const uploadMain = async (file) => {
    setUploadingMain(true);
    setUploadError('');
    try {
      const { file_url } = await base44.integrations.Core.UploadFile({ file: await optimizeUpload(file) });
      if (!file_url) throw new Error('Сервер не повернув URL фото');
      set('main_image', file_url);
    } catch (e) {
      setUploadError('Помилка завантаження головного фото: ' + (e.message || 'невідома помилка'));
    } finally {
      setUploadingMain(false);
    }
  };

  const uploadGallery = async (files) => {
    setUploadingGallery(true);
    setUploadError('');
    try {
      const urls = await Promise.all([...files].map(async f => base44.integrations.Core.UploadFile({ file: await optimizeUpload(f) }).then(r => r.file_url)));
      const valid = urls.filter(Boolean);
      if (valid.length !== urls.length) throw new Error('Не всі фото завантажились');
      setForm(f => ({ ...f, gallery: [...f.gallery, ...valid] }));
    } catch (e) {
      setUploadError('Помилка завантаження галереї: ' + (e.message || 'невідома помилка'));
    } finally {
      setUploadingGallery(false);
    }
  };

  const removeGalleryImg = (idx) => setForm(f => ({ ...f, gallery: f.gallery.filter((_, i) => i !== idx) }));
  const setAsMain = (url) => set('main_image', url);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { ...form, price: form.price === '' ? null : Number(form.price) };
    saveMutation.mutate(data);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl w-full max-w-2xl my-4 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h2 className="font-black text-[#0F1A14]">
            {isEdit ? 'Редагувати товар' : 'Новий товар'} — {isTractor(ct) ? 'Мінітрактор' : 'Навісне обладнання'}
          </h2>
          <button onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-400">
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-5">
          {/* Drag & Drop зона для фото */}
          <div>
            <label className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-2 block">Фото товару</label>
            {uploadError && (
              <div className="mb-3 bg-red-50 border border-red-200 text-red-600 text-xs font-semibold rounded-xl px-4 py-2.5">
                ⚠️ {uploadError}
              </div>
            )}

            {/* Головне фото */}
            <div className="mb-3">
              <div className="text-xs text-gray-400 mb-1.5">Головне фото</div>
              <div
                className={`relative border-2 border-dashed rounded-xl transition-colors cursor-pointer ${dragOverMain ? 'border-[#C9A227] bg-[#C9A227]/5' : 'border-gray-200 hover:border-[#C9A227]/50'}`}
                onDragOver={e => { e.preventDefault(); setDragOverMain(true); }}
                onDragLeave={() => setDragOverMain(false)}
                onDrop={e => { e.preventDefault(); setDragOverMain(false); const f = e.dataTransfer.files[0]; if (f) uploadMain(f); }}
                onClick={() => mainRef.current.click()}
              >
                {form.main_image ? (
                  <div className="relative group">
                    <img src={form.main_image} className="w-full h-40 object-cover rounded-xl" alt="" />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex items-center justify-center text-white text-sm font-semibold">
                      Замінити (клік або перетягніть)
                    </div>
                  </div>
                ) : (
                  <div className="h-28 flex flex-col items-center justify-center gap-2 text-gray-400">
                    <Upload size={24} className={dragOverMain ? 'text-[#C9A227]' : ''} />
                    <span className="text-sm font-medium">{uploadingMain ? 'Завантаження...' : 'Перетягніть фото або клікніть'}</span>
                  </div>
                )}
              </div>
              <input ref={mainRef} type="file" accept="image/*" className="hidden" onChange={e => e.target.files[0] && uploadMain(e.target.files[0])} />
            </div>

            {/* Галерея */}
            <div>
              <div className="text-xs text-gray-400 mb-1.5">Галерея (каруселька) — перетягніть кілька фото одразу</div>
              <div
                className={`border-2 border-dashed rounded-xl p-3 transition-colors ${dragOverGallery ? 'border-[#C9A227] bg-[#C9A227]/5' : 'border-gray-200 hover:border-[#C9A227]/50'}`}
                onDragOver={e => { e.preventDefault(); setDragOverGallery(true); }}
                onDragLeave={() => setDragOverGallery(false)}
                onDrop={e => { e.preventDefault(); setDragOverGallery(false); if (e.dataTransfer.files.length) uploadGallery(e.dataTransfer.files); }}
              >
                <div className="flex flex-wrap gap-2">
                  {form.gallery.map((url, i) => (
                    <div key={i} className="relative w-16 h-16 rounded-xl overflow-hidden group border border-gray-100 flex-shrink-0">
                      {/\.mp4(?:[?#]|$)/i.test(url) ? <video src={url} className="w-full h-full object-cover" preload="metadata" muted playsInline /> : <img src={url} className="w-full h-full object-cover" alt="" />}
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1">
                        <button type="button" onClick={() => setAsMain(url)} title="Зробити головним"
                          className="w-6 h-6 bg-[#C9A227] rounded-full flex items-center justify-center">
                          <Star size={10} className="text-white" />
                        </button>
                        <button type="button" onClick={() => removeGalleryImg(i)}
                          className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                          <Trash2 size={10} className="text-white" />
                        </button>
                      </div>
                    </div>
                  ))}
                  <button type="button" onClick={() => galleryRef.current.click()}
                    disabled={uploadingGallery}
                    className="w-16 h-16 rounded-xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-300 hover:border-[#C9A227] hover:text-[#C9A227] transition-colors gap-1 flex-shrink-0">
                    {uploadingGallery ? <span className="text-xs">...</span> : <><Upload size={16} /><span className="text-[10px]">Додати</span></>}
                  </button>
                </div>
                {form.gallery.length === 0 && !uploadingGallery && (
                  <div className="text-center text-gray-400 text-xs mt-2 pb-1">
                    Перетягніть сюди декілька фото одразу
                  </div>
                )}
              </div>
              <input ref={galleryRef} type="file" accept="image/*" multiple className="hidden"
                onChange={e => e.target.files.length && uploadGallery(e.target.files)} />
              <p className="text-xs text-gray-400 mt-1">⭐ наведіть на фото щоб зробити головним</p>
            </div>
          </div>

          <hr className="border-gray-100" />

          {/* Основна інформація */}
          <div className="grid grid-cols-2 gap-3">
            <div className="col-span-2">
              <label className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-1 block">Назва товару *</label>
              <input required value={form.name} onChange={e => set('name', e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#C9A227]" placeholder="Мінітрактор Dongfeng 404..." />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-1 block">
                {isTractor(ct) ? 'Бренд' : 'Виробник/країна'}
              </label>
              <input value={isTractor(ct) ? form.brand : form.manufacturer_country}
                onChange={e => set(isTractor(ct) ? 'brand' : 'manufacturer_country', e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#C9A227]"
                placeholder={isTractor(ct) ? 'Dongfeng' : 'Польща / Україна'} />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-1 block">Ціна (грн)</label>
              <input type="number" value={form.price} onChange={e => set('price', e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#C9A227]" placeholder="Залиште порожнім = уточнювати" />
            </div>
          </div>

          {/* Специфічні поля */}
          {isTractor(ct) ? (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-1 block">Потужність (к.с.)</label>
                <input value={form.power_hp} onChange={e => set('power_hp', e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#C9A227]" placeholder="40" />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-1 block">Привід</label>
                <select value={form.drive_type} onChange={e => set('drive_type', e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#C9A227]">
                  <option>4х4</option><option>2х4</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-1 block">Тип палива</label>
                <select value={form.fuel_type} onChange={e => set('fuel_type', e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#C9A227]">
                  <option>Дизель</option><option>Бензин</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-1 block">Гарантія</label>
                <input value={form.warranty} onChange={e => set('warranty', e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#C9A227]" placeholder="12 місяців" />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-1 block">Категорія</label>
                <input value={form.equipment_category} onChange={e => set('equipment_category', e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#C9A227]" placeholder="Фрези, Сівалки..." />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-1 block">Гарантія</label>
                <input value={form.warranty} onChange={e => set('warranty', e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#C9A227]" placeholder="6 місяців" />
              </div>
              <div className="col-span-2">
                <label className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-1 block">Параметри (ширина, об'єм...)</label>
                <input value={form.parameters} onChange={e => set('parameters', e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#C9A227]" placeholder="Ширина 1,4 м" />
              </div>
              <div className="col-span-2">
                <label className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-1 block">Сумісність</label>
                <input value={form.compatibility} onChange={e => set('compatibility', e.target.value)}
                  className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#C9A227]" placeholder="Forte, ДМТЗ, Скаут, Dongfeng" />
              </div>
            </div>
          )}

          {/* Загальні поля */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-1 block">Бейдж</label>
              <select value={form.badge} onChange={e => set('badge', e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#C9A227]">
                <option value="">— Без бейджу —</option>
                <option value="Хіт">🔥 Хіт</option>
                <option value="Новинка">Новинка</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-1 block">Доставка</label>
              <input value={form.delivery} onChange={e => set('delivery', e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#C9A227]" />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-1 block">Короткі характеристики (чіпи)</label>
              <input value={form.specs} onChange={e => set('specs', e.target.value)}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#C9A227]" placeholder="40 к.с., 4х4" />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-600 uppercase tracking-wider mb-1 block">Порядок сортування</label>
              <input type="number" value={form.sort_order} onChange={e => set('sort_order', Number(e.target.value))}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#C9A227]" placeholder="0" />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-bold text-gray-600 uppercase tracking-wider">Опис</label>
              <button type="button" onClick={extractFromDescription} disabled={extracting || (!form.description && !form.name)}
                className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#C9A227]/10 hover:bg-[#C9A227]/20 text-[#C9A227] text-xs font-bold transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
                <Sparkles size={12} />
                {extracting ? 'Аналізую...' : 'Заповнити з опису'}
              </button>
            </div>
            <textarea value={form.description} onChange={e => set('description', e.target.value)} rows={4}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-[#C9A227] resize-none" placeholder="Вставте опис товару — AI автоматично заповнить параметри вище..." />
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-2 border-t border-gray-100">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={form.is_active} onChange={e => set('is_active', e.target.checked)} className="w-4 h-4 accent-[#C9A227]" />
              <span className="text-sm font-semibold text-gray-600">Показувати в каталозі</span>
            </label>
            <div className="flex gap-2">
              <button type="button" onClick={onClose} className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition-colors">
                Скасувати
              </button>
              <button type="submit" disabled={saveMutation.isPending || uploadingMain || uploadingGallery}
                className="btn-gold px-6 py-2.5 rounded-xl text-[#0F1A14] font-black text-sm">
                {saveMutation.isPending ? 'Збереження...' : isEdit ? 'Зберегти' : 'Додати товар'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}