import React, { useState } from 'react';
import { 
  Image as ImageIcon, 
  Plus, 
  Trash2, 
  Edit, 
  ArrowUp, 
  ArrowDown, 
  Check, 
  AlertCircle, 
  ExternalLink,
  Upload,
  Eye,
  EyeOff
} from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';
import { Banner } from '../../types';
import { storageService } from '../../services/storageService';

export const BannerManager: React.FC = () => {
  const { banners, addBanner, updateBanner, deleteBanner, reorderBanners } = useCatalog();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState<Banner | null>(null);

  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [buttonText, setButtonText] = useState('পাইকারি কালেকশন দেখুন');
  const [buttonLink, setButtonLink] = useState('#products');
  const [active, setActive] = useState(true);

  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const openAddModal = () => {
    setEditingBanner(null);
    setTitle('');
    setSubtitle('');
    setImageUrl('');
    setButtonText('পাইকারি কালেকশন দেখুন');
    setButtonLink('#products');
    setActive(true);
    setFeedback(null);
    setIsModalOpen(true);
  };

  const openEditModal = (banner: Banner) => {
    setEditingBanner(banner);
    setTitle(banner.title);
    setSubtitle(banner.subtitle);
    setImageUrl(banner.imageUrl);
    setButtonText(banner.buttonText);
    setButtonLink(banner.buttonLink);
    setActive(banner.active);
    setFeedback(null);
    setIsModalOpen(true);
  };

  const handleImageFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);
      setFeedback(null);
      const res = await storageService.uploadBannerImage(file);
      if (res.error || !res.data) {
        setFeedback({ type: 'error', message: res.error?.message || 'ছবি আপলোড করতে ব্যর্থ হয়েছে' });
        return;
      }
      setImageUrl(res.data.publicUrl);
    } catch (err: any) {
      setFeedback({ type: 'error', message: err?.message || 'ব্যানার আপলোড এরর' });
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageUrl.trim()) {
      setFeedback({ type: 'error', message: 'ব্যানারের ছবি দেওয়া আবশ্যক' });
      return;
    }

    setIsSubmitting(true);
    setFeedback(null);

    try {
      if (editingBanner) {
        const res = await updateBanner(editingBanner.id, {
          title,
          subtitle,
          imageUrl,
          buttonText,
          buttonLink,
          active,
        });
        if (res.error) {
          setFeedback({ type: 'error', message: res.error });
        } else {
          setIsModalOpen(false);
        }
      } else {
        const res = await addBanner({
          title,
          subtitle,
          imageUrl,
          buttonText,
          buttonLink,
          active,
          displayOrder: banners.length,
        });
        if (res.error) {
          setFeedback({ type: 'error', message: res.error });
        } else {
          setIsModalOpen(false);
        }
      }
    } catch (err: any) {
      setFeedback({ type: 'error', message: err?.message || 'ব্যানার সেভ এরর' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('আপনি কি নিশ্চিত যে এই ব্যানারটি মুছে ফেলতে চান?')) return;
    await deleteBanner(id);
  };

  const handleToggleActive = async (banner: Banner) => {
    await updateBanner(banner.id, { active: !banner.active });
  };

  const handleMove = async (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= banners.length) return;

    const newBanners = [...banners];
    const temp = newBanners[index];
    newBanners[index] = newBanners[targetIndex];
    newBanners[targetIndex] = temp;

    await reorderBanners(newBanners.map(b => b.id));
  };

  return (
    <div className="space-y-6">
      {/* Header & Add Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200 shadow-xs">
        <div>
          <h3 className="font-heading text-base font-bold text-slate-900 flex items-center gap-2">
            <ImageIcon className="w-4 h-4 text-[#FF5000]" />
            <span>হোমপেজ ব্যানার স্লাইডার</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            হোমপেজের প্রধান হিরো ব্যানারগুলো পরিচালনা ও পরিবর্তন করুন
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="px-4 py-2 bg-[#FF5000] hover:bg-[#E62E04] active:scale-95 text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-1.5 transition-all self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>নতুন ব্যানার যোগ করুন</span>
        </button>
      </div>

      {/* Banner List */}
      <div className="space-y-3">
        {banners.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-slate-400">
            <ImageIcon className="w-8 h-8 mx-auto mb-2 opacity-50" />
            <p className="text-xs">কোনো ব্যানার কনফিগার করা নেই। নতুন ব্যানার যোগ করুন।</p>
          </div>
        ) : (
          banners.map((banner, index) => (
            <div
              key={banner.id}
              className={`bg-white rounded-2xl border p-4 sm:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 transition-all ${
                banner.active ? 'border-slate-200 shadow-xs' : 'border-slate-200 bg-slate-50/70 opacity-75'
              }`}
            >
              <div className="flex items-center gap-4 min-w-0 w-full md:w-auto">
                <div className="relative w-28 sm:w-36 h-18 sm:h-20 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                  <img
                    src={banner.imageUrl}
                    alt={banner.title}
                    className="w-full h-full object-cover"
                  />
                  {!banner.active && (
                    <div className="absolute inset-0 bg-slate-900/60 flex items-center justify-center text-[10px] font-bold text-white uppercase tracking-wider">
                      নিষ্ক্রিয়
                    </div>
                  )}
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-900 truncate">
                      {banner.title || 'শিরোনামহীন ব্যানার'}
                    </span>
                    {banner.active ? (
                      <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                        সক্রিয়
                      </span>
                    ) : (
                      <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-slate-200 text-slate-600">
                        লুকানো
                      </span>
                    )}
                  </div>
                  {banner.subtitle && (
                    <p className="text-xs text-slate-500 truncate mt-0.5">{banner.subtitle}</p>
                  )}
                  <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-1">
                    <span>বাটন: <strong className="text-slate-700">{banner.buttonText}</strong></span>
                    <span>•</span>
                    <span className="truncate">লিংক: {banner.buttonLink}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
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
                    disabled={index === banners.length - 1}
                    className="p-1 text-slate-600 hover:text-slate-900 disabled:opacity-30 disabled:hover:text-slate-600"
                    title="নিচে নিন"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>

                <button
                  onClick={() => handleToggleActive(banner)}
                  title={banner.active ? 'নিষ্ক্রিয় করুন' : 'সক্রিয় করুন'}
                  className={`p-2 rounded-xl border transition-colors ${
                    banner.active
                      ? 'border-emerald-200 text-emerald-600 hover:bg-emerald-50'
                      : 'border-slate-200 text-slate-400 hover:bg-slate-50'
                  }`}
                >
                  {banner.active ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>

                <button
                  onClick={() => openEditModal(banner)}
                  className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
                  title="সম্পাদনা"
                >
                  <Edit className="w-4 h-4" />
                </button>

                <button
                  onClick={() => handleDelete(banner.id)}
                  className="p-2 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 transition-colors"
                  title="মুছে ফেলুন"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <h3 className="font-heading text-lg font-bold text-slate-900">
              {editingBanner ? 'ব্যানার সম্পাদনা করুন' : 'নতুন ব্যানার যোগ করুন'}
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
                  ব্যানার ছবি <span className="text-rose-500">*</span>
                </label>
                {imageUrl && (
                  <div className="relative w-full h-32 rounded-xl overflow-hidden border border-slate-200 bg-slate-50 mb-2">
                    <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <label className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl cursor-pointer transition-colors">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{isUploading ? 'ছবি আপলোড হচ্ছে...' : 'ছবি আপলোড করুন (Storage)'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageFile}
                      disabled={isUploading}
                      className="hidden"
                    />
                  </label>
                </div>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={e => setImageUrl(e.target.value)}
                  placeholder="অথবা ছবির সরাসরি URL পেস্ট করুন"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF5000]"
                />
              </div>

              {/* Title */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">
                  শিরোনাম (Title)
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF5000]"
                  placeholder="যেমন: পাইকারি রেডিমেড পোশাকের বিশ্বস্ত কালেকশন"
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
                  placeholder="যেমন: সরাসরি কারখানা রেটে সর্বনিম্ন ১ ডজন অর্ডার করুন"
                />
              </div>

              {/* Button Text & Link */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    বাটন টেক্সট
                  </label>
                  <input
                    type="text"
                    value={buttonText}
                    onChange={e => setButtonText(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF5000]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">
                    বাটন লিংক
                  </label>
                  <input
                    type="text"
                    value={buttonLink}
                    onChange={e => setButtonLink(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF5000]"
                    placeholder="#products"
                  />
                </div>
              </div>

              {/* Active Toggle */}
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="banner-active-checkbox"
                  checked={active}
                  onChange={e => setActive(e.target.checked)}
                  className="w-4 h-4 text-[#FF5000] rounded focus:ring-[#FF5000]"
                />
                <label htmlFor="banner-active-checkbox" className="text-xs font-bold text-slate-700">
                  ব্যানারটি হোমপেজে সক্রিয় ও দৃশ্যমান রাখুন
                </label>
              </div>

              {/* Modal Actions */}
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
