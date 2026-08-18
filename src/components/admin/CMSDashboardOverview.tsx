import React from 'react';
import { 
  Package, 
  CheckCircle2, 
  FileText, 
  Layers, 
  Sparkles, 
  Flame, 
  Plus, 
  ArrowRight, 
  Clock, 
  Activity,
  Eye,
  EyeOff,
  Edit,
  ExternalLink
} from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';
import { Product } from '../../types';

interface CMSDashboardOverviewProps {
  onOpenAddProduct: () => void;
  onOpenEditProduct: (product: Product) => void;
  onNavigateTab: (tab: any) => void;
}

export const CMSDashboardOverview: React.FC<CMSDashboardOverviewProps> = ({
  onOpenAddProduct,
  onOpenEditProduct,
  onNavigateTab,
}) => {
  const { 
    products, 
    categories, 
    activityLogs, 
    togglePublish, 
    isFullAdmin, 
    navigateTo 
  } = useCatalog();

  const totalProducts = products.length;
  const publishedProducts = products.filter(p => p.published).length;
  const draftProducts = products.filter(p => !p.published).length;
  const noorOriginals = products.filter(p => p.isNoorOriginal).length;
  const newCollectionCount = products.filter(p => p.newCollection).length;
  const totalCategories = categories.length;

  const recentProducts = products.slice(0, 6);
  const recentLogs = activityLogs.slice(0, 8);

  const formatLogAction = (action: string) => {
    switch (action) {
      case 'product_created': return { text: 'নতুন প্রোডাক্ট যোগ করা হয়েছে', color: 'text-emerald-600 bg-emerald-50' };
      case 'product_updated': return { text: 'প্রোডাক্ট তথ্য আপডেট করা হয়েছে', color: 'text-blue-600 bg-blue-50' };
      case 'product_deleted': return { text: 'প্রোডাক্ট মুছে ফেলা হয়েছে', color: 'text-rose-600 bg-rose-50' };
      case 'product_published': return { text: 'প্রোডাক্ট লাইভ করা হয়েছে', color: 'text-emerald-600 bg-emerald-50' };
      case 'product_unpublished': return { text: 'প্রোডাক্ট ড্রাফটে নেওয়া হয়েছে', color: 'text-amber-600 bg-amber-50' };
      case 'category_created': return { text: 'নতুন ক্যাটাগরি তৈরি হয়েছে', color: 'text-purple-600 bg-purple-50' };
      case 'category_updated': return { text: 'ক্যাটাগরি আপডেট করা হয়েছে', color: 'text-purple-600 bg-purple-50' };
      case 'banner_created': return { text: 'নতুন ব্যানার যোগ হয়েছে', color: 'text-orange-600 bg-orange-50' };
      case 'banner_updated': return { text: 'ব্যানার আপডেট হয়েছে', color: 'text-orange-600 bg-orange-50' };
      case 'settings_updated': return { text: 'সাইট সেটিংস আপডেট হয়েছে', color: 'text-indigo-600 bg-indigo-50' };
      case 'homepage_section_created': return { text: 'হোমপেজ সেকশন তৈরি হয়েছে', color: 'text-teal-600 bg-teal-50' };
      case 'homepage_section_updated': return { text: 'হোমপেজ সেকশন আপডেট হয়েছে', color: 'text-teal-600 bg-teal-50' };
      default: return { text: action.replace(/_/g, ' '), color: 'text-slate-600 bg-slate-100' };
    }
  };

  const formatTimeAgo = (isoString: string) => {
    try {
      const diff = Date.now() - new Date(isoString).getTime();
      const mins = Math.floor(diff / (1000 * 60));
      if (mins < 1) return 'এইমাত্র';
      if (mins < 60) return `${mins} মিনিট আগে`;
      const hours = Math.floor(mins / 60);
      if (hours < 24) return `${hours} ঘন্টা আগে`;
      const days = Math.floor(hours / 24);
      return `${days} দিন আগে`;
    } catch {
      return '';
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. Stat Cards Overview */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {/* Total Products */}
        <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-[11px] sm:text-xs font-semibold">মোট প্রোডাক্ট</span>
            <Package className="w-4 h-4 text-slate-400" />
          </div>
          <p className="text-xl sm:text-2xl font-bold text-slate-900 font-heading">{totalProducts}</p>
          <span className="text-[10px] text-slate-400 mt-0.5 block">ক্যাটালগ আইটেম</span>
        </div>

        {/* Published */}
        <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-emerald-200/80 shadow-xs">
          <div className="flex items-center justify-between text-emerald-600 mb-1">
            <span className="text-[11px] sm:text-xs font-semibold">লাইভ (পাবলিশড)</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <p className="text-xl sm:text-2xl font-bold text-emerald-700 font-heading">{publishedProducts}</p>
          <span className="text-[10px] text-emerald-600/80 mt-0.5 block">পাবলিক ভিজিটররা দেখতে পায়</span>
        </div>

        {/* Draft */}
        <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-amber-200/80 shadow-xs">
          <div className="flex items-center justify-between text-amber-600 mb-1">
            <span className="text-[11px] sm:text-xs font-semibold">ড্রাফট (হাইড)</span>
            <FileText className="w-4 h-4 text-amber-500" />
          </div>
          <p className="text-xl sm:text-2xl font-bold text-amber-700 font-heading">{draftProducts}</p>
          <span className="text-[10px] text-amber-600/80 mt-0.5 block">শুধুমাত্র এডমিনে দৃশ্যমান</span>
        </div>

        {/* Categories */}
        <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-purple-200/80 shadow-xs">
          <div className="flex items-center justify-between text-purple-600 mb-1">
            <span className="text-[11px] sm:text-xs font-semibold">ক্যাটাগরি</span>
            <Layers className="w-4 h-4 text-purple-500" />
          </div>
          <p className="text-xl sm:text-2xl font-bold text-purple-700 font-heading">{totalCategories}</p>
          <span className="text-[10px] text-purple-600/80 mt-0.5 block">পোশাক বিভাগ</span>
        </div>

        {/* Noor Originals */}
        <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-orange-200/80 shadow-xs">
          <div className="flex items-center justify-between text-[#FF5000] mb-1">
            <span className="text-[11px] sm:text-xs font-semibold">নূর অরিজিনাল</span>
            <Sparkles className="w-4 h-4 text-[#FF5000]" />
          </div>
          <p className="text-xl sm:text-2xl font-bold text-[#FF5000] font-heading">{noorOriginals}</p>
          <span className="text-[10px] text-orange-600/80 mt-0.5 block">সিগনেচার কালেকশন</span>
        </div>

        {/* New Season */}
        <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-rose-200/80 shadow-xs">
          <div className="flex items-center justify-between text-rose-600 mb-1">
            <span className="text-[11px] sm:text-xs font-semibold">নতুন সিজন লট</span>
            <Flame className="w-4 h-4 text-rose-500" />
          </div>
          <p className="text-xl sm:text-2xl font-bold text-rose-700 font-heading">{newCollectionCount}</p>
          <span className="text-[10px] text-rose-600/80 mt-0.5 block">হট সেলিং লট</span>
        </div>
      </div>

      {/* 2. Quick Action Bar */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-4 rounded-2xl text-white shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h3 className="font-heading text-sm sm:text-base font-bold text-white flex items-center gap-2">
            <span>ক্যাটালগ কুইক কন্ট্রোল</span>
            <span className="text-[10px] bg-orange-500/30 text-orange-300 px-2 py-0.5 rounded-full font-sans border border-orange-500/40">
              Supabase Live
            </span>
          </h3>
          <p className="text-xs text-slate-300 mt-0.5">
            নতুন পোশাক যোগ করুন অথবা ব্যানার ও হোমপেজ সেকশন কনফিগার করুন।
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            id="btn-quick-add-product"
            onClick={onOpenAddProduct}
            className="px-3.5 py-2 bg-[#FF5000] hover:bg-[#E62E04] active:scale-95 text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-1.5 transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>নতুন পোশাক যোগ করুন</span>
          </button>
          <button
            onClick={() => onNavigateTab('products')}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl border border-slate-700 flex items-center gap-1.5 transition-all"
          >
            <Package className="w-3.5 h-3.5" />
            <span>সকল প্রোডাক্ট ({totalProducts})</span>
          </button>
        </div>
      </div>

      {/* 3. Grid: Recent Products + Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Recent Products (7 Cols) */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-xs p-4 sm:p-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
            <div>
              <h3 className="font-heading text-sm sm:text-base font-bold text-slate-900">
                সম্প্রতি যোগ করা পোশাক
              </h3>
              <p className="text-[11px] text-slate-500">সর্বশেষ এন্ট্রি ও স্ট্যাটাস</p>
            </div>
            <button
              onClick={() => onNavigateTab('products')}
              className="text-xs font-bold text-[#FF5000] hover:underline flex items-center gap-1"
            >
              <span>সকল দেখুন</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {recentProducts.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-400">
                কোনো প্রোডাক্ট পাওয়া যায়নি
              </div>
            ) : (
              recentProducts.map(p => (
                <div key={p.id} className="py-2.5 flex items-center justify-between gap-3 group">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={p.primaryImage || p.images[0] || 'https://via.placeholder.com/60'}
                      alt={p.name}
                      className="w-11 h-11 rounded-lg object-cover border border-slate-200 shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-black text-slate-900">
                          {p.productCode}
                        </span>
                        {p.published ? (
                          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                            লাইভ
                          </span>
                        ) : (
                          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200">
                            ড্রাফট
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600 truncate font-medium mt-0.5">
                        {p.name}
                      </p>
                      <span className="text-[10px] text-slate-400">
                        {p.category} • {p.colors.length} কালার
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => togglePublish(p.id)}
                      title={p.published ? 'ড্রাফটে নিন' : 'পাবলিশ করুন'}
                      className={`p-1.5 rounded-lg border transition-colors ${
                        p.published
                          ? 'border-emerald-200 text-emerald-600 hover:bg-emerald-50'
                          : 'border-slate-200 text-slate-400 hover:bg-slate-50'
                      }`}
                    >
                      {p.published ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      onClick={() => onOpenEditProduct(p)}
                      title="সম্পাদনা করুন"
                      className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => navigateTo({ type: 'product-details', code: p.productCode })}
                      title="পাবলিক ভিউ"
                      className="p-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right: Recent Activity Logs (5 Cols) */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-xs p-4 sm:p-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-slate-600" />
              <div>
                <h3 className="font-heading text-sm sm:text-base font-bold text-slate-900">
                  অ্যাক্টিভিটি লগ
                </h3>
                <p className="text-[11px] text-slate-500">এডমিন ও মডারেটর কার্যাবলীর ইতিহাস</p>
              </div>
            </div>
            {isFullAdmin && (
              <button
                onClick={() => onNavigateTab('logs')}
                className="text-xs font-bold text-[#FF5000] hover:underline"
              >
                বিস্তারিত
              </button>
            )}
          </div>

          <div className="space-y-2.5">
            {recentLogs.length === 0 ? (
              <div className="py-8 text-center text-xs text-slate-400">
                এখনো কোনো অ্যাক্টিভিটি লগ নেই
              </div>
            ) : (
              recentLogs.map(log => {
                const badge = formatLogAction(log.action);
                return (
                  <div key={log.id} className="p-2.5 rounded-xl bg-slate-50/80 border border-slate-100 flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md inline-block mb-1 ${badge.color}`}>
                        {badge.text}
                      </span>
                      {log.metadata?.productCode && (
                        <p className="text-[11px] text-slate-700 font-mono font-bold truncate">
                          {log.metadata.productCode} - {log.metadata.name || ''}
                        </p>
                      )}
                      {log.metadata?.title && !log.metadata?.productCode && (
                        <p className="text-[11px] text-slate-700 truncate">
                          {log.metadata.title}
                        </p>
                      )}
                      {log.metadata?.name && !log.metadata?.productCode && (
                        <p className="text-[11px] text-slate-700 truncate">
                          {log.metadata.name}
                        </p>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-400 shrink-0 flex items-center gap-1 mt-0.5">
                      <Clock className="w-2.5 h-2.5" />
                      <span>{formatTimeAgo(log.createdAt)}</span>
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
