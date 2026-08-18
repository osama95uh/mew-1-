import React, { useState } from 'react';
import { 
  Layers, 
  Plus, 
  Trash2, 
  Edit, 
  ArrowUp, 
  ArrowDown, 
  Check, 
  AlertCircle, 
  Upload,
  Image as ImageIcon
} from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';
import { Category } from '../../types';
import { storageService } from '../../services/storageService';

export const CategoryManager: React.FC = () => {
  const { categories, products, addCategory, updateCategory, deleteCategory, reorderCategories } = useCatalog();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [active, setActive] = useState(true);

  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const openAddModal = () => {
    setEditingCategory(null);
    setName('');
    setSlug('');
    setDescription('');
    setImageUrl('');
    setActive(true);
    setFeedback(null);
    setIsModalOpen(true);
  };

  const openEditModal = (cat: Category) => {
    setEditingCategory(cat);
    setName(cat.name);
    setSlug(cat.slug);
    setDescription(cat.description || '');
    setImageUrl(cat.image || '');
    setActive(true);
    setFeedback(null);
    setIsModalOpen(true);
  };

  const handleImageFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);
      setFeedback(null);
      const targetSlug = slug.trim() || 'cat';
      const res = await storageService.uploadCategoryImage(file, targetSlug);
      if (res.error || !res.data) {
        setFeedback({ type: 'error', message: res.error?.message || 'ছবি আপলোড ব্যর্থ হয়েছে' });
        return;
      }
      setImageUrl(res.data.publicUrl);
    } catch (err: any) {
      setFeedback({ type: 'error', message: err?.message || 'ক্যাটাগরি ছবি আপলোড এরর' });
    } finally {
      setIsUploading(false);
    }
  };

  const generateSlugFromName = (val: string) => {
    setName(val);
    if (!editingCategory && !slug) {
      // rough transliteration or simple clean
      const clean = val.toLowerCase().trim().replace(/[^a-zA-Z0-9]/g, '-').replace(/-+/g, '-');
      if (clean) setSlug(clean);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setFeedback({ type: 'error', message: 'ক্যাটাগরির নাম দেওয়া আবশ্যক' });
      return;
    }
    if (!slug.trim()) {
      setFeedback({ type: 'error', message: 'ক্যাটাগরির ইংরেজি Slug দেওয়া আবশ্যক' });
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);

    const cleanSlug = slug.trim().toLowerCase().replace(/[^a-z0-9-]/g, '-');

    try {
      if (editingCategory) {
        await updateCategory(editingCategory.id, {
          name: name.trim(),
          slug: cleanSlug,
          description: description.trim(),
          image: imageUrl.trim() || undefined,
        });
        setIsModalOpen(false);
      } else {
        await addCategory({
          name: name.trim(),
          slug: cleanSlug,
          description: description.trim(),
          image: imageUrl.trim() || undefined,
          icon: 'Layers',
        });
        setIsModalOpen(false);
      }
    } catch (err: any) {
      setFeedback({ type: 'error', message: err?.message || 'ক্যাটাগরি সেভ করতে সমস্যা হয়েছে' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (cat: Category) => {
    const attachedCount = products.filter(
      p => p.categoryId === cat.id || p.categorySlug === cat.slug || p.category === cat.name
    ).length;

    if (attachedCount > 0) {
      if (
        !window.confirm(
          `এই ক্যাটাগরিতে ${attachedCount} টি প্রোডাক্ট যুক্ত আছে। ক্যাটাগরি ডিলিট করলে প্রোডাক্টগুলোর ক্যাটাগরি আন-অ্যাসাইনড হবে। আপনি কি নিশ্চিত?`
        )
      ) {
        return;
      }
    } else {
      if (!window.confirm(`"${cat.name}" ক্যাটাগরি মুছে ফেলতে চান?`)) return;
    }

    await deleteCategory(cat.id);
  };

  const handleMove = async (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= categories.length) return;

    const newCats = [...categories];
    const temp = newCats[index];
    newCats[index] = newCats[targetIndex];
    newCats[targetIndex] = temp;

    await reorderCategories(newCats.map(c => c.id));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h3 className="font-heading text-base font-bold text-slate-900 flex items-center gap-2">
            <Layers className="w-4 h-4 text-[#FF5000]" />
            <span>পোশাক ক্যাটাগরি সমূহ</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            ক্যাটাগরি তৈরি, ছবি আপলোড, এডিট ও ডিসপ্লে অর্ডার সাজান
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="px-4 py-2 bg-[#FF5000] hover:bg-[#E62E04] active:scale-95 text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-1.5 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>নতুন ক্যাটাগরি তৈরি করুন</span>
        </button>
      </div>

      {/* Category List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {categories.map((cat, index) => {
          const productCount = products.filter(
            p => p.categoryId === cat.id || p.categorySlug === cat.slug || p.category === cat.name
          ).length;

          return (
            <div
              key={cat.id}
              className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-14 h-14 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0 flex items-center justify-center">
                  {cat.image ? (
                    <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                  ) : (
                    <Layers className="w-6 h-6 text-slate-400" />
                  )}
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="font-heading text-sm font-bold text-slate-900 truncate">
                      {cat.name}
                    </h4>
                    <span className="text-[10px] font-mono bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                      {cat.slug}
                    </span>
                  </div>
                  {cat.description && (
                    <p className="text-xs text-slate-500 truncate mt-0.5">{cat.description}</p>
                  )}
                  <span className="text-[11px] text-[#FF5000] font-semibold mt-1 block">
                    {productCount} টি পোশাক যুক্ত
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-1.5 shrink-0">
                {/* Reorder Buttons */}
                <div className="flex items-center bg-slate-100 rounded-lg p-0.5 border border-slate-200">
                  <button
                    onClick={() => handleMove(index, 'up')}
                    disabled={index === 0}
                    className="p-1 text-slate-600 hover:text-slate-900 disabled:opacity-30"
                    title="উপরে নিন"
                  >
                    <ArrowUp className="w-3 h-3" />
                  </button>
                  <button
                    onClick={() => handleMove(index, 'down')}
                    disabled={index === categories.length - 1}
                    className="p-1 text-slate-600 hover:text-slate-900 disabled:opacity-30"
                    title="নিচে নিন"
                  >
                    <ArrowDown className="w-3 h-3" />
                  </button>
                </div>

                <button
                  onClick={() => openEditModal(cat)}
                  className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
                  title="সম্পাদনা"
                >
                  <Edit className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => handleDelete(cat)}
                  className="p-1.5 rounded-lg border border-rose-200 text-rose-600 hover:bg-rose-50"
                  title="মুছে ফেলুন"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <h3 className="font-heading text-lg font-bold text-slate-900">
              {editingCategory ? 'ক্যাটাগরি সম্পাদনা করুন' : 'নতুন ক্যাটাগরি যোগ করুন'}
            </h3>

            {feedback && (
              <div
                className={`p-3 rounded-xl text-xs font-semibold flex items-center gap-2 ${
                  feedback.type === 'success'
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-rose-50 text-rose-800 border border-rose-200'
                }`}
              >
                {feedback.type === 'success' ? (
                  <Check className="w-4 h-4 text-emerald-600" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-rose-600" />
                )}
                <span>{feedback.message}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Image Input */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 block">
                  ক্যাটাগরি কভার ছবি
                </label>
                <div className="flex items-center gap-3">
                  {imageUrl ? (
                    <img
                      src={imageUrl}
                      alt="Preview"
                      className="w-14 h-14 rounded-xl object-cover border border-slate-200"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 flex items-center justify-center text-slate-400">
                      <ImageIcon className="w-5 h-5" />
                    </div>
                  )}

                  <div>
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg cursor-pointer transition-colors">
                      <Upload className="w-3.5 h-3.5" />
                      <span>{isUploading ? 'আপলোড হচ্ছে...' : 'ছবি নির্বাচন করুন'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageFile}
                        disabled={isUploading}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={e => setImageUrl(e.target.value)}
                  placeholder="অথবা সরাসরি ছবির URL পেস্ট করুন"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF5000]"
                />
              </div>

              {/* Name */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  ক্যাটাগরির নাম (বাংলা) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={e => generateSlugFromName(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF5000]"
                  placeholder="যেমন: পাঞ্জাবি"
                  required
                />
              </div>

              {/* Slug */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  ইংরেজি Slug (URL-এর জন্য) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={slug}
                  onChange={e => setSlug(e.target.value)}
                  className="w-full px-3 py-2 text-xs font-mono rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF5000]"
                  placeholder="যেমন: panjabi"
                  required
                />
              </div>

              {/* Description */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  সংক্ষিপ্ত বিবরণ (Description)
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF5000]"
                  placeholder="যেমন: সুতি ও সেমি-লং প্রিমিয়াম পাঞ্জাবি"
                />
              </div>

              {/* Modal Buttons */}
              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-colors"
                >
                  বাতিল
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting || isUploading}
                  className="px-5 py-2 bg-[#FF5000] hover:bg-[#E62E04] text-white text-xs font-bold rounded-xl shadow-xs transition-colors disabled:opacity-50"
                >
                  {isSubmitting ? 'সংরক্ষণ হচ্ছে...' : 'সংরক্ষণ করুন'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
