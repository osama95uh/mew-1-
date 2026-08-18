import React, { useState } from 'react';
import { 
  LayoutList, 
  Plus, 
  Trash2, 
  Edit, 
  ArrowUp, 
  ArrowDown, 
  Check, 
  AlertCircle, 
  Eye, 
  EyeOff,
  Sparkles,
  Layers,
  Flame,
  CheckSquare
} from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';
import { HomepageSection, HomepageSectionType } from '../../types';

export const HomepageSectionBuilder: React.FC = () => {
  const { 
    homepageSections, 
    categories, 
    products, 
    addHomepageSection, 
    updateHomepageSection, 
    deleteHomepageSection, 
    reorderHomepageSections 
  } = useCatalog();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSection, setEditingSection] = useState<HomepageSection | null>(null);

  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [sectionType, setSectionType] = useState<HomepageSectionType>('featured_products');
  const [categoryId, setCategoryId] = useState<string>('');
  const [productLimit, setProductLimit] = useState<number>(8);
  const [active, setActive] = useState<boolean>(true);
  const [selectedProductIds, setSelectedProductIds] = useState<string[]>([]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const openAddModal = () => {
    setEditingSection(null);
    setTitle('');
    setSubtitle('');
    setSectionType('featured_products');
    setCategoryId(categories[0]?.id || '');
    setProductLimit(8);
    setActive(true);
    setSelectedProductIds([]);
    setFeedback(null);
    setIsModalOpen(true);
  };

  const openEditModal = (sec: HomepageSection) => {
    setEditingSection(sec);
    setTitle(sec.title);
    setSubtitle(sec.subtitle);
    setSectionType(sec.sectionType);
    setCategoryId(sec.categoryId || (categories[0]?.id || ''));
    setProductLimit(sec.productLimit || 8);
    setActive(sec.active);
    setSelectedProductIds(sec.manualProductIds || []);
    setFeedback(null);
    setIsModalOpen(true);
  };

  const getSectionTypeLabel = (type: HomepageSectionType) => {
    switch (type) {
      case 'featured_products': return { label: 'ফিচারড প্রোডাক্ট', icon: Sparkles, color: 'text-amber-600 bg-amber-50 border-amber-200' };
      case 'new_collection': return { label: 'নতুন কালেকশন', icon: Flame, color: 'text-rose-600 bg-rose-50 border-rose-200' };
      case 'noor_originals': return { label: 'নূর অরিজিনালস', icon: Sparkles, color: 'text-orange-600 bg-orange-50 border-orange-200' };
      case 'category_products': return { label: 'ক্যাটাগরি নির্দিষ্ট', icon: Layers, color: 'text-purple-600 bg-purple-50 border-purple-200' };
      case 'manual_products': return { label: 'কাস্টম নির্বাচিত', icon: CheckSquare, color: 'text-blue-600 bg-blue-50 border-blue-200' };
      default: return { label: type, icon: LayoutList, color: 'text-slate-600 bg-slate-50 border-slate-200' };
    }
  };

  const handleToggleProduct = (prodId: string) => {
    setSelectedProductIds(prev => 
      prev.includes(prodId) ? prev.filter(id => id !== prodId) : [...prev, prodId]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setFeedback({ type: 'error', message: 'সেকশনের নাম দেওয়া আবশ্যক' });
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);

    const selectedCat = categories.find(c => c.id === categoryId);

    try {
      if (editingSection) {
        const res = await updateHomepageSection(editingSection.id, {
          title: title.trim(),
          subtitle: subtitle.trim(),
          sectionType,
          categoryId: sectionType === 'category_products' ? categoryId : null,
          categoryName: sectionType === 'category_products' ? selectedCat?.name : undefined,
          categorySlug: sectionType === 'category_products' ? selectedCat?.slug : undefined,
          productLimit: Number(productLimit) || 8,
          active,
          manualProductIds: sectionType === 'manual_products' ? selectedProductIds : undefined,
        });

        if (res.error) {
          setFeedback({ type: 'error', message: res.error });
        } else {
          setIsModalOpen(false);
        }
      } else {
        const res = await addHomepageSection({
          title: title.trim(),
          subtitle: subtitle.trim(),
          sectionType,
          categoryId: sectionType === 'category_products' ? categoryId : null,
          categoryName: sectionType === 'category_products' ? selectedCat?.name : undefined,
          categorySlug: sectionType === 'category_products' ? selectedCat?.slug : undefined,
          productLimit: Number(productLimit) || 8,
          active,
          displayOrder: homepageSections.length,
          manualProductIds: sectionType === 'manual_products' ? selectedProductIds : undefined,
        });

        if (res.error) {
          setFeedback({ type: 'error', message: res.error });
        } else {
          setIsModalOpen(false);
        }
      }
    } catch (err: any) {
      setFeedback({ type: 'error', message: err?.message || 'সেকশন সেভ করতে ব্যর্থ হয়েছে' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('আপনি কি নিশ্চিত যে এই হোমপেজ সেকশনটি মুছে ফেলতে চান?')) return;
    await deleteHomepageSection(id);
  };

  const handleToggleActive = async (sec: HomepageSection) => {
    await updateHomepageSection(sec.id, { active: !sec.active });
  };

  const handleMove = async (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= homepageSections.length) return;

    const newSections = [...homepageSections];
    const temp = newSections[index];
    newSections[index] = newSections[targetIndex];
    newSections[targetIndex] = temp;

    await reorderHomepageSections(newSections.map(s => s.id));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h3 className="font-heading text-base font-bold text-slate-900 flex items-center gap-2">
            <LayoutList className="w-4 h-4 text-[#FF5000]" />
            <span>হোমপেজ সেকশন বিল্ডার</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            হোমপেজের বিভিন্ন পোশাক ডিসপ্লে সেকশন সাজান ও কাস্টমাইজ করুন
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="px-4 py-2 bg-[#FF5000] hover:bg-[#E62E04] active:scale-95 text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-1.5 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>নতুন সেকশন যোগ করুন</span>
        </button>
      </div>

      {/* Sections List */}
      <div className="space-y-3">
        {homepageSections.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-slate-400">
            <LayoutList className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="text-xs">কোনো হোমপেজ সেকশন নেই। নতুন সেকশন যোগ করুন।</p>
          </div>
        ) : (
          homepageSections.map((sec, index) => {
            const typeInfo = getSectionTypeLabel(sec.sectionType);
            const Icon = typeInfo.icon;

            return (
              <div
                key={sec.id}
                className={`bg-white rounded-2xl border p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 transition-all ${
                  sec.active ? 'border-slate-200 shadow-xs' : 'border-slate-200 bg-slate-50/70 opacity-75'
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center text-[#FF5000] shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-bold text-slate-900 truncate">
                        {sec.title}
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${typeInfo.color}`}>
                        {typeInfo.label}
                      </span>
                      {sec.categoryName && (
                        <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-semibold">
                          {sec.categoryName}
                        </span>
                      )}
                      {sec.active ? (
                        <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                          সক্রিয়
                        </span>
                      ) : (
                        <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-slate-200 text-slate-600">
                          লুকানো
                        </span>
                      )}
                    </div>
                    {sec.subtitle && (
                      <p className="text-xs text-slate-500 truncate mt-0.5">{sec.subtitle}</p>
                    )}
                    <span className="text-[11px] text-slate-400 mt-1 block">
                      সর্বোচ্চ প্রদর্শিত পোশাক: <strong className="text-slate-700">{sec.productLimit || 8}</strong> টি
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1.5 self-end md:self-auto shrink-0">
                  {/* Reorder Buttons */}
                  <div className="flex items-center bg-slate-100 rounded-lg p-0.5 border border-slate-200 mr-2">
                    <button
                      onClick={() => handleMove(index, 'up')}
                      disabled={index === 0}
                      className="p-1 text-slate-600 hover:text-slate-900 disabled:opacity-30 disabled:hover:text-slate-600"
                      title="উপরে নিন"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleMove(index, 'down')}
                      disabled={index === homepageSections.length - 1}
                      className="p-1 text-slate-600 hover:text-slate-900 disabled:opacity-30 disabled:hover:text-slate-600"
                      title="নিচে নিন"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    onClick={() => handleToggleActive(sec)}
                    title={sec.active ? 'নিষ্ক্রিয় করুন' : 'সক্রিয় করুন'}
                    className={`p-2 rounded-xl border transition-colors ${
                      sec.active
                        ? 'border-emerald-200 text-emerald-600 hover:bg-emerald-50'
                        : 'border-slate-200 text-slate-400 hover:bg-slate-50'
                    }`}
                  >
                    {sec.active ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </button>

                  <button
                    onClick={() => openEditModal(sec)}
                    className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
                    title="সম্পাদনা"
                  >
                    <Edit className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleDelete(sec.id)}
                    className="p-2 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 transition-colors"
                    title="মুছে ফেলুন"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Add / Edit Section Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <h3 className="font-heading text-lg font-bold text-slate-900">
              {editingSection ? 'সেকশন সম্পাদনা করুন' : 'নতুন হোমপেজ সেকশন তৈরি করুন'}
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
              {/* Title */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  সেকশন টাইটেল / নাম <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF5000]"
                  placeholder="যেমন: জনপ্রিয় পাঞ্জাবি লট"
                  required
                />
              </div>

              {/* Subtitle */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  সাবটাইটেল (Subtitle)
                </label>
                <input
                  type="text"
                  value={subtitle}
                  onChange={e => setSubtitle(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF5000]"
                  placeholder="যেমন: কারখানার সরাসরি প্রিমিয়াম পাঞ্জাবি কালেকশন"
                />
              </div>

              {/* Section Type */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    সেকশনের ধরন (Type)
                  </label>
                  <select
                    value={sectionType}
                    onChange={e => setSectionType(e.target.value as HomepageSectionType)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF5000]"
                  >
                    <option value="featured_products">ফিচারড প্রোডাক্টস (Featured)</option>
                    <option value="new_collection">নতুন কালেকশন (New Collection)</option>
                    <option value="noor_originals">নূর অরিজিনালস (Noor Originals)</option>
                    <option value="category_products">নির্দিষ্ট ক্যাটাগরি (Category Wise)</option>
                    <option value="manual_products">ম্যানুয়াল নির্বাচিত পোশাক (Custom Pick)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    প্রদর্শনের সংখ্যা (Limit)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={30}
                    value={productLimit}
                    onChange={e => setProductLimit(Number(e.target.value))}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF5000]"
                  />
                </div>
              </div>

              {/* Category Picker if category_products */}
              {sectionType === 'category_products' && (
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    ক্যাটাগরি নির্বাচন করুন
                  </label>
                  <select
                    value={categoryId}
                    onChange={e => setCategoryId(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF5000]"
                  >
                    {categories.map(c => (
                      <option key={c.id} value={c.id}>
                        {c.name} ({c.slug})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Manual Product Multiselect if manual_products */}
              {sectionType === 'manual_products' && (
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 block">
                    পোশাক নির্বাচন করুন ({selectedProductIds.length} টি নির্বাচিত)
                  </label>
                  <div className="max-h-48 overflow-y-auto border border-slate-200 rounded-xl p-2 divide-y divide-slate-100">
                    {products.map(p => {
                      const isSelected = selectedProductIds.includes(p.id);
                      return (
                        <label
                          key={p.id}
                          className="flex items-center gap-2.5 py-1.5 px-2 hover:bg-slate-50 rounded-lg cursor-pointer text-xs"
                        >
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => handleToggleProduct(p.id)}
                            className="w-4 h-4 text-[#FF5000] rounded focus:ring-[#FF5000]"
                          />
                          <img
                            src={p.primaryImage || p.images[0]}
                            alt={p.name}
                            className="w-7 h-7 object-cover rounded border border-slate-200"
                          />
                          <span className="font-mono font-bold text-slate-900">{p.productCode}</span>
                          <span className="text-slate-600 truncate">{p.name}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Active Switch */}
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="section-active-checkbox"
                  checked={active}
                  onChange={e => setActive(e.target.checked)}
                  className="w-4 h-4 text-[#FF5000] rounded focus:ring-[#FF5000]"
                />
                <label htmlFor="section-active-checkbox" className="text-xs font-bold text-slate-700">
                  সেকশনটি হোমপেজে সক্রিয় ও দৃশ্যমান রাখুন
                </label>
              </div>

              {/* Submit / Cancel */}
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
                  disabled={isSubmitting}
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
