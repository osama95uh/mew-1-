import React, { useMemo } from 'react';
import { ChevronRight, MessageCircle, ArrowLeft, Layers, ShieldCheck, Flame } from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';
import { ProductCard } from '../common/ProductCard';
import { createWhatsAppLink } from '../../utils/whatsapp';

interface CategoryProductsPageProps {
  slug: string;
}

export const CategoryProductsPage: React.FC<CategoryProductsPageProps> = ({ slug }) => {
  const { products, categories, navigateTo, settings } = useCatalog();

  const category = useMemo(() => {
    return categories.find(c => c.slug === slug) || {
      id: 'custom',
      name: slug.replace(/-/g, ' ').toUpperCase(),
      slug: slug,
      image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=80',
      description: 'Exclusive 1688 factory wholesale clothing lots for boutique resellers and shop owners in Bangladesh.',
      active: true,
    };
  }, [categories, slug]);

  const categoryProducts = useMemo(() => {
    return products.filter(p => p.published && p.categorySlug === slug);
  }, [products, slug]);

  const handleWhatsAppCategoryInquiry = () => {
    const msg = `আসসালামু আলাইকুম ${settings.businessName},\n\nআমি একজন কাপড়ের রিটেইলার/শপ ওনার। আপনাদের *${category.name}* ক্যাটাগরির নতুন পাইকারি লট ডিজাইন ও রেট জানতে চাচ্ছি।`;
    const link = createWhatsAppLink(settings.whatsappRaw || settings.whatsapp, msg);
    window.open(link, '_blank');
  };

  return (
    <div className="space-y-4 sm:space-y-6 pb-12">
      {/* Breadcrumb navigation */}
      <div className="px-2 sm:px-0 flex items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-1.5 truncate">
          <button onClick={() => navigateTo({ type: 'home' })} className="hover:text-[#FF5000]">হোম</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <button onClick={() => navigateTo({ type: 'all-products' })} className="hover:text-[#FF5000]">ক্যাটাগরি</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-900 font-bold truncate">{category.name}</span>
        </div>
        <button
          onClick={() => navigateTo({ type: 'all-products' })}
          className="text-xs font-bold text-[#FF5000] hover:underline flex items-center gap-1 shrink-0"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>সকল ক্যাটাগরি</span>
        </button>
      </div>

      {/* Category Banner (ChinaOnlineBD Sourcing Style) */}
      <div className="relative rounded-2xl overflow-hidden bg-slate-950 text-white min-h-[140px] sm:min-h-[180px] flex flex-col justify-end p-4 sm:p-6 mx-2 sm:mx-0 shadow-md border border-orange-900/30">
        <img
          src={category.image}
          alt={category.name}
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-slate-950/70 to-transparent" />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-yellow-400 bg-black/60 px-2.5 py-1 rounded-md border border-yellow-400/30">
              পাইকারি ক্যাটাগরি
            </span>
            <h1 className="font-heading text-xl sm:text-3xl font-bold mt-1.5 text-white">
              {category.name}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl line-clamp-2 mt-0.5 font-medium">
              {category.description || `${category.name} ক্যাটাগরির প্রস্তুত পাইকারি পোশাকের স্টক ও আকর্ষণীয় ডিজাইন।`}
            </p>
          </div>

          <button
            onClick={handleWhatsAppCategoryInquiry}
            className="self-start sm:self-auto px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5 transition-all shrink-0"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>{category.name} রেট জানুন</span>
          </button>
        </div>
      </div>

      {/* Stock count & MOQ indicator */}
      <div className="px-2 sm:px-0 flex items-center justify-between text-xs text-slate-600">
        <span className="font-bold text-slate-900">
          উপলব্ধ লট: <span className="text-[#FF5000]">{categoryProducts.length}টি লট</span>
        </span>
        <span className="flex items-center gap-1 text-slate-600 font-semibold">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          ফ্যাক্টরি ডিরেক্ট পাইকারি রেট
        </span>
      </div>

      {/* Product Grid: 2 columns on mobile, 4 on desktop */}
      {categoryProducts.length > 0 ? (
        <div className="px-2 sm:px-0 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4 md:gap-5">
          {categoryProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-12 text-center max-w-md mx-auto my-8">
          <Layers className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="font-heading font-bold text-base text-slate-900">
            {category.name} ক্যাটাগরিতে বর্তমানে কোনো লট নেই
          </h3>
          <p className="text-xs text-slate-500 mt-1 mb-4">
            নতুন লটের আমদানি চলছে। বিস্তারিত জানতে হোয়াটসঅ্যাপে যোগাযোগ করুন।
          </p>
          <button
            onClick={() => navigateTo({ type: 'all-products' })}
            className="px-4 py-2 bg-[#FF5000] text-white text-xs font-bold rounded-xl hover:bg-[#E62E04]"
          >
            অন্যান্য ক্যাটাগরি দেখুন
          </button>
        </div>
      )}
    </div>
  );
};
