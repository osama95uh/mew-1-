import React from 'react';
import { Store, ShieldCheck, Truck, Layers, MessageCircle, Phone, CheckCircle, PackageCheck, Sparkles, Globe, Plane, Award } from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';
import { createWhatsAppLink, createGeneralWholesaleInquiryMessage } from '../../utils/whatsapp';

export const AboutPage: React.FC = () => {
  const { settings, navigateTo } = useCatalog();
  const st = settings.siteTexts || {};

  const handleWhatsApp = () => {
    const msg = createGeneralWholesaleInquiryMessage(settings.businessName);
    const link = createWhatsAppLink(settings.whatsappRaw || settings.whatsapp, msg);
    window.open(link, '_blank');
  };

  const pillars = st.aboutPillars || [
    {
      title: "সরাসরি ফ্যাক্টরি রেট",
      desc: "কোনো মধ্যস্বত্বভোগী ছাড়াই সরাসরি উৎপাদনকারী কারখানা থেকে সরবরাহ করায় পাচ্ছেন সাশ্রয়ী ও আকর্ষণীয় পাইকারি রেট (BDT)।"
    },
    {
      title: "নিখুঁত ফেব্রিক ও কোয়ালিটি",
      desc: "অরিজিনাল কোরিয়ান নিদা, জুম ও কম্বড কটন কাপড়ের নিখুঁত সেলাই ও কালার গ্যারান্টি যাচাই করেই সরবরাহ করা হয়।"
    },
    {
      title: "সারাদেশে নিরাপদ কুরিয়ার",
      desc: "সুন্দরবন, এসএ পরিবহন বা স্টিডফাস্ট কুরিয়ারের মাধ্যমে বাংলাদেশের যেকোনো প্রান্তের দোকানে সুরক্ষিতভাবে পার্সেল পৌঁছে দেওয়া হয়।"
    }
  ];

  const steps = st.steps || [
    {
      num: "০১",
      title: "ক্যাটালগ ব্রাউজ বা ছবি পাঠান",
      desc: "ওয়েবসাইটের ক্যাটালগ থেকে প্রোডাক্ট কোড নির্বাচন করুন অথবা আপনার পছন্দের কাপড়ের ছবি/লিংক পাঠান।"
    },
    {
      num: "০২",
      title: "ল্যান্ডেড রেট ও কোটেশন",
      desc: "পণ্যমূল্য, কাস্টমস ও ট্রান্সপোর্ট খরচসহ বাংলায় চূড়ান্ত রেট হোয়াটসঅ্যাপে পাঠানো হবে।"
    },
    {
      num: "০৩",
      title: "স্যাম্পল চেক ও কনফার্ম",
      desc: "শো-রুমে এসে কাপড় দেখে অথবা এইচডি ভিডিও কলে পণ্যের কোয়ালিটি নিশ্চিত হয়ে লট বুকিং করুন।"
    },
    {
      num: "০৪",
      title: "দোকানে ডেলিভারি গ্রহণ",
      desc: "নির্ধারিত সময়ের মধ্যে আপনার ঠিকানায় সরাসরি কুরিয়ার পার্সেল পৌঁছে যাবে।"
    }
  ];

  return (
    <div className="space-y-6 sm:space-y-10 pb-16 max-w-5xl mx-auto px-2 sm:px-0">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-black text-white rounded-2xl p-6 sm:p-10 shadow-md relative overflow-hidden border border-orange-900/40">
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-500/20 text-orange-300 text-xs font-bold mb-3 border border-orange-500/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{st.aboutBannerBadge || "সরাসরি আন্তর্জাতিক ও দেশীয় ফ্যাক্টরি সোর্সিং"}</span>
          </div>
          <h1 className="font-heading text-2xl sm:text-4xl font-bold tracking-tight text-white">
            {st.aboutBannerTitle || "আমাদের সম্পর্কে"} - {settings.businessName}
          </h1>
          <p className="mt-3 text-xs sm:text-base text-slate-300 leading-relaxed font-medium">
            {st.aboutBannerSubtitle || settings.tagline || 'বাংলাদেশের ইসলামিক ফ্যাশন ও কাপড়ের ব্যবসায়ীদের জন্য প্রিমিয়াম পোশাক পাইকারি আমদানির বিশ্বস্ত প্রতিষ্ঠান।'}
          </p>
        </div>
      </div>

      {/* Core Business Highlights */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        {pillars.map((pillar, pIdx) => (
          <div key={pIdx} className="bg-white p-5 sm:p-6 rounded-2xl border border-slate-200 shadow-xs space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#FF5000] flex items-center justify-center font-bold">
              {pIdx === 0 ? <Globe className="w-5 h-5" /> : pIdx === 1 ? <ShieldCheck className="w-5 h-5" /> : <Truck className="w-5 h-5" />}
            </div>
            <h3 className="font-heading font-bold text-base text-slate-900">
              {pillar.title}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              {pillar.desc}
            </p>
          </div>
        ))}
      </div>

      {/* How To Order - 4 Step Wholesale Process */}
      <section className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs space-y-6">
        <div className="text-center max-w-xl mx-auto">
          <span className="text-xs font-bold text-[#FF5000] uppercase tracking-wider">
            {st.howToOrderBadge || "সহজ ৪ ধাপের সোর্সিং নিয়ম"}
          </span>
          <h2 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 mt-1">
            {st.howToOrderTitle || "যেভাবে পাইকারি অর্ডার করবেন"}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {st.howToOrderSubtitle || "সরাসরি স্বচ্ছ হিসাব ও দ্রুততম সময়ে হোয়াটসঅ্যাপে রেট কনফার্মেশন"}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((step, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 relative">
              <span className="text-2xl font-black text-[#FF5000] mb-1.5 block font-heading">{step.num}</span>
              <h4 className="font-bold text-sm text-slate-900 mb-1">{step.title}</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Warehouse & Showroom Details */}
      <section className="bg-gradient-to-r from-slate-950 to-slate-900 text-white p-6 sm:p-8 rounded-2xl shadow-md grid grid-cols-1 md:grid-cols-2 gap-6 items-center border border-orange-950/40">
        <div className="space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-yellow-400">
            {st.aboutShowroomBadge || "শো-রুম ও ওয়্যারহাউজ"}
          </span>
          <h3 className="font-heading text-xl sm:text-2xl font-bold">
            {st.aboutShowroomTitle || "আমাদের পাইকারি শো-রুম পরিদর্শন করুন"}
          </h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
            {st.aboutShowroomDesc || "কাপড় ব্যবসায়ী ও বুটিক শপ ওনারদের সরাসরি শো-রুমে এসে কাপড়ের মান যাচাই ও প্রস্তুত লট সরাসরি নিয়ে যাওয়ার সাদর আমন্ত্রণ।"}
          </p>
          <div className="pt-2 text-xs space-y-1.5 text-slate-300">
            <p><strong className="text-white">প্রতিষ্ঠানের নাম:</strong> {settings.businessName}</p>
            <p><strong className="text-white">ঠিকানা:</strong> {settings.address}</p>
            <p><strong className="text-white">খোলা থাকার সময়:</strong> {settings.openingHours}</p>
          </div>
        </div>

        <div className="flex flex-col gap-3 justify-center">
          <button
            onClick={handleWhatsApp}
            className="w-full py-3.5 px-5 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 active:scale-95 text-white font-bold text-sm rounded-xl shadow-md flex items-center justify-center gap-2 transition-all"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>হোয়াটসঅ্যাপে প্রতিনিধির সাথে কথা বলুন</span>
          </button>
          <a
            href={`tel:${settings.phoneRaw || settings.phone}`}
            className="w-full py-3.5 px-5 bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm rounded-xl border border-slate-700 flex items-center justify-center gap-2 transition-all"
          >
            <Phone className="w-4 h-4" />
            <span>শো-রুমে কল করুন ({settings.phone})</span>
          </a>
        </div>
      </section>
    </div>
  );
};
