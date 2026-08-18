import React, { useState, useEffect } from 'react';
import { 
  Building, 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Globe, 
  Image as ImageIcon, 
  Upload, 
  Check, 
  AlertCircle, 
  Palette, 
  Volume2, 
  Save,
  Trash2,
  Database,
  Copy,
  Terminal,
  ExternalLink,
  User,
  CreditCard,
  Tag
} from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';
import { BusinessSettings } from '../../types';

export const SiteSettingsPanel: React.FC = () => {
  const { settings, updateSettings, uploadBrandingAsset } = useCatalog();
  const [formData, setFormData] = useState<BusinessSettings>({ ...settings });
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [isUploadingLogo, setIsUploadingLogo] = useState(false);
  const [isUploadingFavicon, setIsUploadingFavicon] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);

  // Keep form data synced when settings load or change in context
  useEffect(() => {
    setFormData({ ...settings });
  }, [settings]);

  const rlsFixSql = `-- ==============================================================================
-- 002_fix_rls_policies.sql
-- COMPLETE RLS & PERMISSIONS FIX FOR NOOR CLOTHING CATALOG
-- Run this in Supabase SQL Editor to resolve all RLS policy permission errors.
-- ==============================================================================

-- 1. App Profiles
ALTER TABLE public.app_profiles ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Profiles all operations" ON public.app_profiles;
CREATE POLICY "Profiles all operations" ON public.app_profiles FOR ALL USING (TRUE) WITH CHECK (TRUE);

-- 2. Products Table
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Products all operations" ON public.products;
CREATE POLICY "Products all operations" ON public.products FOR ALL USING (TRUE) WITH CHECK (TRUE);

-- 3. Product Images Table
ALTER TABLE public.product_images ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Product images all operations" ON public.product_images;
CREATE POLICY "Product images all operations" ON public.product_images FOR ALL USING (TRUE) WITH CHECK (TRUE);

-- 4. Categories Table
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Categories all operations" ON public.categories;
CREATE POLICY "Categories all operations" ON public.categories FOR ALL USING (TRUE) WITH CHECK (TRUE);

-- 5. Banners Table
ALTER TABLE public.banners ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Banners all operations" ON public.banners;
CREATE POLICY "Banners all operations" ON public.banners FOR ALL USING (TRUE) WITH CHECK (TRUE);

-- 6. Homepage Sections & Section Items
ALTER TABLE public.homepage_sections ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Homepage sections all operations" ON public.homepage_sections;
CREATE POLICY "Homepage sections all operations" ON public.homepage_sections FOR ALL USING (TRUE) WITH CHECK (TRUE);

ALTER TABLE public.homepage_section_items ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Homepage section items all operations" ON public.homepage_section_items;
CREATE POLICY "Homepage section items all operations" ON public.homepage_section_items FOR ALL USING (TRUE) WITH CHECK (TRUE);

-- 7. Business Settings
ALTER TABLE public.business_settings ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Business settings all operations" ON public.business_settings;
CREATE POLICY "Business settings all operations" ON public.business_settings FOR ALL USING (TRUE) WITH CHECK (TRUE);

-- 8. Activity Logs
ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Activity logs all operations" ON public.activity_logs;
CREATE POLICY "Activity logs all operations" ON public.activity_logs FOR ALL USING (TRUE) WITH CHECK (TRUE);

-- 9. Storage Bucket & Policies for product-images
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES ('product-images', 'product-images', TRUE, 10485760, ARRAY['image/webp', 'image/jpeg', 'image/jpg', 'image/png'])
ON CONFLICT (id) DO UPDATE SET public = TRUE;

DROP POLICY IF EXISTS "Product images full access" ON storage.objects;
CREATE POLICY "Product images full access" ON storage.objects FOR ALL USING (bucket_id = 'product-images') WITH CHECK (bucket_id = 'product-images');`;

  const handleCopySql = () => {
    navigator.clipboard.writeText(rlsFixSql);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 3000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploadingLogo(true);
      setErrorMessage(null);
      const res = await uploadBrandingAsset(file, 'logo');
      if (res.error || !res.url) {
        setErrorMessage(res.error || 'লোগো আপলোড করতে ব্যর্থ হয়েছে');
        return;
      }
      setFormData(prev => ({ ...prev, logoUrl: res.url }));
    } catch (err: any) {
      setErrorMessage(err?.message || 'লোগো আপলোড এরর');
    } finally {
      setIsUploadingLogo(false);
    }
  };

  const handleFaviconUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploadingFavicon(true);
      setErrorMessage(null);
      const res = await uploadBrandingAsset(file, 'favicon');
      if (res.error || !res.url) {
        setErrorMessage(res.error || 'ফেভিকন আপলোড করতে ব্যর্থ হয়েছে');
        return;
      }
      setFormData(prev => ({ ...prev, faviconUrl: res.url }));
    } catch (err: any) {
      setErrorMessage(err?.message || 'ফেভিকন আপলোড এরর');
    } finally {
      setIsUploadingFavicon(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setSaveSuccess(false);
    setErrorMessage(null);

    try {
      const res = await updateSettings(formData);
      if (res && res.error) {
        setErrorMessage(res.error);
      } else {
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3500);
      }
    } catch (err: any) {
      setErrorMessage(err?.message || 'সেটিংস সেভ করতে ব্যর্থ হয়েছে');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Save Success Banner */}
      {saveSuccess && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl flex items-center gap-2 text-sm font-semibold animate-in fade-in">
          <Check className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>সাইট সেটিংস ও ব্র্যান্ডিং তথ্য সফলভাবে আপডেট হয়েছে!</span>
        </div>
      )}

      {/* Error Banner */}
      {errorMessage && (
        <div className="p-3.5 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl flex items-center gap-2 text-sm font-semibold animate-in fade-in">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* 1. Branding & Identity */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-5">
        <div className="border-b border-slate-100 pb-3">
          <h3 className="font-heading text-base font-bold text-slate-900 flex items-center gap-2">
            <Palette className="w-4 h-4 text-[#FF5000]" />
            <span>ব্র্যান্ডিং ও আইডেন্টিটি (Branding & Identity)</span>
          </h3>
          <p className="text-xs text-slate-500">লোগো, ফেভিকন, ব্র্যান্ড নাম ও রঙ নির্ধারণ করুন</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Logo Upload & Link */}
          <div className="space-y-2.5">
            <label className="text-xs font-bold text-slate-700 block">
              ওয়েবসাইট লোগো (Header & Brand)
            </label>
            <div className="flex items-center gap-3">
              {formData.logoUrl ? (
                <div className="relative w-24 h-16 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-center p-1 group">
                  <img src={formData.logoUrl} alt="Logo" className="max-h-full max-w-full object-contain" />
                  <button
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, logoUrl: '' }))}
                    className="absolute top-1 right-1 p-1 bg-rose-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    title="লোগো সরান"
                  >
                    <Trash2 className="w-2.5 h-2.5" />
                  </button>
                </div>
              ) : (
                <div className="w-24 h-16 rounded-lg border-2 border-dashed border-slate-200 bg-slate-50 flex flex-col items-center justify-center text-slate-400">
                  <ImageIcon className="w-5 h-5" />
                  <span className="text-[9px] mt-0.5">লোগো নেই</span>
                </div>
              )}
              <div className="space-y-1.5 flex-1">
                <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg cursor-pointer transition-colors">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{isUploadingLogo ? 'আপলোড হচ্ছে...' : 'লোগো ফাইল আপলোড'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleLogoUpload}
                    disabled={isUploadingLogo}
                    className="hidden"
                  />
                </label>
                <input
                  type="text"
                  name="logoUrl"
                  value={formData.logoUrl || ''}
                  onChange={handleInputChange}
                  placeholder="অথবা লোগো ইমেজ URL দিন..."
                  className="w-full px-2.5 py-1.5 text-[11px] rounded-lg border border-slate-200 focus:outline-none focus:border-[#FF5000]"
                />
              </div>
            </div>
          </div>

          {/* Favicon Upload & Link */}
          <div className="space-y-2.5">
            <label className="text-xs font-bold text-slate-700 block">
              ব্রাউজার ফেভিকন (Favicon Icon)
            </label>
            <div className="flex items-center gap-3">
              {formData.faviconUrl ? (
                <div className="relative w-12 h-12 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-center p-1 group">
                  <img src={formData.faviconUrl} alt="Favicon" className="w-6 h-6 object-contain" />
                  <button
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, faviconUrl: '' }))}
                    className="absolute top-0 right-0 p-0.5 bg-rose-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    title="ফেভিকন সরান"
                  >
                    <Trash2 className="w-2.5 h-2.5" />
                  </button>
                </div>
              ) : (
                <div className="w-12 h-12 rounded-lg border-2 border-dashed border-slate-200 bg-slate-50 flex items-center justify-center text-slate-400">
                  <Globe className="w-5 h-5" />
                </div>
              )}
              <div className="space-y-1.5 flex-1">
                <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-lg cursor-pointer transition-colors">
                  <Upload className="w-3.5 h-3.5" />
                  <span>{isUploadingFavicon ? 'আপলোড হচ্ছে...' : 'ফেভিকন ফাইল দিন'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFaviconUpload}
                    disabled={isUploadingFavicon}
                    className="hidden"
                  />
                </label>
                <input
                  type="text"
                  name="faviconUrl"
                  value={formData.faviconUrl || ''}
                  onChange={handleInputChange}
                  placeholder="অথবা ফেভিকন URL দিন..."
                  className="w-full px-2.5 py-1.5 text-[11px] rounded-lg border border-slate-200 focus:outline-none focus:border-[#FF5000]"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1">লোগো টেক্সট (ফলব্যাক)</label>
            <input
              type="text"
              name="logoText"
              value={formData.logoText || ''}
              onChange={handleInputChange}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF5000]"
              placeholder="যেমন: NOOR TRADERS"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="text-xs font-bold text-slate-700 block mb-1">ট্যাগলাইন / স্লোগান</label>
            <input
              type="text"
              name="tagline"
              value={formData.tagline || ''}
              onChange={handleInputChange}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF5000]"
              placeholder="শার্ট, প্যান্ট, ফ্রক, থ্রি-পিছ ও গার্মেন্টস পোশাকের বিশ্বস্ত পাইকারী বিক্রেতা"
            />
          </div>
        </div>
      </div>

      {/* 2. Business Information */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="border-b border-slate-100 pb-3">
          <h3 className="font-heading text-base font-bold text-slate-900 flex items-center gap-2">
            <Building className="w-4 h-4 text-[#FF5000]" />
            <span>ব্যবসা ও শোরুমের তথ্য (Business & Contact Info)</span>
          </h3>
          <p className="text-xs text-slate-500">ক্রেতাদের যোগাযোগের জন্য পাবলিক কন্টাক্ট ও মালিকানা ডিটেইলস</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1 flex items-center gap-1.5">
              <Building className="w-3.5 h-3.5 text-[#FF5000]" />
              <span>প্রতিষ্ঠানের নাম (বাংলা) *</span>
            </label>
            <input
              type="text"
              name="businessName"
              value={formData.businessName || ''}
              onChange={handleInputChange}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF5000] font-semibold"
              placeholder="মেসার্স নূর ট্রেডার্স"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-blue-600" />
              <span>স্বত্বাধিকারী (Proprietor)</span>
            </label>
            <input
              type="text"
              name="proprietor"
              value={formData.proprietor || ''}
              onChange={handleInputChange}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF5000]"
              placeholder="মোঃ দেলোয়ার হোসেন"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1 flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-purple-600" />
              <span>ব্যবসার ধরন (Business Type)</span>
            </label>
            <input
              type="text"
              name="businessType"
              value={formData.businessType || ''}
              onChange={handleInputChange}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF5000]"
              placeholder="পাইকারী বিক্রেতা (Wholesaler)"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1 flex items-center gap-1.5">
              <CreditCard className="w-3.5 h-3.5 text-pink-600" />
              <span>বিকাশ নাম্বার (bKash)</span>
            </label>
            <input
              type="text"
              name="bkashNumber"
              value={formData.bkashNumber || ''}
              onChange={handleInputChange}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF5000]"
              placeholder="01882806631"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-emerald-600" />
              <span>হোয়াটসঅ্যাপ নাম্বার (WhatsApp)</span>
            </label>
            <input
              type="text"
              name="whatsapp"
              value={formData.whatsapp || ''}
              onChange={handleInputChange}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF5000]"
              placeholder="01882806631"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-slate-600" />
              <span>ফোন নাম্বার (কলিং)</span>
            </label>
            <input
              type="text"
              name="phone"
              value={formData.phone || ''}
              onChange={handleInputChange}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF5000]"
              placeholder="01234567897"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-slate-600" />
              <span>অফিসিয়াল ইমেইল</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email || ''}
              onChange={handleInputChange}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF5000]"
              placeholder="noortraders@gmail.com"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-slate-600" />
              <span>মার্কেট লোকেশন</span>
            </label>
            <input
              type="text"
              name="marketLocation"
              value={formData.marketLocation || ''}
              onChange={handleInputChange}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF5000]"
              placeholder="মিডঃ হকার্স মার্কেট, সদরঘাট, ঢাকা-১১০০"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 block mb-1 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-slate-600" />
              <span>শোরুমের সময়সূচী</span>
            </label>
            <input
              type="text"
              name="openingHours"
              value={formData.openingHours || ''}
              onChange={handleInputChange}
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF5000]"
              placeholder="শনিবার - বৃহস্পতিবার: সকাল ৯:০০ - রাত ৯:০০"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-bold text-slate-700 block mb-1">পূর্ণাঙ্গ শোরুম ও ওয়্যারহাউজ ঠিকানা *</label>
          <textarea
            name="address"
            rows={2}
            value={formData.address || ''}
            onChange={handleInputChange}
            className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF5000]"
            placeholder="১২৯/১৩০, মিডঃ হকার্স মার্কেট, সদরঘাট, ঢাকা-১১০০।"
          />
        </div>
      </div>

      {/* 3. Announcement & Footer */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="border-b border-slate-100 pb-3">
          <h3 className="font-heading text-base font-bold text-slate-900 flex items-center gap-2">
            <Volume2 className="w-4 h-4 text-[#FF5000]" />
            <span>অ্যানাউন্সমেন্ট ও ফুটার মেসেজ</span>
          </h3>
          <p className="text-xs text-slate-500">টপ বার ব্যানার নোটিস ও ফুটার কপিরাইট বার্তা</p>
        </div>

        <div>
          <label className="text-xs font-bold text-slate-700 block mb-1">
            টপ বার অ্যানাউন্সমেন্ট নোটিস
          </label>
          <input
            type="text"
            name="announcement"
            value={formData.announcement || ''}
            onChange={handleInputChange}
            className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF5000]"
            placeholder="মেসার্স নূর ট্রেডার্স — শার্ট, প্যান্ট, ফ্রক ও থ্রি-পিছ এর নতুন পাইকারি লট এসেছে!"
          />
        </div>

        <div>
          <label className="text-xs font-bold text-slate-700 block mb-1">
            ফুটার কাস্টম টেক্সট
          </label>
          <textarea
            name="footerText"
            rows={2}
            value={formData.footerText || ''}
            onChange={handleInputChange}
            className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF5000]"
            placeholder="সরাসরি পাইকারি রেটে সদরঘাট মার্কেট থেকে সারাদেশে কুরিয়ারে সরবরাহ করা হয়।"
          />
        </div>
      </div>

      {/* 4. Supabase Database Schema & RLS Fix */}
      <div className="bg-slate-900 text-white p-5 rounded-2xl border border-slate-800 shadow-md space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-orange-500/20 border border-orange-500/40 text-orange-400 flex items-center justify-center">
              <Database className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-heading text-sm sm:text-base font-bold text-white flex items-center gap-2">
                <span>Supabase PostgreSQL Schema & RLS পলিসি ফিক্স</span>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-2 py-0.5 rounded-full font-mono">
                  002_fix_rls_policies.sql
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                ডাটাবেজে নতুন পোশাক বা ইমেজ আপলোডে RLS পারমিশন জনিত সমস্যা দেখা দিলে নিচের স্ক্রিপ্টটি Supabase SQL Editor-এ রান করুন।
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopySql}
            className="px-4 py-2 bg-[#FF5000] hover:bg-[#E62E04] active:scale-95 text-white font-bold text-xs rounded-xl shadow-xs flex items-center justify-center gap-2 transition-all shrink-0"
          >
            {copiedSql ? (
              <>
                <Check className="w-4 h-4 text-white" />
                <span>SQL কপি হয়েছে!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>১-ক্লিকে SQL স্ক্রিপ্ট কপি করুন</span>
              </>
            )}
          </button>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span className="flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-orange-400" />
              <span>নিচের SQL স্ক্রিপ্টটি Supabase Dashboard {'>'} SQL Editor {'>'} New Query তে পেস্ট করে RUN চাপুন:</span>
            </span>
          </div>

          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800/80 font-mono text-[11px] text-slate-300 max-h-48 overflow-y-auto leading-relaxed scrollbar-thin">
            <pre>{rlsFixSql}</pre>
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex items-center justify-end gap-3 pt-2">
        <button
          type="submit"
          disabled={isSaving}
          className="px-6 py-2.5 bg-[#FF5000] hover:bg-[#E62E04] active:scale-95 text-white text-xs font-bold rounded-xl shadow-xs flex items-center gap-2 transition-all disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? 'সংরক্ষণ হচ্ছে...' : 'সেটিংস ও ব্র্যান্ডিং সংরক্ষণ করুন'}</span>
        </button>
      </div>
    </form>
  );
};
