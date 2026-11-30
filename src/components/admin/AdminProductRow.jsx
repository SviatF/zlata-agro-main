import { Pencil, Trash2, Eye, EyeOff } from 'lucide-react';

export default function AdminProductRow({ product, onEdit, onDelete, onToggle }) {
  const isActive = product.is_active !== false;

  return (
    <div className={`flex items-center gap-4 px-5 py-3 hover:bg-gray-50 transition-colors ${!isActive ? 'opacity-50' : ''}`}>
      {/* Image */}
      <div className="w-14 h-14 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
        {product.main_image ? (
          <img src={product.main_image} alt={product.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-300 text-xl">📷</div>
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="font-bold text-sm text-[#0F1A14] truncate">{product.name}</div>
        <div className="flex items-center gap-2 mt-0.5">
          {product.brand && <span className="text-xs text-[#C9A227] font-semibold">{product.brand}</span>}
          {product.specs && <span className="text-xs text-gray-400">{product.specs}</span>}
          {product.badge && (
            <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${
              product.badge === 'Хіт' ? 'bg-[#C9A227]/20 text-[#C9A227]' : 'bg-gray-100 text-gray-600'
            }`}>{product.badge}</span>
          )}
        </div>
      </div>

      {/* Price */}
      <div className="text-right flex-shrink-0">
        {product.price ? (
          <div className="font-black text-sm text-[#0F1A14]">{product.price.toLocaleString('uk-UA')} грн</div>
        ) : (
          <div className="text-xs text-gray-400 italic">Уточнювати</div>
        )}
        <div className="text-xs text-gray-400 mt-0.5">
          {product.gallery?.length ? `+${product.gallery.length} фото` : ''}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 flex-shrink-0">
        <button onClick={onToggle} title={isActive ? 'Приховати' : 'Показати'}
          className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors">
          {isActive ? <Eye size={15} /> : <EyeOff size={15} />}
        </button>
        <button onClick={onEdit}
          className="w-8 h-8 rounded-lg hover:bg-blue-50 flex items-center justify-center text-gray-400 hover:text-blue-600 transition-colors">
          <Pencil size={15} />
        </button>
        <button onClick={() => { if (confirm('Видалити товар?')) onDelete(); }}
          className="w-8 h-8 rounded-lg hover:bg-red-50 flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors">
          <Trash2 size={15} />
        </button>
      </div>
    </div>
  );
}