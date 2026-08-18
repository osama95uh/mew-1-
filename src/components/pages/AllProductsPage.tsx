import React, { useState, useMemo, useEffect } from 'react';
import { Search, Filter, Sparkles, X, ChevronRight, Layers, ArrowUpDown, Tag } from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';
import { ProductCard } from '../common/ProductCard';

interface AllProductsPageProps {
  initialCategory?: string;
  initialQuery?: string;
}

export const AllProductsPage: React.FC<AllProductsPageProps> = ({
  initialCategory,
  initialQuery,
}) => {
  const { products, categories, searchQuery, setSearchQuery, navigateTo } = useCatalog();

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'all');
  const [filterNewOnly, setFilterNewOnly] = useState<boolean>(false);
  const [filterFeaturedOnly, setFilterFeaturedOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'newest' | 'code' | 'name'>('newest');

  useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(initialCategory);
    }
  }, [initialCategory]);

  const filteredProducts = useMemo(() => {
    return products
      .filter(p => p.published)
      .filter(p => {
        // Category filter
        if (selectedCategory !== 'all' && p.categorySlug !== selectedCategory) {
          return false;
        }
        // New Collection
        if (filterNewOnly && !p.newCollection) {
          return false;
        }
        // Featured
        if (filterFeaturedOnly && !p.featured) {
          return false;
        }
        // Search Query
        if (searchQuery.trim()) {
          const q = searchQuery.trim().toLowerCase();
          const matchCode = p.productCode.toLowerCase().includes(q);
          const matchName = p.name.toLowerCase().includes(q);
          const matchCategory = p.category.toLowerCase().includes(q);
          const matchFabric = p.fabric?.toLowerCase().includes(q);
          if (!matchCode && !matchName && !matchCategory && !matchFabric) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'newest') {
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        }
        if (sortBy === 'code') {
          return a.productCode.localeCompare(b.productCode);
        }
        if (sortBy === 'name') {
          return a.name.localeCompare(b.name);
        }
        return 0;
      });
  }, [products, selectedCategory, filterNewOnly, filterFeaturedOnly, searchQuery, sortBy]);

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setFilterNewOnly(false);
    setFilterFeaturedOnly(false);
    setSearchQuery('');
    setSortBy('newest');
  };

  return (
    <div className="space-y-4 sm:space-y-6 pb-12">
      {/* Breadcrumbs & Title */}
      <div className="px-2 sm:px-0">
        <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1">
          <button onClick={() => navigateTo({ type: 'home' })} className="hover:text-[#FF5000]">হোম</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-900 font-bold">পাইকারি ক্যাটালগ</span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h1 className="font-heading text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900">
              সকল পাইকারি পোশাকের লট
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              মোট {filteredProducts.length}টি ভেরিফাইড পাইকারি পোশাকের লট প্রদর্শিত হচ্ছে
            </p>
          </div>

          {/* Sort selector */}
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <span className="text-xs font-bold text-slate-600 flex items-center gap-1">
              <ArrowUpDown className="w-3.5 h-3.5" /> সাজান:
            </span>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as any)}
              className="text-xs bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 font-bold text-slate-800 focus:border-[#FF5000] outline-none shadow-2xs"
            >
              <option value="newest">নতুন আমদানি (সবার আগে)</option>
              <option value="code">প্রোডাক্ট কোড (A-Z)</option>
              <option value="name">পোশাকের নাম (A-Z)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Category Pills Slider (ChinaOnlineBD Style) */}
      <div className="px-2 sm:px-0 flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
        <button
          onClick={() => setSelectedCategory('all')}
          className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
            selectedCategory === 'all'
              ? 'bg-[#FF5000] text-white shadow-xs'
              : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-400'
          }`}
        >
          সবগুলো ({products.filter(p => p.published).length})
        </button>

        {categories.filter(c => c.active).map(cat => {
          const count = products.filter(p => p.published && p.categorySlug === cat.slug).length;
          const isSelected = selectedCategory === cat.slug;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.slug)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                isSelected
                  ? 'bg-[#FF5000] text-white shadow-xs'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-400'
              }`}
            >
              {cat.name} ({count})
            </button>
          );
        })}
      </div>

      {/* Search & Secondary Filter Bar */}
      <div className="px-2 sm:px-0 bg-white p-3 rounded-2xl border border-slate-200 shadow-2xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex-1 min-w-[200px] relative">
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="প্রোডাক্ট কোড (যেমন: WD-1025), ফেব্রিক বা নাম দিয়ে খুঁজুন..."
            className="w-full pl-9 pr-8 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-[#FF5000] outline-none"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="p-1 text-slate-400 hover:text-slate-700 absolute right-2 top-1/2 -translate-y-1/2"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Quick Filter Badges */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setFilterNewOnly(!filterNewOnly)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors flex items-center gap-1 ${
              filterNewOnly
                ? 'bg-orange-100 text-[#FF5000] border border-orange-300'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Sparkles className="w-3 h-3 text-[#FF5000]" />
            <span>নতুন কালেকশন</span>
          </button>

          <button
            onClick={() => setFilterFeaturedOnly(!filterFeaturedOnly)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              filterFeaturedOnly
                ? 'bg-amber-100 text-amber-900 border border-amber-300'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            জনপ্রিয় লট
          </button>

          {(selectedCategory !== 'all' || filterNewOnly || filterFeaturedOnly || searchQuery) && (
            <button
              onClick={handleResetFilters}
              className="text-xs text-[#FF5000] hover:underline font-bold px-2 py-1"
            >
              রিসেট
            </button>
          )}
        </div>
      </div>

      {/* Product Grid: 2 Columns on Mobile, 3 on Tablet, 4 on Desktop */}
      {filteredProducts.length > 0 ? (
        <div className="px-2 sm:px-0 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4 md:gap-5">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-12 text-center max-w-md mx-auto my-8">
          <Layers className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="font-heading font-bold text-base text-slate-900">
            কোনো প্রোডাক্ট পাওয়া যায়নি
          </h3>
          <p className="text-xs text-slate-500 mt-1 mb-4">
            অনুগ্রহ করে অন্য কোনো কি-ওয়ার্ড অথবা ক্যাটাগরি ফিল্টার নির্বাচন করুন।
          </p>
          <button
            onClick={handleResetFilters}
            className="px-4 py-2 bg-[#FF5000] text-white text-xs font-bold rounded-xl hover:bg-[#E62E04]"
          >
            ফিল্টার রিসেট করুন
          </button>
        </div>
      )}
    </div>
  );
};
