import React, { useState, useEffect } from 'react';
import { 
  MessageCircle, 
  ArrowRight, 
  ShieldCheck, 
  Truck, 
  Layers, 
  Award, 
  Sparkles, 
  ChevronRight, 
  ChevronLeft,
  Flame,
  Zap,
  Globe,
  Clock
} from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';
import { createWhatsAppLink, createGeneralWholesaleInquiryMessage } from '../../utils/whatsapp';

export const HeroBanner: React.FC = () => {
  const { settings, categories, navigateTo, banners } = useCatalog();
  const [currentSlide, setCurrentSlide] = useState(0);

  const st = settings.siteTexts || {};

  const activeBanners = (banners || []).filter(b => b.active);

  const defaultSlides = [
    {
      title: st.heroSlide1?.title || "সরাসরি ফ্যাক্টরি ও পাইকারি সোর্সিং",
      highlight: st.heroSlide1?.highlight || "পাইকারি পোশাক ক্যাটালগ BD",
      description: st.heroSlide1?.description || "ফ্রক, ২ পিস, পাঞ্জাবি, শার্ট ও থ্রি-পিসের পাইকারি বান্ডিল সরাসরি পাইকারি দরে। কোনো মধ্যস্বত্বভোগী নেই, সাশ্রয়ী পাইকারি রেট (BDT)।",
      badge: st.heroSlide1?.badge || "⭐ ১০০% ফ্যাক্টরি ডিরেক্ট পাইকারি রেট",
      bgGradient: "from-[#FF5000] via-[#FF6A00] to-[#E62E04]",
      image: st.heroSlide1?.image || "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=1000&q=80",
      cta: st.heroSlide1?.cta || "পাইকারি কালেকশন দেখুন",
      link: "#products"
    },
    {
      title: st.heroSlide2?.title || "উৎসব ও সিজনাল স্পেশাল কালেকশন",
      highlight: st.heroSlide2?.highlight || "ফ্রক, ২ পিস ও পাঞ্জাবি লট",
      description: st.heroSlide2?.description || "দোকানের জন্য দ্রুত বিক্রি হওয়া প্রিমিয়াম সুতি ফ্রক, রেডিমেড ২ পিস সেট ও এক্সক্লুসিভ ডিজিটাল প্রিন্ট পাঞ্জাবির আকর্ষণীয় পাইকারি বান্ডিল।",
      badge: st.heroSlide2?.badge || "🔥 বুটিক ও শপ ওনারদের সেরা পছন্দ",
      bgGradient: "from-slate-900 via-rose-950 to-orange-950",
      image: st.heroSlide2?.image || "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=1000&q=80",
      cta: st.heroSlide2?.cta || "হট লট দেখুন",
      link: "#products"
    },
    {
      title: st.heroSlide3?.title || "সারাদেশে নিরাপদ কুরিয়ার ডেলিভারি",
      highlight: st.heroSlide3?.highlight || "৬৪ জেলায় পাইকারি পার্সেল",
      description: st.heroSlide3?.description || "সুন্দরবন, এসএ পরিবহন, স্টিডফাস্ট ও কুরিয়ার সার্ভিসের মাধ্যমে নিরাপদে দোকানে পৌঁছে দেওয়া হয়। ভিডিও কলে স্যাম্পল দেখার সুবিধা।",
      badge: st.heroSlide3?.badge || "🚚 দ্রুত ও নির্ভরযোগ্য পাইকারি কুরিয়ার",
      bgGradient: "from-emerald-900 via-slate-900 to-slate-950",
      image: st.heroSlide3?.image || "https://images.unsplash.com/photo-1627885408803-f7253569550e?auto=format&fit=crop&w=1000&q=80",
      cta: st.heroSlide3?.cta || "যোগাযোগ ও ডেলিভারি",
      link: "#contact"
    }
  ];

  const slides = activeBanners.length > 0
    ? activeBanners.map(b => ({
        title: b.title,
        highlight: '',
        description: b.subtitle,
        badge: '⭐ পাইকারি এক্সক্লুসিভ অফার',
        bgGradient: 'from-slate-900 via-slate-800 to-orange-950',
        image: b.imageUrl,
        cta: b.buttonText || 'কালেকশন দেখুন',
        link: b.buttonLink || '#products',
      }))
    : defaultSlides;

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const handleWhatsAppGeneral = () => {
    const msg = createGeneralWholesaleInquiryMessage(settings.businessName);
    const link = createWhatsAppLink(settings.whatsappRaw || settings.whatsapp, msg);
    window.open(link, '_blank');
  };

  return (
    <section className="my-2 sm:my-4">
      {/* 3-Column Desktop Marketplace Hero (Left Categories + Center Banner + Right Sourcing Desk) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
        
        {/* Left: Category Sidebar Menu (Desktop 3 Cols) */}
        <div className="hidden lg:block lg:col-span-3 bg-white rounded-2xl border border-slate-200 shadow-xs p-3">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
            <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              {st.heroSidebarTitle || "পোশাক ক্যাটাগরি"}
            </span>
            <span className="text-[10px] bg-orange-100 text-[#FF5000] font-bold px-1.5 py-0.5 rounded">
              {st.heroSidebarBadge || "ফ্যাক্টরি ডিরেক্ট"}
            </span>
          </div>

          <div className="space-y-1">
            {categories.filter(c => c.active).slice(0, 8).map(cat => (
              <button
                key={cat.id}
                onClick={() => navigateTo({ type: 'category', slug: cat.slug })}
                className="w-full flex items-center justify-between p-2 rounded-xl text-xs font-semibold text-slate-700 hover:text-[#FF5000] hover:bg-orange-50/70 transition-all group text-left"
              >
                <div className="flex items-center gap-2 truncate">
                  <img
                    src={cat.image}
                    alt={cat.name}
                    className="w-6 h-6 rounded-md object-cover border border-slate-200 group-hover:border-orange-300"
                  />
                  <span className="truncate">{cat.name}</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#FF5000] group-hover:translate-x-0.5 transition-transform shrink-0" />
              </button>
            ))}
          </div>

          <button
            onClick={() => navigateTo({ type: 'all-products' })}
            className="mt-2.5 w-full py-2 bg-slate-50 hover:bg-orange-50 text-[#FF5000] text-xs font-bold rounded-xl text-center transition-colors flex items-center justify-center gap-1"
          >
            <span>{st.exploreCatalogBtnText || "সব কালেকশন দেখুন"}</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Center: Dynamic Interactive Slider (Desktop 6-7 Cols, Mobile Full) */}
        <div className="lg:col-span-6 relative rounded-2xl overflow-hidden shadow-md min-h-[260px] sm:min-h-[340px] flex flex-col justify-between">
          {/* Slides */}
          {slides.map((slide, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-700 bg-gradient-to-tr ${slide.bgGradient} ${
                index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              {/* Decorative Fashion Background */}
              <div className="absolute right-0 top-0 bottom-0 w-1/2 opacity-25 pointer-events-none">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="w-full h-full object-cover object-center mix-blend-overlay"
                />
              </div>

              {/* Slide Content */}
              <div className="relative z-20 h-full p-4 sm:p-7 flex flex-col justify-between text-white">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-xs text-white text-[10px] sm:text-xs font-bold tracking-wide mb-2 sm:mb-3">
                    <Sparkles className="w-3 h-3 text-yellow-300" />
                    <span>{slide.badge}</span>
                  </div>

                  <h1 className="font-heading text-xl sm:text-3xl md:text-3xl font-black tracking-tight leading-tight">
                    {slide.title}
                    <span className="block text-yellow-300 font-extrabold mt-0.5 sm:mt-1">
                      {slide.highlight}
                    </span>
                  </h1>

                  <p className="mt-2 text-xs sm:text-sm text-white/90 max-w-sm sm:max-w-md line-clamp-2 leading-relaxed">
                    {slide.description}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <button
                    onClick={() => navigateTo({ type: 'all-products' })}
                    className="px-4 py-2 sm:px-5 sm:py-2.5 bg-white text-slate-900 font-bold text-xs sm:text-sm rounded-xl shadow-md hover:bg-yellow-300 active:scale-95 transition-all flex items-center gap-1.5"
                  >
                    <span>{slide.cta}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={handleWhatsAppGeneral}
                    className="px-3.5 py-2 sm:px-4 sm:py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md active:scale-95 transition-all flex items-center gap-1.5"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-current" />
                    <span>হোয়াটসঅ্যাপে অনুসন্ধান</span>
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* Slider Pagination Dots & Navigation Controls */}
          <div className="absolute bottom-3 right-3 z-30 flex items-center gap-1.5">
            <button
              onClick={() => setCurrentSlide(prev => (prev === 0 ? slides.length - 1 : prev - 1))}
              className="p-1 rounded-full bg-black/40 text-white hover:bg-black/70 backdrop-blur-xs transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            
            <div className="flex items-center gap-1 px-1">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === currentSlide ? 'w-5 bg-white' : 'w-1.5 bg-white/40'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => setCurrentSlide(prev => (prev + 1) % slides.length)}
              className="p-1 rounded-full bg-black/40 text-white hover:bg-black/70 backdrop-blur-xs transition-colors"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right: Quick Sourcing & WhatsApp Service Box (Desktop 3 Cols) */}
        <div className="hidden lg:flex lg:col-span-3 flex-col justify-between bg-gradient-to-b from-orange-50 to-white rounded-2xl border border-orange-200/80 p-4 shadow-xs">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-[#FF5000] text-white flex items-center justify-center font-bold text-xs">
                পাইকারি
              </div>
              <div>
                <h3 className="text-xs font-bold text-slate-900">
                  {st.heroDeskTitle || "ইসলামিক পাইকারি ডেস্ক"}
                </h3>
                <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  {st.heroDeskAgentStatus || "প্রতিনিধি লাইভ আছেন"}
                </span>
              </div>
            </div>

            {/* Quick Sourcing Points */}
            <div className="space-y-2.5 my-3 text-xs">
              <div className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-[#FF5000] shrink-0 mt-0.5" />
                <p className="text-slate-700 font-medium">
                  <span className="font-bold text-slate-900">{st.heroDeskPoint1Title || "স্যাম্পল চেক:"}</span> {st.heroDeskPoint1Desc || "শো-রুমে এসে কাপড়ের কোয়ালিটি যাচাইয়ের সুযোগ।"}
                </p>
              </div>
              <div className="flex items-start gap-2">
                <Truck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <p className="text-slate-700 font-medium">
                  <span className="font-bold text-slate-900">{st.heroDeskPoint2Title || "কুরিয়ার ডেলিভারি:"}</span> {st.heroDeskPoint2Desc || "৬৪ জেলায় বিশ্বস্ত কুরিয়ারে দ্রুত ডেলিভারি।"}
                </p>
              </div>
              <div className="flex items-start gap-2">
                <Layers className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                <p className="text-slate-700 font-medium">
                  <span className="font-bold text-slate-900">{st.heroDeskPoint3Title || "সর্বনিম্ন অর্ডার (MOQ):"}</span> {st.heroDeskPoint3Desc || "প্রতি বান্ডিলে মাত্র ৪-৬ পিস থেকে শুরু।"}
                </p>
              </div>
            </div>
          </div>

          {/* Quick Action Button */}
          <div className="pt-3 border-t border-orange-100">
            <button
              onClick={handleWhatsAppGeneral}
              className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold text-xs rounded-xl shadow-sm transition-all flex items-center justify-center gap-1.5"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>{st.heroDeskButtonText || "হোয়াটসঅ্যাপে রেট জানুন"}</span>
            </button>
            <p className="text-[10px] text-center text-slate-400 mt-1.5">
              {st.heroDeskSubtext || "পোশাকের কোড বা ছবি পাঠিয়ে দ্রুত দাম ও স্টক কনফার্ম করুন"}
            </p>
          </div>
        </div>

      </div>

      {/* Trust & Guarantee Ticker Bar */}
      <div className="mt-3 bg-white border border-slate-200 rounded-xl p-2.5 sm:p-3 grid grid-cols-2 md:grid-cols-4 gap-2 text-[11px] sm:text-xs text-slate-700 font-semibold shadow-2xs">
        <div className="flex items-center gap-2 px-2">
          <ShieldCheck className="w-4 h-4 text-[#FF5000] shrink-0" />
          <span>{st.trustTicker1 || "১০০% কোয়ালিটি চেকড লট"}</span>
        </div>
        <div className="flex items-center gap-2 px-2 border-l border-slate-100 md:border-l">
          <Truck className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{st.trustTicker2 || "৬৪ জেলায় কুরিয়ার সুবিধা"}</span>
        </div>
        <div className="flex items-center gap-2 px-2 border-t md:border-t-0 md:border-l border-slate-100">
          <Award className="w-4 h-4 text-amber-500 shrink-0" />
          <span>{st.trustTicker3 || "সরাসরি ফ্যাক্টরি পাইকারি রেট"}</span>
        </div>
        <div className="flex items-center gap-2 px-2 border-t md:border-t-0 md:border-l border-slate-100">
          <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{st.trustTicker4 || "লাইভ হোয়াটসঅ্যাপ সাপোর্ট"}</span>
        </div>
      </div>
    </section>
  );
};
