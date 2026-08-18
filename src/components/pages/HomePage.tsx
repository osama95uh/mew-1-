import React from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  Layers, 
  MessageCircle, 
  Phone, 
  Flame, 
  Award,
  CheckSquare,
  LayoutList
} from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';
import { HeroBanner } from '../common/HeroBanner';
import { FlashDealsBar } from '../common/FlashDealsBar';
import { CategoryCard } from '../common/CategoryCard';
import { ProductCard } from '../common/ProductCard';
import { createWhatsAppLink, createGeneralWholesaleInquiryMessage } from '../../utils/whatsapp';
import { HomepageSection, Product } from '../../types';

export const HomePage: React.FC = () => {
  const { products, categories, navigateTo, settings, homepageSections } = useCatalog();

  const publishedProducts = products.filter(p => p.published);
  const activeCustomSections = (homepageSections || []).filter(s => s.active);

  const handleWhatsAppGeneral = () => {
    const msg = createGeneralWholesaleInquiryMessage(settings.businessName);
    const link = createWhatsAppLink(settings.whatsappRaw || settings.whatsapp, msg);
    window.open(link, '_blank');
  };

  const st = settings.siteTexts || {};
  const steps = st.steps || [
    {
      num: "০১",
      title: "পোশাক পছন্দ করুন বা কোড পাঠান",
      desc: "আমাদের ক্যাটালগ থেকে প্রোডাক্ট কোড বেছে নিন অথবা আপনার পছন্দের পোশাকের ছবি হোয়াটসঅ্যাপে পাঠান।"
    },
    {
      num: "০২",
      title: "ল্যান্ডেড পাইকারি রেট জানুন",
      desc: "ট্রান্সপোর্ট ও কুরিয়ারসহ চূড়ান্ত পাইকারি দর (BDT) সরাসরি হোয়াটসঅ্যাপ মেসেজে পান।"
    },
    {
      num: "০৩",
      title: "স্যাম্পল যাচাই ও কনফার্মেশন",
      desc: "শো-রুমে এসে কাপড়ের কোয়ালিটি দেখে অথবা ভিডিও কলে স্যাম্পল দেখে লট অর্ডার নিশ্চিত করুন।"
    },
    {
      num: "০৪",
      title: "দোকানে সরাসরি কুরিয়ার ডেলিভারি",
      desc: "সুন্দরবন, এসএ পরিবহন বা স্টিডফাস্ট কুরিয়ারের মাধ্যমে বাংলাদেশের ৬৪ জেলায় দ্রুত পৌঁছে যাবে।"
    }
  ];

  // Helper to resolve products for dynamic sections
  const getProductsForSection = (sec: HomepageSection): Product[] => {
    const limit = sec.productLimit || 8;
    switch (sec.sectionType) {
      case 'featured_products':
        return publishedProducts.filter(p => p.isNoorOriginal || p.newCollection).slice(0, limit);
      case 'new_collection':
        return publishedProducts.filter(p => p.newCollection).slice(0, limit);
      case 'noor_originals':
        return publishedProducts.filter(p => p.isNoorOriginal).slice(0, limit);
      case 'category_products':
        return publishedProducts.filter(
          p => p.categoryId === sec.categoryId || p.categorySlug === sec.categorySlug || p.category === sec.categoryName
        ).slice(0, limit);
      case 'manual_products':
        if (!sec.manualProductIds || sec.manualProductIds.length === 0) return [];
        return publishedProducts.filter(p => sec.manualProductIds?.includes(p.id)).slice(0, limit);
      default:
        return publishedProducts.slice(0, limit);
    }
  };

  return (
    <div className="space-y-6 sm:space-y-10 pb-8">
      
      {/* 1. Marketplace Hero Banner */}
      <HeroBanner />

      {/* 2. Flash Wholesale Deals Bar */}
      <FlashDealsBar />

      {/* 3. Top Categories Section */}
      <section className="px-2 sm:px-0">
        <div className="flex items-center justify-between mb-3 sm:mb-4 pb-1 border-b border-slate-200">
          <div>
            <h2 className="font-heading text-base sm:text-xl font-bold text-slate-900 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF5000]" />
              <span>{st.popularCategoriesTitle || "জনপ্রিয় পোশাক ক্যাটাগরি"}</span>
            </h2>
            <p className="text-xs text-slate-500 hidden sm:block">
              {st.popularCategoriesSubtitle || "সরাসরি ফ্যাক্টরি পাইকারি ফ্রক, ২ পিস, পাঞ্জাবি, শার্ট ও বুটিক পোশাকের লট"}
            </p>
          </div>
          <button
            onClick={() => navigateTo({ type: 'all-products' })}
            className="text-xs sm:text-sm font-bold text-[#FF5000] hover:text-[#E62E04] flex items-center gap-1 select-none"
          >
            <span>সবগুলো দেখুন</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Categories Horizontal / Grid */}
        <div className="grid grid-cols-4 sm:grid-cols-4 md:grid-cols-8 gap-2 sm:gap-4 overflow-x-auto no-scrollbar py-1">
          {categories.filter(c => c.active !== false).map(cat => {
            const count = publishedProducts.filter(
              p => p.categoryId === cat.id || p.categorySlug === cat.slug || p.category === cat.name
            ).length;
            return (
              <CategoryCard
                key={cat.id}
                category={cat}
                count={count}
                variant="circle"
              />
            );
          })}
        </div>
      </section>

      {/* 4. DYNAMIC HOMEPAGE SECTIONS (When configured in CMS) OR DEFAULT SECTIONS */}
      {activeCustomSections.length > 0 ? (
        /* DYNAMIC CMS SECTIONS */
        activeCustomSections.map(sec => {
          const sectionProds = getProductsForSection(sec);
          if (sectionProds.length === 0) return null;

          return (
            <section key={sec.id} className="px-2 sm:px-0">
              <div className="flex items-center justify-between mb-3 sm:mb-4 bg-gradient-to-r from-orange-50 via-orange-50/40 to-transparent p-2.5 sm:p-3 rounded-xl border-l-4 border-[#FF5000]">
                <div>
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-[#FF5000]" />
                    <h2 className="font-heading text-sm sm:text-xl font-bold text-slate-900 uppercase tracking-tight">
                      {sec.title}
                    </h2>
                  </div>
                  {sec.subtitle && (
                    <p className="text-[11px] sm:text-xs text-slate-600 font-medium">
                      {sec.subtitle}
                    </p>
                  )}
                </div>

                <button
                  onClick={() => {
                    if (sec.categoryId || sec.categorySlug) {
                      navigateTo({ type: 'category', slug: sec.categorySlug || sec.categoryId || '' });
                    } else {
                      navigateTo({ type: 'all-products' });
                    }
                  }}
                  className="px-3 py-1.5 bg-[#FF5000] hover:bg-[#E62E04] active:scale-95 text-white text-xs font-bold rounded-lg transition-all shadow-xs flex items-center gap-1 shrink-0"
                >
                  <span>আরো দেখুন</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              {/* Product Grid: EXACTLY 2 columns on Mobile, 3 on tablet, 4 on desktop */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4 md:gap-5">
                {sectionProds.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          );
        })
      ) : (
        /* DEFAULT CURATED SECTIONS */
        <>
          {/* New Collection Section */}
          {publishedProducts.filter(p => p.newCollection).length > 0 && (
            <section className="px-2 sm:px-0">
              <div className="flex items-center justify-between mb-3 sm:mb-4 bg-gradient-to-r from-orange-50 via-orange-50/40 to-transparent p-2.5 sm:p-3 rounded-xl border-l-4 border-[#FF5000]">
                <div>
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-[#FF5000]" />
                    <h2 className="font-heading text-sm sm:text-xl font-bold text-slate-900 uppercase tracking-tight">
                      {st.newSeasonTitle || "নতুন সিজন কালেকশন (হট সেলিং লট)"}
                    </h2>
                  </div>
                  <p className="text-[11px] sm:text-xs text-slate-600 font-medium">
                    {st.newSeasonSubtitle || "রিটেইলার ও শো-রুমের জন্য প্রস্তুত রানিং পাইকারি পোশাক"}
                  </p>
                </div>
                <button
                  onClick={() => navigateTo({ type: 'all-products' })}
                  className="px-3 py-1.5 bg-[#FF5000] hover:bg-[#E62E04] active:scale-95 text-white text-xs font-bold rounded-lg transition-all shadow-xs flex items-center gap-1"
                >
                  <span>{st.newSeasonButtonText || "আরো দেখুন"}</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4 md:gap-5">
                {publishedProducts.filter(p => p.newCollection).slice(0, 8).map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          )}

          {/* Noor Originals Section */}
          {publishedProducts.filter(p => p.isNoorOriginal).length > 0 && (
            <section className="px-2 sm:px-0">
              <div className="flex items-center justify-between mb-3 sm:mb-4 bg-gradient-to-r from-amber-50 via-orange-50/30 to-transparent p-2.5 sm:p-3 rounded-xl border-l-4 border-amber-500">
                <div>
                  <div className="flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-amber-600" />
                    <h2 className="font-heading text-sm sm:text-xl font-bold text-slate-900 uppercase tracking-tight">
                      নূর অরিজিনালস প্রিমিয়াম লট
                    </h2>
                  </div>
                  <p className="text-[11px] sm:text-xs text-slate-600 font-medium">
                    আমাদের নিজস্ব ফ্যাক্টরি তত্ত্বাবধানে তৈরি এক্সক্লুসিভ ডিজাইনার পোশাক
                  </p>
                </div>
                <button
                  onClick={() => navigateTo({ type: 'all-products' })}
                  className="text-xs sm:text-sm font-bold text-[#FF5000] hover:text-[#E62E04] flex items-center gap-1 hover:underline"
                >
                  <span>সবগুলো দেখুন</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4 md:gap-5">
                {publishedProducts.filter(p => p.isNoorOriginal).slice(0, 8).map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </section>
          )}
        </>
      )}

      {/* 5. How Wholesale Sourcing Works */}
      <section className="mx-2 sm:mx-0 p-5 sm:p-7 bg-white rounded-2xl border border-orange-100 shadow-xs">
        <div className="text-center max-w-2xl mx-auto mb-6">
          <span className="text-[10px] sm:text-xs font-bold bg-orange-100 text-[#FF5000] px-2.5 py-1 rounded-full uppercase tracking-wider">
            {st.howToOrderBadge || "সহজ ও নির্ভরযোগ্য সোর্সিং প্রক্রিয়া"}
          </span>
          <h3 className="font-heading text-lg sm:text-2xl font-bold text-slate-900 mt-2">
            {st.howToOrderTitle || "পাইকারি অর্ডার করার সহজ ৪ ধাপ"}
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            {st.howToOrderSubtitle || "বাংলাদেশের ফ্যাশন ও বুটিক শপ ওনারদের জন্য ঝামেলাহীন পাইকারি সার্ভিস।"}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((step, idx) => (
            <div key={idx} className="bg-slate-50 rounded-xl p-4 border border-slate-200/80 relative">
              <span className="text-2xl font-black text-[#FF5000] block mb-1 font-heading">
                {step.num}
              </span>
              <h4 className="text-xs sm:text-sm font-bold text-slate-800 mb-1">
                {step.title}
              </h4>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Mid-Page B2B Wholesale Banner */}
      <section className="mx-2 sm:mx-0 p-4 sm:p-6 bg-gradient-to-r from-[#1A1A1A] via-slate-900 to-slate-950 rounded-2xl text-white shadow-md flex flex-col md:flex-row items-center justify-between gap-4 border border-orange-900/40">
        <div className="space-y-1 text-center md:text-left">
          <span className="text-xs font-bold text-yellow-400 uppercase tracking-wider">
            {st.b2bBannerBadge || "কাস্টম সোর্সিং ডেস্ক"}
          </span>
          <h3 className="font-heading text-base sm:text-xl font-bold">
            {st.b2bBannerTitle || "আন্তর্জাতিক ফ্যাক্টরি থেকে কাস্টম কাপড়ের লট দরকার?"}
          </h3>
          <p className="text-xs text-slate-300">
            {st.b2bBannerDescription || "পোশাকের ছবি বা শো-রুমের কাস্টম চাহিদাপত্র পাঠিয়ে সরাসরি আমাদের পাইকারি প্রতিনিধি টিমের সাথে কথা বলুন।"}
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={handleWhatsAppGeneral}
            className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md flex items-center gap-2 transition-all"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>{st.b2bBannerBtnWhatsApp || "হোয়াটসঅ্যাপ এজেন্ট"}</span>
          </button>
          <a
            href={`tel:${settings.phoneRaw || settings.phone}`}
            className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-100 font-semibold text-xs sm:text-sm rounded-xl border border-slate-700 flex items-center gap-2"
          >
            <Phone className="w-3.5 h-3.5" />
            <span>{st.b2bBannerBtnCall || "শো-রুমে কল করুন"}</span>
          </a>
        </div>
      </section>

      {/* 7. All Products from Catalog */}
      <section className="px-2 sm:px-0">
        <div className="flex items-center justify-between mb-3 sm:mb-4 pb-2 border-b border-slate-200">
          <div>
            <h2 className="font-heading text-sm sm:text-xl font-bold text-slate-900 uppercase tracking-tight">
              {st.allWholesaleTitle || "সকল পাইকারি পোশাক কালেকশন"}
            </h2>
            <span className="text-[11px] sm:text-xs text-slate-500">
              {st.allWholesaleSubtitle || "দোকানের জন্য বিভিন্ন ক্যাটাগরির রেডি পাইকারি পোশাক"}
            </span>
          </div>
          <button
            onClick={() => navigateTo({ type: 'all-products' })}
            className="text-xs sm:text-sm font-bold text-[#FF5000] hover:text-[#E62E04] flex items-center gap-1 hover:underline"
          >
            <span>সম্পূর্ণ ক্যাটালগ</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4 md:gap-5">
          {publishedProducts.slice(0, 8).map(product => (
            <ProductCard key={`more-${product.id}`} product={product} />
          ))}
        </div>

        {/* Center CTA Button */}
        <div className="mt-8 text-center">
          <button
            id="btn-explore-full-catalog"
            onClick={() => navigateTo({ type: 'all-products' })}
            className="px-6 py-3 bg-gradient-to-r from-[#FF5000] to-[#FF6A00] hover:from-[#E62E04] hover:to-[#FF5000] active:scale-95 text-white font-bold text-sm rounded-xl shadow-md inline-flex items-center gap-2 transition-all"
          >
            <Layers className="w-4 h-4" />
            <span>{st.exploreCatalogBtnText || "সম্পূর্ণ ক্যাটালগ দেখুন"} ({publishedProducts.length}টি লট)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
