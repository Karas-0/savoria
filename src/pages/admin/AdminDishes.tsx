import { useEffect, useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Plus, Pencil, Trash2, X, Upload, Star, Eye, EyeOff, Search, UtensilsCrossed } from 'lucide-react';
import { dishApi, categoryApi } from '../../lib/dishApi';
import { compressImage } from '../../lib/imageCompressor';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { useToast } from '../../components/ui/Toast';
import { Spinner } from '../../components/ui/Spinner';
import { EmptyState } from '../../components/ui/EmptyState';
import { ErrorState } from '../../components/ui/ErrorState';
import type { Dish, Category } from '../../types';

const schema = z.object({
  name: z.string().min(2, 'Name is required'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  price: z.number().min(0.01, 'Price must be greater than 0'),
  category_id: z.string().optional(),
  ingredients: z.string().optional(),
  is_featured: z.boolean(),
  is_available: z.boolean(),
});

type FormValues = z.infer<typeof schema>;

export default function AdminDishes() {
  const { toast } = useToast();

  const [dishes, setDishes] = useState<Dish[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Dish | null>(null);
  const [deleting, setDeleting] = useState<Dish | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [compressing, setCompressing] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  // fetchRef holds the latest fetch function so retry works without re-running the effect
  const fetchRef = useRef<() => void>(() => { });

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { is_featured: false, is_available: true },
  });

  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      setLoading(true);
      setError(null);
      try {
        const [d, c] = await Promise.all([dishApi.getAllAdmin(), categoryApi.getAll()]);
        if (!cancelled) { setDishes(d); setCategories(c); }
      } catch (err) {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Failed to load dishes.');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchRef.current = fetchData;
    fetchData();

    return () => { cancelled = true; };
  }, []);

  // Called after mutations to refresh the list
  const reload = () => fetchRef.current();
  const handleRetry = () => fetchRef.current();

  const openCreate = () => {
    setEditing(null);
    setImageFile(null);
    setImagePreview(null);
    reset({ is_featured: false, is_available: true });
    setShowModal(true);
  };

  const openEdit = (dish: Dish) => {
    setEditing(dish);
    setImageFile(null);
    setImagePreview(dish.image_url ?? null);
    reset({
      name: dish.name, description: dish.description, price: dish.price,
      category_id: dish.category_id ?? '', ingredients: dish.ingredients ?? '',
      is_featured: dish.is_featured, is_available: dish.is_available,
    });
    setShowModal(true);
  };

  const closeModal = () => { setShowModal(false); setEditing(null); };

  const onImageChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImagePreview(URL.createObjectURL(file));
    setCompressing(true);
    try {
      const result = await compressImage(file);
      setImageFile(result.file);
      setImagePreview(URL.createObjectURL(result.file));
      toast(`Image compressed: ${result.savedPercent}% smaller (${(result.compressedSize / 1024).toFixed(0)} KB)`, 'success');
    } catch (err) {
      setImageFile(null);
      setImagePreview(null);
      toast(err instanceof Error ? err.message : 'Image processing failed', 'error');
      if (fileRef.current) fileRef.current.value = '';
    } finally {
      setCompressing(false);
    }
  };

  const onSubmit = async (values: FormValues) => {
    setSaving(true);
    try {
      const fd = new FormData();
      fd.append('name', values.name);
      fd.append('description', values.description);
      fd.append('price', String(values.price));
      fd.append('category_id', values.category_id ?? '');
      fd.append('ingredients', values.ingredients ?? '');
      fd.append('is_featured', String(values.is_featured));
      fd.append('is_available', String(values.is_available));
      if (imageFile) fd.append('image', imageFile);

      if (editing) {
        await dishApi.update(editing.id, fd);
        toast('Dish updated', 'success');
      } else {
        await dishApi.create(fd);
        toast('Dish created', 'success');
      }
      closeModal();
      reload();
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Failed to save dish', 'error');
    } finally {
      setSaving(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleting) return;
    try {
      await dishApi.delete(deleting.id);
      toast('Dish deleted', 'success');
      reload();
    } catch (err) {
      toast(err instanceof Error ? err.message : 'Failed to delete dish', 'error');
    } finally {
      setDeleting(null);
    }
  };

  const filtered = dishes.filter(
    (d) => !search || d.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-display text-3xl text-[#F5F5F5]">Menu & Dishes</h1>
          <p className="text-[#6B6B6B] text-sm mt-1">{dishes.length} dishes total</p>
        </div>
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 bg-[#C9A050] hover:bg-[#B8903D] text-[#0A0A0A] font-semibold px-5 py-2.5 rounded-lg transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Dish
        </button>
      </div>

      <div className="relative max-w-sm mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4A4A4A]" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search dishes..."
          className="w-full bg-[#111111] border border-[#2A2A2A] focus:border-[#C9A050]/40 rounded-lg pl-9 pr-4 py-2.5 text-sm text-[#F5F5F5] placeholder-[#4A4A4A] outline-none transition-colors"
        />
      </div>

      <div className="bg-[#111111] border border-[#1E1E1E] rounded-xl overflow-hidden">
        {loading ? (
          <div className="flex justify-center py-16"><Spinner size="lg" /></div>
        ) : error ? (
          <ErrorState title="Could not load dishes" message={error} onRetry={handleRetry} />
        ) : filtered.length === 0 ? (
          <EmptyState
            icon={<UtensilsCrossed className="w-12 h-12" />}
            title={search ? 'No dishes match your search' : 'No dishes yet'}
            description={search ? 'Try a different search term.' : 'Add your first dish to start building the menu.'}
            action={
              !search ? (
                <button onClick={openCreate} className="inline-flex items-center gap-2 bg-[#C9A050] text-[#0A0A0A] font-semibold px-5 py-2.5 rounded-lg text-sm">
                  <Plus className="w-4 h-4" /> Add First Dish
                </button>
              ) : undefined
            }
          />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[#1E1E1E]">
                  {['Dish', 'Category', 'Price', 'Status', 'Actions'].map((h) => (
                    <th key={h} className="text-left text-[#4A4A4A] text-xs tracking-widest uppercase font-medium px-6 py-3">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((dish) => (
                  <tr key={dish.id} className="border-b border-[#1A1A1A] hover:bg-[#1A1A1A] transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-[#1A1A1A] flex-shrink-0">
                          {dish.image_url ? (
                            <img src={dish.image_url} alt={dish.name} className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-xl opacity-20">🍽</div>
                          )}
                        </div>
                        <div>
                          <div className="text-[#F5F5F5] font-medium flex items-center gap-2">
                            {dish.name}
                            {dish.is_featured && <Star className="w-3 h-3 text-[#C9A050]" fill="currentColor" />}
                          </div>
                          <div className="text-[#4A4A4A] text-xs mt-0.5 line-clamp-1 max-w-[200px]">{dish.description}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-[#6B6B6B]">{dish.category?.name ?? <span className="text-[#3A3A3A]">—</span>}</td>
                    <td className="px-6 py-4 text-[#C9A050] font-medium">${dish.price.toFixed(2)}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-md border ${dish.is_available
                          ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-400'
                          : 'bg-red-500/5 border-red-500/20 text-red-400'
                        }`}>
                        {dish.is_available ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                        {dish.is_available ? 'Available' : 'Hidden'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button onClick={() => openEdit(dish)} className="p-2 text-[#4A4A4A] hover:text-[#C9A050] hover:bg-[#C9A050]/5 rounded-lg transition-colors" title="Edit">
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button onClick={() => setDeleting(dish)} className="p-2 text-[#4A4A4A] hover:text-red-400 hover:bg-red-500/5 rounded-lg transition-colors" title="Delete">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={closeModal} />
          <div className="relative bg-[#111111] border border-[#2A2A2A] rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#2A2A2A] sticky top-0 bg-[#111111] z-10">
              <h2 className="font-display text-xl text-[#F5F5F5]">{editing ? 'Edit Dish' : 'New Dish'}</h2>
              <button onClick={closeModal} className="text-[#4A4A4A] hover:text-[#F5F5F5] transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5">
              <div>
                <label className="block text-sm font-medium text-[#9A9A9A] mb-2">Dish Image</label>
                <div
                  onClick={() => !compressing && fileRef.current?.click()}
                  className={`relative border-2 border-dashed rounded-xl overflow-hidden transition-colors ${compressing
                      ? 'border-[#C9A050]/40 cursor-wait'
                      : 'border-[#2A2A2A] hover:border-[#C9A050]/40 cursor-pointer'
                    }`}
                  style={{ height: imagePreview ? 'auto' : '140px' }}
                >
                  {imagePreview ? (
                    <div className="relative">
                      <img src={imagePreview} alt="Preview" className="w-full h-48 object-cover" />
                      {compressing && (
                        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center gap-2">
                          <Spinner size="md" />
                          <span className="text-[#C9A050] text-xs font-medium">Compressing…</span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                      {compressing ? <Spinner size="md" /> : <Upload className="w-8 h-8 text-[#3A3A3A]" />}
                      <span className="text-[#4A4A4A] text-sm">{compressing ? 'Compressing image…' : 'Click to upload image'}</span>
                      {!compressing && <span className="text-[#3A3A3A] text-xs">WebP · max 1200px · 2 MB limit</span>}
                    </div>
                  )}
                </div>
                <input ref={fileRef} type="file" accept="image/*" onChange={onImageChange} className="hidden" />
              </div>

              <MField label="Name" error={errors.name?.message}>
                <input {...register('name')} placeholder="e.g. Beef Tenderloin" className={mInput(!!errors.name)} />
              </MField>
              <MField label="Description" error={errors.description?.message}>
                <textarea {...register('description')} rows={3} placeholder="Describe the dish..." className={`${mInput(!!errors.description)} resize-none`} />
              </MField>
              <div className="grid grid-cols-2 gap-4">
                <MField label="Price ($)" error={errors.price?.message}>
                  <input {...register('price', { valueAsNumber: true })} type="number" step="0.01" min="0" placeholder="0.00" className={mInput(!!errors.price)} />
                </MField>
                <MField label="Category" error={undefined}>
                  <select {...register('category_id')} className={mInput(false)}>
                    <option value="">No Category</option>
                    {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </MField>
              </div>
              <MField label="Ingredients (optional)" error={undefined}>
                <input {...register('ingredients')} placeholder="e.g. Beef, truffle, cream..." className={mInput(false)} />
              </MField>
              <div className="flex gap-6">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" {...register('is_featured')} className="w-4 h-4 accent-[#C9A050]" />
                  <span className="text-sm text-[#9A9A9A]">Featured</span>
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" {...register('is_available')} className="w-4 h-4 accent-[#C9A050]" />
                  <span className="text-sm text-[#9A9A9A]">Available</span>
                </label>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={closeModal} className="flex-1 py-3 text-sm text-[#6B6B6B] border border-[#2A2A2A] rounded-lg hover:border-[#4A4A4A] transition-colors">
                  Cancel
                </button>
                <button type="submit" disabled={saving || compressing} className="flex-1 flex items-center justify-center gap-2 py-3 text-sm font-semibold bg-[#C9A050] hover:bg-[#B8903D] disabled:opacity-50 text-[#0A0A0A] rounded-lg transition-colors">
                  {saving ? <Spinner size="sm" /> : null}
                  {saving ? 'Saving…' : compressing ? 'Processing image…' : editing ? 'Save Changes' : 'Create Dish'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmDialog
        isOpen={!!deleting}
        title="Delete Dish"
        message={`Are you sure you want to delete "${deleting?.name}"? This action cannot be undone.`}
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={() => setDeleting(null)}
        variant="danger"
      />
    </div>
  );
}

function mInput(err: boolean) {
  return `w-full bg-[#1A1A1A] border ${err ? 'border-red-500/50' : 'border-[#2A2A2A] focus:border-[#C9A050]/40'} rounded-lg px-4 py-2.5 text-[#F5F5F5] placeholder-[#4A4A4A] text-sm outline-none transition-colors`;
}

function MField({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-[#9A9A9A] mb-2">{label}</label>
      {children}
      {error && <p className="mt-1.5 text-red-400 text-xs">{error}</p>}
    </div>
  );
}
