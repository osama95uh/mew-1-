import React from 'react';
import { Store, Phone, MessageCircle, Mail, MapPin, Clock, ShieldCheck, ArrowRight, Lock, Truck, CreditCard } from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';
import { createWhatsAppLink, createGeneralWholesaleInquiryMessage } from '../../utils/whatsapp';

export const Footer: React.FC = () => {
  const { settings, categories, navigateTo, isAdmin } = useCatalog();
  const st = settings.siteTexts || {};

  const handleWhatsApp = () => {
    const msg = createGeneralWholesaleInquiryMessage(settings.businessName);
    const link = createWhatsAppLink(settings.whatsappRaw || settings.whatsapp, msg);
    window.open(link, '_blank');
  };

  return (
    <footer className="bg-[#111111] text-slate-300 pt-10 pb-20 md:pb-10 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Wholesale Support Banner */}
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-5 sm:p-7 border border-orange-900/40 mb-8 flex flex-col md:flex-row items-center justify-between gap-5 shadow-lg">
          <div className="flex items-center gap-4 text-left">
            <div className="w-12 h-12 rounded-xl bg-[#FF5000]/10 border border-[#FF5000]/30 text-[#FF5000] flex items-center justify-center shrink-0">
              <MessageCircle className="w-6 h-6 fill-current" />
            </div>
            <div>
              <h3 className="font-heading text-lg sm:text-xl font-bold text-white">
                {st.footerSupportBannerTitle || "পাইকারি পোশাকে বড় লট অর্ডার বা বিশেষ অনুসন্ধান করতে চান?"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                {st.footerSupportBannerSubtitle || "যেকোনো পোশাকের ছবি, কোড বা রেফারেন্স হোয়াটসঅ্যাপে পাঠিয়ে তাৎক্ষণিক পাইকারি রেট ও স্টক জানুন।"}
              </p>
            </div>
          </div>
          <button
            id="btn-footer-cta-whatsapp"
            onClick={handleWhatsApp}
            className="w-full md:w-auto px-6 py-3 bg-gradient-to-r from-[#FF5000] to-[#FF6A00] hover:from-[#E62E04] hover:to-[#FF5000] active:scale-95 text-white font-bold text-sm rounded-xl shadow-lg shadow-orange-950/40 flex items-center justify-center gap-2 transition-all shrink-0"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>{st.footerSupportBannerBtnText || "হোয়াটসঅ্যাপে কথা বলুন"}</span>
          </button>
        </div>

        {/* 4-Column Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-slate-800">
          
          {/* Col 1: Brand & Mission */}
          <div className="space-y-3.5">
            <div className="flex items-center gap-2 select-none">
              <div className="w-9 h-9 rounded-xl bg-[#FF5000] text-white flex items-center justify-center shadow-sm">
                <Store className="w-5 h-5" />
              </div>
              <div>
                <span className="font-heading font-black text-lg text-white tracking-tight leading-none block">
                  {settings.businessName}
                </span>
                <span className="text-[10px] font-bold text-orange-400 uppercase tracking-wider">
                  {st.footerBrandTagline || "ইসলামিক ফ্যাশন পাইকারি সোর্সিং বাংলাদেশ"}
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {st.footerAboutDesc || "বাংলাদেশের খুচরা পোশাক বিক্রেতা ও বুটিক শপ ওনারদের জন্য সরাসরি ফ্যাক্টরি রেটে প্রিমিয়াম ইসলামিক পোশাক সরবরাহের বিশ্বস্ত বি২বি পাইকারি প্ল্যাটফর্ম।"}
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/60 border border-slate-700 text-xs text-slate-300">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{st.footerBadgeText || "ভেরিফাইড বি২বি পাইকারি সাপ্লায়ার"}</span>
            </div>
          </div>

          {/* Col 2: Garment Categories */}
          <div>
            <h4 className="font-heading font-bold text-sm text-white uppercase tracking-wider mb-3.5">
              পোশাকের লট কালেকশন
            </h4>
            <ul className="space-y-2 text-xs">
              {categories.filter(c => c.active).slice(0, 6).map(cat => (
                <li key={cat.id}>
                  <button
                    onClick={() => navigateTo({ type: 'category', slug: cat.slug })}
                    className="hover:text-[#FF5000] transition-colors flex items-center gap-1.5 text-slate-400"
                  >
                    <ArrowRight className="w-3 h-3 text-slate-600" />
                    <span>{cat.name}</span>
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => navigateTo({ type: 'all-products' })}
                  className="text-[#FF5000] font-semibold hover:underline mt-1"
                >
                  সব ক্যাটালগ দেখুন &rarr;
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Sourcing & Help */}
          <div>
            <h4 className="font-heading font-bold text-sm text-white uppercase tracking-wider mb-3.5">
              আমদানি ও তথ্য
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button
                  onClick={() => navigateTo({ type: 'home' })}
                  className="hover:text-[#FF5000] transition-colors"
                >
                  মূল পাতা (Home)
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo({ type: 'about' })}
                  className="hover:text-[#FF5000] transition-colors"
                >
                  আমদানি ও পাইকারি ডেলিভারি নিয়ম
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo({ type: 'contact' })}
                  className="hover:text-[#FF5000] transition-colors"
                >
                  ঢাকা শো-রুম ও ওয়্যারহাউজ
                </button>
              </li>
              <li>
                <button
                  onClick={() => navigateTo({ type: 'admin-login' })}
                  className="hover:text-[#FF5000] transition-colors flex items-center gap-1 text-slate-500"
                >
                  <Lock className="w-3 h-3" />
                  <span>অ্যাডমিন লগইন</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact & Warehouse */}
          <div>
            <h4 className="font-heading font-bold text-sm text-white uppercase tracking-wider mb-3.5">
              শো-রুম ও হেল্পলাইন
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FF5000] shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={`tel:${settings.phoneRaw || settings.phone}`} className="hover:text-white transition-colors">
                  {settings.phone} (হটলাইন)
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                <a
                  href={createWhatsAppLink(settings.whatsappRaw || settings.whatsapp, createGeneralWholesaleInquiryMessage(settings.businessName))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {settings.whatsapp} (লাইভ হোয়াটসঅ্যাপ)
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <a href={`mailto:${settings.email}`} className="hover:text-white transition-colors truncate">
                  {settings.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-[11px] text-slate-500 pt-1">
                <Clock className="w-3.5 h-3.5 shrink-0" />
                <span>{settings.openingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Courier Logistics & Payment Methods Badges */}
        <div className="py-6 border-b border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5 text-center md:text-left">
              কুরিয়ার ডেলিভারি পার্টনার (৬৪ জেলা)
            </span>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
              {['সুন্দরবন কুরিয়ার', 'এসএ পরিবহন', 'স্টিডফাস্ট', 'রেডএক্স', 'পাঠাও পার্সেল', 'কাগজপত্র ও ট্রান্সপোর্ট'].map((courier, i) => (
                <span key={i} className="px-2.5 py-1 rounded-md bg-slate-800 text-slate-300 text-[11px] font-medium border border-slate-700">
                  {courier}
                </span>
              ))}
            </div>
          </div>

          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5 text-center md:text-right">
              টাকা পরিশোধের মাধ্যম (BDT)
            </span>
            <div className="flex flex-wrap items-center justify-center md:justify-end gap-2">
              {['বিকাশ (মার্চেন্ট/পার্সোনাল)', 'নগদ', 'রকেট', 'ব্যাংক ট্রান্সফার', 'শো-রুম ক্যাশ'].map((pm, i) => (
                <span key={i} className="px-2.5 py-1 rounded-md bg-slate-800 text-slate-300 text-[11px] font-medium border border-slate-700">
                  {pm}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Legal & Note */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {settings.businessName}। সর্বস্বত্ব সংরক্ষিত।</p>
          <div className="flex items-center gap-4">
            <span className="text-[11px] text-slate-400">ইসলামিক ফ্যাশন বি২বি পাইকারি নেটওয়ার্ক</span>
            {isAdmin && (
              <button
                onClick={() => navigateTo({ type: 'admin-dashboard' })}
                className="text-amber-400 font-semibold hover:underline"
              >
                অ্যাডমিন প্যানেল
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
