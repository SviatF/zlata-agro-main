import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import ProductFormModal from '@/components/admin/ProductFormModal';
import AdminProductRow from '@/components/admin/AdminProductRow';
import { Button } from '@/components/ui/button';
import { Plus, Tractor, Wrench, LogOut, Lock, Eye, EyeOff } from 'lucide-react';


function LoginScreen({ onLogin }) {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try { await base44.auth.login(login, password); onLogin(); } catch (e) { setError(e.message || 'Невірний логін або пароль'); }
  };

  return (
    <div className="min-h-screen bg-[#0F1A14] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-[#C9A227] rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-[#0F1A14] font-black text-xl">ZA</span>
          </div>
          <div className="text-white font-black text-xl">Zlata Agro</div>
          <div className="text-gray-500 text-sm mt-1">Адміністративна панель</div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-5">
            <Lock size={16} className="text-[#C9A227]" />
            <span className="text-white font-bold text-sm">Вхід до системи</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs text-gray-400 font-semibold mb-1.5 block">Логін</label>
              <input
                value={login}
                onChange={e => { setLogin(e.target.value); setError(''); }}
                className="w-full bg-white/8 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#C9A227] transition-colors placeholder-gray-600"
                placeholder="Введіть логін"
                autoComplete="username"
              />
            </div>
            <div>
              <label className="text-xs text-gray-400 font-semibold mb-1.5 block">Пароль</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  value={password}
                  onChange={e => { setPassword(e.target.value); setError(''); }}
                  className="w-full bg-white/8 border border-white/10 rounded-xl px-4 py-3 pr-11 text-white text-sm focus:outline-none focus:border-[#C9A227] transition-colors placeholder-gray-600"
                  placeholder="Введіть пароль"
                  autoComplete="current-password"
                />
                <button type="button" onClick={() => setShowPass(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="text-red-400 text-xs font-semibold bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-2.5">
                {error}
              </div>
            )}

            <button type="submit"
              className="w-full btn-gold text-[#0F1A14] font-black py-3 rounded-xl text-sm mt-2">
              Увійти
            </button>
          </form>
        </div>

        <div className="text-center mt-6">
          <a href="/" className="text-gray-600 hover:text-gray-400 text-xs transition-colors">← Повернутись на сайт</a>
        </div>
      </div>
    </div>
  );
}

export default function Admin() {
  const [authed, setAuthed] = useState(false);
  useEffect(() => { base44.auth.me().then(() => setAuthed(true)).catch(() => {}); }, []);
  const [tab, setTab] = useState('tractor');
  const [editItem, setEditItem] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const qc = useQueryClient();
  const [mediaImport, setMediaImport] = useState({ running: false, done: 0, total: 0, copied: 0, failed: [], message: '' });
  const importAllMedia = async () => {
    if (mediaImport.running) return;
    setMediaImport({ running: true, done: 0, total: 0, copied: 0, failed: [], message: 'Перевіряємо каталог…' });
    let done = 0, copied = 0, total = 0;
    const failed = [];
    try {
      const rows = await base44.entities.Product.adminFilter({}, 'sort_order', 10000);
      const pending = rows.filter(p => [p.main_image, ...(p.gallery || [])].some(u => typeof u === 'string' && u.startsWith('https://')));
      total = pending.length;
      setMediaImport({ running: true, done, total, copied, failed: [], message: 'Копіюємо оригінали фотографій…' });
      for (const p of pending) {
        try {
          let remaining = Infinity;
          for (let batch = 0; batch < 60 && remaining > 0; batch++) {
            const response = await fetch('/api/admin/import-media', {
              method: 'POST', credentials: 'same-origin',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ id: p.id }),
            });
            const data = await response.json().catch(() => ({}));
            if (!response.ok) throw new Error(data.error || ('HTTP ' + response.status));
            copied += Number(data.copied || 0);
            const nextRemaining = Number(data.remaining);
            setMediaImport({ running: true, done, total, copied, failed: [...failed], message: 'Копіюємо оригінали фотографій…' });
            if (!Number.isFinite(nextRemaining) || nextRemaining < 0) throw new Error('Некоректна відповідь імпорту');
            if (nextRemaining > 0 && (!data.copied || nextRemaining >= remaining)) throw new Error((data.failed || []).join('; ') || 'Імпорт фото зупинився');
            remaining = nextRemaining;
          }
          if (remaining > 0) throw new Error('Залишилися фотографії. Повторіть імпорт.');
        } catch (e) {
          failed.push({ id: p.id, name: p.name, error: e.message });
        }
        done++;
        setMediaImport({ running: true, done, total, copied, failed: [...failed], message: 'Копіюємо оригінали фотографій…' });
      }
      let message = 'Імпорт завершено з помилками. Повторіть для решти товарів.';
      if (!failed.length) {
        try {
          const response = await fetch('/api/admin/import-media/finish', { method: 'POST', credentials: 'same-origin' });
          const result = await response.json().catch(() => ({}));
          if (!response.ok) throw new Error(result.error || ('HTTP ' + response.status));
          message = result.rebuild ? 'Фото перенесено. Запущено автоматичну збірку сайту.' : 'Фото перенесено. Потрібна повторна збірка: ' + (result.error || 'Deploy Hook не підтверджено');
        } catch (e) { message = 'Фото перенесено. Перевірка збірки: ' + e.message; }
      }
      setMediaImport({ running: false, done, total, copied, failed, message });
    } catch (e) {
      setMediaImport({ running: false, done, total, copied, failed, message: 'Не вдалося завершити імпорт: ' + e.message });
    } finally {
      qc.invalidateQueries({ queryKey: ['admin-products'] });
      qc.invalidateQueries({ queryKey: ['products'] });
    }
  };

  const { data: products = [], isLoading } = useQuery({
    queryKey: ['admin-products', tab],
    enabled: authed,
    queryFn: () => base44.entities.Product.adminFilter({ category_type: tab }, 'sort_order', 500),
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => base44.entities.Product.delete(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-products'] }),
  });

  const toggleMutation = useMutation({
    mutationFn: ({ id, is_active }) => base44.entities.Product.update(id, { is_active }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['admin-products'] }),
  });

  const handleEdit = (item) => { setEditItem(item); setShowForm(true); };
  const handleNew = () => { setEditItem(null); setShowForm(true); };
  const handleClose = () => { setEditItem(null); setShowForm(false); };

  if (!authed) return <LoginScreen onLogin={() => setAuthed(true)} />;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-[#0F1A14] text-white px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#C9A227] rounded-lg flex items-center justify-center">
            <span className="text-[#0F1A14] font-black text-sm">Z</span>
          </div>
          <div>
            <div className="font-black text-sm">Zlata Agro</div>
            <div className="text-xs text-gray-400">Адмін панель</div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => { base44.auth.logout().finally(() => setAuthed(false)); }}
            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-red-400 transition-colors"
          >
            <LogOut size={14} /> Вийти
          </button>
          <a href="/" className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors">
            На сайт →
          </a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Tabs */}
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => setTab('tractor')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all ${
              tab === 'tractor' ? 'bg-[#0F1A14] text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-300'
            }`}
          >
            <Tractor size={15} /> Мінітрактори
          </button>
          <button
            onClick={() => setTab('equipment')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm transition-all ${
              tab === 'equipment' ? 'bg-[#0F1A14] text-white' : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-300'
            }`}
          >
            <Wrench size={15} /> Навісне обладнання
          </button>
          <div className="ml-auto">
            <Button onClick={handleNew} className="btn-gold text-[#0F1A14] font-black gap-2">
              <Plus size={15} /> Додати товар
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="bg-white rounded-2xl border border-gray-100 p-4 mb-4 flex gap-6">
          <div><span className="text-2xl font-black text-[#0F1A14]">{products.length}</span><div className="text-xs text-gray-400">Всього</div></div>
          <div><span className="text-2xl font-black text-green-600">{products.filter(p => p.is_active !== false).length}</span><div className="text-xs text-gray-400">Активних</div></div>
          <div><span className="text-2xl font-black text-gray-400">{products.filter(p => p.is_active === false).length}</span><div className="text-xs text-gray-400">Прихованих</div></div>
        </div>

        {/* One-time authenticated media migration; safe to rerun. */}
        <div className="bg-white rounded-2xl border border-gray-100 p-4 mb-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="font-bold text-sm text-[#0F1A14]">Перенесення фото в Cloudflare R2</div>
              <p className="text-xs text-gray-500 mt-1">Копіює оригінали, не видаляючи джерело. Не закривайте вкладку під час імпорту.</p>
            </div>
            <Button onClick={importAllMedia} disabled={mediaImport.running} className="btn-gold text-[#0F1A14] font-black">
              {mediaImport.running ? 'Імпорт…' : 'Перенести всі фото'}
            </Button>
          </div>
          {mediaImport.message && <div aria-live="polite" className="mt-3 text-xs text-gray-600">
            <p>{mediaImport.message}</p>
            <p className="mt-1">Товарів: {mediaImport.done}/{mediaImport.total} · Посилань перенесено: {mediaImport.copied} · Помилок: {mediaImport.failed.length}</p>
            {mediaImport.total > 0 && <div className="mt-2 h-2 bg-gray-100 rounded-full overflow-hidden"><div className="h-full bg-[#C9A227] transition-all" style={{width: (mediaImport.done / mediaImport.total * 100) + '%'}} /></div>}
            {mediaImport.failed.length > 0 && <details className="mt-2 text-red-600"><summary className="cursor-pointer">Товари, що потребують повтору</summary>{mediaImport.failed.map(p => <p key={p.id} className="mt-1">{p.name}: {p.error}</p>)}</details>}
          </div>}
        </div>

        {/* Table */}
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          {isLoading ? (
            <div className="p-12 text-center text-gray-400">Завантаження...</div>
          ) : products.length === 0 ? (
            <div className="p-12 text-center">
              <div className="text-4xl mb-3">📦</div>
              <div className="font-bold text-gray-600 mb-1">Товарів немає</div>
              <div className="text-sm text-gray-400">Додайте перший товар</div>
            </div>
          ) : (
            <div className="divide-y divide-gray-50">
              {products.map(p => (
                <AdminProductRow
                  key={p.id}
                  product={p}
                  onEdit={() => handleEdit(p)}
                  onDelete={() => deleteMutation.mutate(p.id)}
                  onToggle={() => toggleMutation.mutate({ id: p.id, is_active: p.is_active === false ? true : false })}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {showForm && (
        <ProductFormModal
          item={editItem}
          categoryType={tab}
          onClose={handleClose}
          onSaved={() => { handleClose(); qc.invalidateQueries({ queryKey: ['admin-products'] }); qc.invalidateQueries({ queryKey: ['products'] }); }}
        />
      )}
    </div>
  );
}