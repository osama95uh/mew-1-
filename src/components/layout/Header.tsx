import React, { useState, useRef, useEffect } from 'react';
import { 
  Search, 
  Phone, 
  MessageCircle, 
  Menu, 
  X, 
  ChevronDown, 
  Sparkles, 
  Store, 
  Lock, 
  LogOut, 
  ArrowRight, 
  Camera, 
  Globe, 
  Flame, 
  HelpCircle,
  Truck,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';
import { createWhatsAppLink, createGeneralWholesaleInquiryMessage } from '../../utils/whatsapp';
import { ImageSearchModal } from '../common/ImageSearchModal';

export const Header: React.FC = () => {
  const {
    settings,
    categories,
    products,
    navigateTo,
    pageView,
    searchQuery,
    setSearchQuery,
    isAdmin,
    logout,
  } = useCatalog();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isImageSearchOpen, setIsImageSearchOpen] = useState(false);
  const [searchPlatform, setSearchPlatform] = useState<'all' | '1688' | 'taobao' | 'code'>('all');
  const [localSearch, setLocalSearch] = useState(searchQuery);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Sync external search query
  useEffect(() => {
    setLocalSearch(searchQuery);
  }, [searchQuery]);

  // Click outside to close category dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsCategoryDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = localSearch.trim();
    if (query) {
      setSearchQuery(query);
      navigateTo({ type: 'all-products', searchQuery: query });
      setIsSearchFocused(false);
    }
  };

  const handleSelectSuggestedProduct = (code: string) => {
    setIsSearchFocused(false);
    navigateTo({ type: 'product-details', code });
  };

  const handleSelectSuggestedCategory = (slug: string) => {
    setIsSearchFocused(false);
    navigateTo({ type: 'category', slug });
  };

  const handleWhatsAppGeneral = () => {
    const msg = createGeneralWholesaleInquiryMessage(settings.businessName);
    const link = createWhatsAppLink(settings.whatsappRaw || settings.whatsapp, msg);
    window.open(link, '_blank');
  };

  // Search suggestions filtered from products & categories
  const searchSuggestions = React.useMemo(() => {
    const query = localSearch.trim().toLowerCase();
    if (!query || query.length < 2) return { products: [], categories: [] };

    const matchedProds = products
      .filter(p => p.published)
      .filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.productCode.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.fabric.toLowerCase().includes(query)
      )
      .slice(0, 4);

    const matchedCats = categories
      .filter(c => c.active)
      .filter(c => c.name.toLowerCase().includes(query))
      .slice(0, 3);

    return { products: matchedProds, categories: matchedCats };
  }, [localSearch, products, categories]);

  const trendingTags = [
    { label: 'থ্রি পিস', filter: 'থ্রি পিস' },
    { label: 'পাঞ্জাবি', filter: 'পাঞ্জাবি' },
    { label: 'কটন ড্রেস', filter: 'ড্রেস' },
    { label: 'দুবাই আবায়া', filter: 'আবায়া' },
    { label: 'ক্যাজুয়াল শার্ট', filter: 'শার্ট' },
    { label: 'বাচ্চাদের সেট', filter: 'বাচ্চাদের' },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-white border-b border-orange-100/80 shadow-xs">
        {/* Top Announcement Bar (ChinaOnlineBD Style) */}
        <div className="bg-[#18181B] text-slate-200 text-[11px] sm:text-xs py-1.5 px-3">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2 truncate">
              <span className="bg-[#FF5000] text-white text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                ১৬৮৮ ও ফ্যাক্টরি এজেন্ট
              </span>
              <span className="truncate text-slate-300 font-medium">
                {settings.announcement || "সরাসরি চীন ও ফ্যাক্টরি থেকে পাইকারি পোশাক আমদানি • ঢাকায় ল্যান্ডেড কস্ট (BDT)"}
              </span>
            </div>
            
            <div className="hidden md:flex items-center gap-4 text-slate-300 font-medium shrink-0 ml-4">
              <div className="flex items-center gap-1 text-orange-400">
                <Truck className="w-3.5 h-3.5" />
                <span>৬৪ জেলায় কুরিয়ার ডেলিভারি</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-emerald-400" />
                <a href={`tel:${settings.phoneRaw || settings.phone}`} className="hover:text-white transition-colors">
                  হেল্পলাইন: {settings.phone}
                </a>
              </div>
              <span>•</span>
              <button 
                onClick={() => navigateTo({ type: 'contact' })}
                className="hover:text-orange-400 transition-colors"
              >
                শো-রুম ও যোগাযোগ
              </button>
            </div>
          </div>
        </div>

        {/* Main Header Container */}
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3.5">
          <div className="flex items-center justify-between gap-3 sm:gap-6">
            
            {/* Brand Logo - ChinaOnlineBD Marketplace Aesthetic */}
            <div
              id="brand-logo-btn"
              onClick={() => navigateTo({ type: 'home' })}
              className="flex items-center gap-2.5 cursor-pointer select-none group shrink-0"
            >
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-tr from-[#FF5000] via-[#FF6A00] to-[#E62E04] text-white flex items-center justify-center shadow-md shadow-orange-500/20 group-hover:scale-105 transition-transform">
                <Store className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-heading font-black text-lg sm:text-2xl tracking-tight text-slate-900 leading-none">
                    {settings.businessName === "[YOUR BUSINESS NAME]" ? "ChinaOnlineBD" : settings.businessName}
                  </span>
                  <span className="text-[10px] font-bold bg-[#FF5000] text-white px-1.5 py-0.5 rounded uppercase tracking-wider">
                    পাইকারি
                  </span>
                </div>
                <span className="text-[10px] sm:text-[11px] font-bold text-[#FF5000] tracking-wide mt-0.5">
                  চীন ও ১৬৮৮ ডিরেক্ট সোর্সিং বাংলাদেশ
                </span>
              </div>
            </div>

            {/* Desktop Center: ChinaOnlineBD Signature Search Bar with Camera Visual Search & Tabs */}
            <div className="hidden md:flex flex-1 max-w-2xl mx-2 flex-col relative">
              
              {/* Sourcing Platform Selector Tabs */}
              <div className="flex items-center gap-1 mb-1 pl-1">
                <button
                  type="button"
                  onClick={() => setSearchPlatform('all')}
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-t-md transition-colors ${
                    searchPlatform === 'all' 
                      ? 'bg-[#FF5000] text-white' 
                      : 'text-slate-600 hover:text-slate-900 bg-slate-100'
                  }`}
                >
                  সব ক্যাটালগ
                </button>
                <button
                  type="button"
                  onClick={() => setSearchPlatform('1688')}
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-t-md transition-colors ${
                    searchPlatform === '1688' 
                      ? 'bg-[#FF5000] text-white' 
                      : 'text-slate-600 hover:text-slate-900 bg-slate-100'
                  }`}
                >
                  ১৬৮৮ ফ্যাক্টরি লট
                </button>
                <button
                  type="button"
                  onClick={() => setSearchPlatform('taobao')}
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-t-md transition-colors ${
                    searchPlatform === 'taobao' 
                      ? 'bg-[#FF5000] text-white' 
                      : 'text-slate-600 hover:text-slate-900 bg-slate-100'
                  }`}
                >
                  ট্রেন্ডিং পোশাক
                </button>
                <button
                  type="button"
                  onClick={() => setSearchPlatform('code')}
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-t-md transition-colors ${
                    searchPlatform === 'code' 
                      ? 'bg-[#FF5000] text-white' 
                      : 'text-slate-600 hover:text-slate-900 bg-slate-100'
                  }`}
                >
                  কোড দিয়ে খুঁজুন
                </button>
              </div>

              {/* Main Search Input Form */}
              <form onSubmit={handleSearchSubmit} className="w-full relative flex items-center">
                <div className="relative flex-1">
                  <input
                    id="desktop-search-input"
                    ref={searchInputRef}
                    type="text"
                    value={localSearch}
                    onChange={e => setLocalSearch(e.target.value)}
                    onFocus={() => setIsSearchFocused(true)}
                    placeholder={
                      searchPlatform === 'code'
                        ? "পোশাকের কোড লিখুন (যেমন: TP-2041, WD-1025, PJ-3012)..."
                        : searchPlatform === '1688'
                        ? "১৬৮৮ ফ্যাক্টরি পোশাক, কাপড় বা লট সার্চ করুন..."
                        : "পোশাকের নাম, কোড, ফেব্রিক বা ক্যাটাগরি লিখে খুঁজুন..."
                    }
                    className="w-full pl-10 pr-28 py-2.5 text-sm bg-slate-50 border-2 border-[#FF5000] rounded-l-xl focus:bg-white outline-none transition-all"
                  />
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  
                  {/* Camera Icon Button for Visual Image Search (ChinaOnlineBD Signature) */}
                  <button
                    type="button"
                    onClick={() => setIsImageSearchOpen(true)}
                    title="ছবি দিয়ে ১৬৮৮ পোশাক খুঁজুন"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-[#FF5000] hover:bg-orange-50 rounded-lg transition-colors flex items-center gap-1 group"
                  >
                    <Camera className="w-4 h-4 text-[#FF5000]" />
                    <span className="text-[10px] font-bold text-[#FF5000] hidden xl:inline">
                      ছবি দিয়ে খুঁজুন
                    </span>
                  </button>
                </div>

                <button
                  id="btn-desktop-search-submit"
                  type="submit"
                  className="px-6 py-2.5 bg-gradient-to-r from-[#FF5000] to-[#FF6A00] hover:from-[#E62E04] hover:to-[#FF5000] text-white text-sm font-bold rounded-r-xl transition-all shadow-xs flex items-center gap-1.5 shrink-0"
                >
                  <Search className="w-4 h-4" />
                  <span>সার্চ করুন</span>
                </button>
              </form>

              {/* Instant Search Suggestions Box */}
              {isSearchFocused && (searchSuggestions.products.length > 0 || searchSuggestions.categories.length > 0) && (
                <div className="absolute top-[76px] left-0 right-0 bg-white border border-slate-200 rounded-xl shadow-2xl p-3 z-50 animate-in fade-in-50">
                  {searchSuggestions.categories.length > 0 && (
                    <div className="mb-2.5">
                      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider px-2">
                        ক্যাটাগরি
                      </span>
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        {searchSuggestions.categories.map(cat => (
                          <button
                            key={cat.id}
                            onClick={() => handleSelectSuggestedCategory(cat.slug)}
                            className="text-xs px-2.5 py-1 bg-orange-50 text-[#FF5000] font-semibold rounded-md hover:bg-orange-100 transition-colors"
                          >
                            {cat.name}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {searchSuggestions.products.length > 0 && (
                    <div>
                      <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider px-2">
                        পরামর্শকৃত পাইকারি লট
                      </span>
                      <div className="mt-1 space-y-1">
                        {searchSuggestions.products.map(prod => (
                          <div
                            key={prod.id}
                            onClick={() => handleSelectSuggestedProduct(prod.productCode)}
                            className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-orange-50/60 cursor-pointer transition-colors"
                          >
                            <img
                              src={prod.images[0]}
                              alt={prod.name}
                              className="w-10 h-10 object-cover rounded-md border border-slate-200"
                            />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="text-[10px] font-bold bg-orange-100 text-[#FF5000] px-1.5 py-0.5 rounded">
                                  {prod.productCode}
                                </span>
                                <span className="text-xs font-bold text-slate-800 truncate">
                                  {prod.name}
                                </span>
                              </div>
                              <span className="text-[11px] text-slate-500 font-medium">
                                {prod.category} • সর্বনিম্ন অর্ডার: {prod.minimumOrderQuantity}
                              </span>
                            </div>
                            <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Trending Quick Search Chips */}
              <div className="hidden lg:flex items-center gap-2 mt-1.5 pl-1 overflow-x-auto no-scrollbar">
                <span className="text-[11px] text-slate-400 font-bold shrink-0">জনপ্রিয়:</span>
                {trendingTags.map((tag, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setLocalSearch(tag.filter);
                      setSearchQuery(tag.filter);
                      navigateTo({ type: 'all-products', searchQuery: tag.filter });
                    }}
                    className="text-[11px] text-slate-600 hover:text-[#FF5000] hover:underline shrink-0 font-medium"
                  >
                    {tag.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Desktop Right Quick Actions */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              
              {/* WhatsApp Live Support Desk */}
              <button
                id="btn-header-whatsapp"
                onClick={handleWhatsAppGeneral}
                className="flex items-center gap-2.5 px-3.5 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 active:scale-95 rounded-xl shadow-xs transition-all"
              >
                <div className="relative">
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span className="w-2 h-2 rounded-full bg-emerald-300 absolute -top-0.5 -right-0.5 animate-pulse" />
                </div>
                <div className="text-left">
                  <div className="leading-tight">হোয়াটসঅ্যাপ ডেস্ক</div>
                  <div className="text-[9px] text-emerald-100 font-normal">দ্রুত রেট ও স্টক জানুন</div>
                </div>
              </button>

              {/* Direct Call Desk */}
              <a
                id="btn-header-phone"
                href={`tel:${settings.phoneRaw || settings.phone}`}
                className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors"
                title="শো-রুম ও পাইকারি হটলাইন"
              >
                <Phone className="w-3.5 h-3.5 text-slate-600" />
                <div className="text-left">
                  <div className="text-[10px] text-slate-400 font-medium leading-none">শো-রুম হটলাইন</div>
                  <div className="font-bold text-slate-800 text-xs mt-0.5">{settings.phone}</div>
                </div>
              </a>

              {/* Admin Dashboard shortcut if logged in */}
              {isAdmin ? (
                <div className="flex items-center gap-1 pl-2 border-l border-slate-200">
                  <button
                    id="btn-admin-dash-shortcut"
                    onClick={() => navigateTo({ type: 'admin-dashboard' })}
                    className="px-2.5 py-1.5 text-xs font-bold bg-amber-100 text-amber-900 rounded-lg hover:bg-amber-200 transition-colors"
                  >
                    অ্যাডমিন
                  </button>
                  <button
                    onClick={logout}
                    title="লগআউট"
                    className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button
                  id="btn-admin-login-shortcut"
                  onClick={() => navigateTo({ type: 'admin-login' })}
                  title="অ্যাডমিন লগইন"
                  className="p-2 text-slate-400 hover:text-slate-700 rounded-lg transition-colors"
                >
                  <Lock className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Mobile Right Action Icons */}
            <div className="flex items-center gap-1.5 lg:hidden">
              <button
                type="button"
                onClick={() => setIsImageSearchOpen(true)}
                title="ছবি দিয়ে পোশাক সার্চ করুন"
                className="p-2 bg-orange-50 text-[#FF5000] rounded-xl active:scale-90 transition-transform border border-orange-200"
              >
                <Camera className="w-4 h-4" />
              </button>

              <button
                id="btn-mobile-header-whatsapp"
                onClick={handleWhatsAppGeneral}
                title="WhatsApp Inquiry: 01863333277"
                aria-label="WhatsApp Inquiry 01863333277"
                className="p-2 bg-emerald-600 text-white rounded-xl active:scale-90 transition-transform shadow-xs"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
              </button>

              <button
                id="btn-mobile-menu-toggle"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-slate-700 hover:bg-slate-100 rounded-xl"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Search Bar with Camera Icon & Search Button */}
          <div className="mt-2.5 md:hidden">
            <form onSubmit={handleSearchSubmit} className="relative w-full flex items-center">
              <div className="relative flex-1">
                <input
                  id="mobile-search-input"
                  type="text"
                  value={localSearch}
                  onChange={e => setLocalSearch(e.target.value)}
                  placeholder="কোড (যেমন: TP-2041, WD-1025) বা নাম দিয়ে খুঁজুন..."
                  className="w-full pl-8 pr-10 py-2 text-xs bg-slate-100 border border-orange-300 rounded-l-xl focus:bg-white focus:border-[#FF5000] outline-none transition-all font-medium"
                />
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                
                <button
                  type="button"
                  onClick={() => setIsImageSearchOpen(true)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-[#FF5000] p-1"
                >
                  <Camera className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="submit"
                className="px-3.5 py-2 bg-[#FF5000] text-white text-xs font-bold rounded-r-xl"
              >
                সার্চ
              </button>
            </form>
          </div>
        </div>

        {/* Desktop Secondary Navigation Bar (Mega Menu & Quick Links) */}
        <div className="hidden lg:block bg-slate-50 border-t border-slate-200/80">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between">
            
            {/* All Categories Dropdown Trigger */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setIsCategoryDropdownOpen(!isCategoryDropdownOpen)}
                className="flex items-center gap-2 bg-[#FF5000] hover:bg-[#E62E04] text-white text-xs font-bold px-5 py-2.5 transition-colors uppercase tracking-wider shadow-xs"
              >
                <Menu className="w-4 h-4" />
                <span>সব ক্যাটাগরি</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isCategoryDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isCategoryDropdownOpen && (
                <div className="absolute top-full left-0 w-64 bg-white border border-slate-200 rounded-b-xl shadow-2xl p-2 z-50 animate-in fade-in-50">
                  <button
                    onClick={() => {
                      setIsCategoryDropdownOpen(false);
                      navigateTo({ type: 'all-products' });
                    }}
                    className="w-full text-left px-3 py-2 text-xs font-bold text-[#FF5000] hover:bg-orange-50 rounded-lg flex items-center justify-between"
                  >
                    <span>সব পাইকারি কালেকশন দেখুন</span>
                    <Sparkles className="w-3.5 h-3.5 text-[#FF5000]" />
                  </button>
                  <div className="h-px bg-slate-100 my-1" />
                  {categories.filter(c => c.active).map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setIsCategoryDropdownOpen(false);
                        navigateTo({ type: 'category', slug: cat.slug });
                      }}
                      className="w-full text-left px-3 py-2 text-xs text-slate-700 hover:text-[#FF5000] hover:bg-orange-50/50 rounded-lg transition-colors flex items-center justify-between"
                    >
                      <span className="font-semibold">{cat.name}</span>
                      <span className="text-[10px] text-slate-400 font-medium">১৬৮৮ লট</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Marketplace Quick Navigation Links */}
            <div className="flex items-center gap-6 text-xs font-bold text-slate-700">
              <button
                onClick={() => navigateTo({ type: 'home' })}
                className={`hover:text-[#FF5000] py-2.5 transition-colors ${pageView.type === 'home' ? 'text-[#FF5000]' : ''}`}
              >
                মূল পাতা (Home)
              </button>
              <button
                onClick={() => navigateTo({ type: 'all-products' })}
                className="hover:text-[#FF5000] py-2.5 transition-colors flex items-center gap-1"
              >
                <Flame className="w-3.5 h-3.5 text-[#FF5000]" />
                <span>ফ্ল্যাশ ডিল</span>
              </button>
              <button
                onClick={() => navigateTo({ type: 'category', slug: 'three-piece' })}
                className="hover:text-[#FF5000] py-2.5 transition-colors"
              >
                থ্রি-পিস সেট
              </button>
              <button
                onClick={() => navigateTo({ type: 'category', slug: 'panjabi' })}
                className="hover:text-[#FF5000] py-2.5 transition-colors"
              >
                পাঞ্জাবি কালেকশন
              </button>
              <button
                onClick={() => navigateTo({ type: 'category', slug: 'abaya' })}
                className="hover:text-[#FF5000] py-2.5 transition-colors"
              >
                দুবাই আবায়া
              </button>
              <button
                onClick={() => navigateTo({ type: 'category', slug: 'womens-dress' })}
                className="hover:text-[#FF5000] py-2.5 transition-colors"
              >
                লেডিস ড্রেস
              </button>
              <button
                onClick={() => navigateTo({ type: 'about' })}
                className="hover:text-[#FF5000] py-2.5 transition-colors"
              >
                আমদানি ও অর্ডার নিয়ম
              </button>
              <button
                onClick={() => navigateTo({ type: 'contact' })}
                className="hover:text-[#FF5000] py-2.5 transition-colors"
              >
                শো-রুম ও যোগাযোগ
              </button>
            </div>

            {/* Quick Trust Indicator on Header Bar */}
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>১০০% কোয়ালিটি চেকড লট</span>
            </div>

          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden fixed inset-x-0 top-[110px] bottom-0 bg-black/60 z-50 animate-in fade-in-20">
            <div className="bg-white w-full max-w-xs h-full max-h-[calc(100vh-110px)] overflow-y-auto p-4 flex flex-col justify-between shadow-2xl">
              <div className="space-y-4">
                
                {/* Visual Image Search Promo in Menu */}
                <button
                  type="button"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setIsImageSearchOpen(true);
                  }}
                  className="w-full p-2.5 bg-gradient-to-r from-[#FF5000] to-[#FF6A00] text-white rounded-xl flex items-center justify-between shadow-xs"
                >
                  <div className="flex items-center gap-2 text-left">
                    <Camera className="w-4 h-4" />
                    <div>
                      <div className="text-xs font-bold">ছবি দিয়ে পোশাক খুঁজুন</div>
                      <div className="text-[10px] text-orange-100">পোশাকের ছবি তুলে ১৬৮৮ তে খুঁজুন</div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4" />
                </button>

                {/* Primary Navigation */}
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    মেনু নেভিগেশন
                  </span>
                  <div className="mt-2 space-y-1">
                    <button
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        navigateTo({ type: 'home' });
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm font-bold transition-colors ${
                        pageView.type === 'home' ? 'bg-orange-50 text-[#FF5000]' : 'text-slate-800 hover:bg-slate-50'
                      }`}
                    >
                      মূল পাতা (Home)
                    </button>
                    <button
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        navigateTo({ type: 'all-products' });
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm font-bold transition-colors ${
                        pageView.type === 'all-products' ? 'bg-orange-50 text-[#FF5000]' : 'text-slate-800 hover:bg-slate-50'
                      }`}
                    >
                      সকল পাইকারি ক্যাটালগ
                    </button>
                    <button
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        navigateTo({ type: 'about' });
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-slate-800 hover:bg-slate-50"
                    >
                      আমদানি ও ডেলিভারি নিয়ম
                    </button>
                    <button
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        navigateTo({ type: 'contact' });
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-slate-800 hover:bg-slate-50"
                    >
                      শো-রুম ও যোগাযোগ
                    </button>
                  </div>
                </div>

                {/* Category Grid in Mobile Drawer */}
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    পোশাকের ক্যাটাগরি
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-1.5">
                    {categories.filter(c => c.active).map(cat => (
                      <button
                        key={cat.id}
                        onClick={() => {
                          setIsMobileMenuOpen(false);
                          navigateTo({ type: 'category', slug: cat.slug });
                        }}
                        className="text-left px-2.5 py-2 text-xs bg-slate-50 hover:bg-orange-50 hover:text-[#FF5000] font-semibold rounded-lg truncate transition-colors"
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Wholesaler Info & Admin Login */}
              <div className="pt-4 border-t border-slate-100 space-y-2">
                <div className="text-xs text-slate-500">
                  <p className="font-bold text-slate-900">{settings.businessName}</p>
                  <p className="text-[11px]">{settings.address}</p>
                  <p className="mt-1 text-[#FF5000] font-bold">হোয়াটসঅ্যাপ: {settings.phone}</p>
                </div>

                {isAdmin ? (
                  <div className="flex items-center justify-between pt-2">
                    <button
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        navigateTo({ type: 'admin-dashboard' });
                      }}
                      className="px-3 py-1.5 text-xs font-bold bg-amber-100 text-amber-900 rounded-lg"
                    >
                      অ্যাডমিন প্যানেল
                    </button>
                    <button
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        logout();
                      }}
                      className="text-xs text-rose-600 font-medium"
                    >
                      লগআউট
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      navigateTo({ type: 'admin-login' });
                    }}
                    className="w-full text-center py-2 text-xs text-slate-400 hover:text-slate-700 font-medium flex items-center justify-center gap-1.5"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span>অ্যাডমিন লগইন</span>
                  </button>
                )}
              </div>

            </div>
          </div>
        )}
      </header>

      {/* Visual Image Search Modal */}
      <ImageSearchModal
        isOpen={isImageSearchOpen}
        onClose={() => setIsImageSearchOpen(false)}
      />
    </>
  );
};
