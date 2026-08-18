import React, { useState } from 'react';
import {
  LayoutDashboard,
  Package,
  Layers,
  Image as ImageIcon,
  LayoutList,
  Settings,
  Users,
  Activity,
  LogOut,
  Plus,
  RefreshCw,
  ExternalLink,
  ShieldCheck,
  ShieldAlert,
  Search,
  Check,
  Edit2,
  Trash2,
  Eye,
  EyeOff,
  Sparkles,
  Flame,
  Filter,
  CheckCircle2
} from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';
import { Product, AdminRole, AdminUser, AdminDashboardTab } from '../../types';
import { ProductFormModal } from '../admin/ProductFormModal';
import { CMSDashboardOverview } from '../admin/CMSDashboardOverview';
import { SiteSettingsPanel } from '../admin/SiteSettingsPanel';
import { BannerManager } from '../admin/BannerManager';
import { HomepageSectionBuilder } from '../admin/HomepageSectionBuilder';
import { CategoryManager } from '../admin/CategoryManager';
import { ActivityLogPanel } from '../admin/ActivityLogPanel';

export const AdminDashboardPage: React.FC = () => {
  const {
    products,
    categories,
    settings,
    isAdmin,
    isFullAdmin,
    isModerator,
    currentUserRole,
    adminUsers,
    isLoading,
    supabaseConnected,
    refreshFromSupabase,
    logout,
    navigateTo,
    deleteProduct,
    togglePublish,
    addAdminUser,
    updateAdminUser,
    deleteAdminUser,
  } = useCatalog();

  const [activeTab, setActiveTab] = useState<AdminDashboardTab | 'overview'>('overview');
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [productToEdit, setProductToEdit] = useState<Product | null>(null);

  // Products filtering
  const [searchFilter, setSearchFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [noorFilter, setNoorFilter] = useState<'all' | 'noor' | 'regular'>('all');

  // Accounts state
  const [newUsername, setNewUsername] = useState('');
  const [newName, setNewName] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [newRole, setNewRole] = useState<AdminRole>('moderator');
  const [accountSuccess, setAccountSuccess] = useState('');

  if (!isAdmin) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-orange-50 border border-orange-100 flex items-center justify-center text-[#FF5000]">
          <ShieldAlert className="w-6 h-6" />
        </div>
        <h2 className="text-xl font-bold text-slate-900 font-heading">অ্যাডমিন অ্যাক্সেস প্রয়োজন</h2>
        <p className="text-xs text-slate-500 max-w-sm">
          ক্যাটালগ পরিচালনা করতে অনুগ্রহ করে আপনার অ্যাডমিন পাসওয়ার্ড দিয়ে লগইন করুন।
        </p>
        <button
          onClick={() => navigateTo({ type: 'admin-login' })}
          className="px-5 py-2.5 bg-[#FF5000] text-white font-bold text-xs rounded-xl hover:bg-[#E62E04] transition-colors"
        >
          লগইন পেজে যান
        </button>
      </div>
    );
  }

  const handleOpenAddProduct = () => {
    setProductToEdit(null);
    setProductModalOpen(true);
  };

  const handleOpenEditProduct = (prod: Product) => {
    setProductToEdit(prod);
    setProductModalOpen(true);
  };

  const handleDeleteProduct = async (id: string, code: string) => {
    if (!window.confirm(`আপনি কি "${code}" পোশাকটি স্থায়ীভাবে মুছে ফেলতে চান?`)) return;
    await deleteProduct(id);
  };

  const handleCreateAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isFullAdmin) return;
    if (!newUsername.trim() || !newPassword.trim() || !newName.trim()) return;

    addAdminUser({
      username: newUsername.trim().toLowerCase(),
      name: newName.trim(),
      password: newPassword.trim(),
      role: newRole,
    });

    setNewUsername('');
    setNewName('');
    setNewPassword('');
    setAccountSuccess('নতুন অ্যাকাউন্ট সফলভাবে তৈরি হয়েছে!');
    setTimeout(() => setAccountSuccess(''), 3000);
  };

  // Filter products for the products tab
  const filteredProducts = products.filter(p => {
    if (searchFilter.trim()) {
      const q = searchFilter.toLowerCase().trim();
      const codeMatch = p.productCode.toLowerCase().includes(q);
      const nameMatch = p.name.toLowerCase().includes(q);
      const catMatch = (p.category || '').toLowerCase().includes(q);
      if (!codeMatch && !nameMatch && !catMatch) return false;
    }

    if (categoryFilter !== 'all') {
      const match = p.categoryId === categoryFilter || p.categorySlug === categoryFilter || p.category === categoryFilter;
      if (!match) return false;
    }

    if (statusFilter === 'published' && !p.published) return false;
    if (statusFilter === 'draft' && p.published) return false;

    if (noorFilter === 'noor' && !p.isNoorOriginal) return false;
    if (noorFilter === 'regular' && p.isNoorOriginal) return false;

    return true;
  });

  return (
    <div className="min-h-screen bg-slate-50/70 pb-16">
      {/* 1. Admin Top Navbar */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-orange-500 text-white flex items-center justify-center font-bold font-heading text-base shadow-xs">
              নূ
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-heading text-sm sm:text-base font-bold text-slate-900 leading-tight">
                  {settings.businessName || 'নূর ক্লোথিং'} অ্যাডমিন CMS
                </h1>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                    isFullAdmin
                      ? 'bg-purple-100 text-purple-800 border border-purple-200'
                      : 'bg-blue-100 text-blue-800 border border-blue-200'
                  }`}
                >
                  <ShieldCheck className="w-3 h-3" />
                  <span>{isFullAdmin ? 'Full Admin' : 'Moderator'}</span>
                </span>
              </div>
              <p className="text-[11px] text-slate-500 flex items-center gap-1.5 mt-0.5">
                <span className={`w-2 h-2 rounded-full ${supabaseConnected ? 'bg-emerald-500' : 'bg-amber-500 animate-pulse'}`} />
                <span>{supabaseConnected ? 'Supabase PostgreSQL সংযুক্ত' : 'লোকাল মোড'}</span>
              </p>
            </div>
          </div>

          {/* Top Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => refreshFromSupabase()}
              disabled={isLoading}
              title="ডাটা রিফ্রেশ করুন"
              className="p-2 text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            </button>

            <button
              onClick={() => navigateTo({ type: 'home' })}
              className="px-3 py-1.5 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors flex items-center gap-1.5 hidden sm:flex"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>লাইভ সাইট</span>
            </button>

            <button
              onClick={logout}
              className="px-3 py-1.5 text-xs font-bold text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-xl transition-colors flex items-center gap-1.5"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>লগআউট</span>
            </button>
          </div>
        </div>

        {/* 2. Admin Navigation Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-100 flex items-center gap-1 overflow-x-auto scrollbar-none py-1.5">
          {/* Overview */}
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition-all ${
              activeTab === 'overview'
                ? 'bg-[#FF5000] text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>ড্যাশবোর্ড ওভারভিউ</span>
          </button>

          {/* Products */}
          <button
            onClick={() => setActiveTab('products')}
            className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition-all ${
              activeTab === 'products'
                ? 'bg-[#FF5000] text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Package className="w-3.5 h-3.5" />
            <span>পোশাক ক্যাটালগ ({products.length})</span>
          </button>

          {/* Full Admin Only Tabs */}
          {isFullAdmin ? (
            <>
              {/* Categories */}
              <button
                onClick={() => setActiveTab('categories')}
                className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition-all ${
                  activeTab === 'categories'
                    ? 'bg-[#FF5000] text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>ক্যাটাগরি সমূহ</span>
              </button>

              {/* Banners */}
              <button
                onClick={() => setActiveTab('banners')}
                className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition-all ${
                  activeTab === 'banners'
                    ? 'bg-[#FF5000] text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5" />
                <span>ব্যানার স্লাইডার</span>
              </button>

              {/* Homepage Sections */}
              <button
                onClick={() => setActiveTab('homepage')}
                className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition-all ${
                  activeTab === 'homepage'
                    ? 'bg-[#FF5000] text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <LayoutList className="w-3.5 h-3.5" />
                <span>হোমপেজ সেকশন</span>
              </button>

              {/* Site Settings & Branding */}
              <button
                onClick={() => setActiveTab('settings')}
                className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition-all ${
                  activeTab === 'settings'
                    ? 'bg-[#FF5000] text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Settings className="w-3.5 h-3.5" />
                <span>সাইট সেটিংস ও ব্র্যান্ডিং</span>
              </button>

              {/* User Accounts */}
              <button
                onClick={() => setActiveTab('accounts')}
                className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition-all ${
                  activeTab === 'accounts'
                    ? 'bg-[#FF5000] text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>এডমিন অ্যাকাউন্টস</span>
              </button>

              {/* Activity Logs */}
              <button
                onClick={() => setActiveTab('logs')}
                className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition-all ${
                  activeTab === 'logs'
                    ? 'bg-[#FF5000] text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Activity className="w-3.5 h-3.5" />
                <span>অ্যাক্টিভিটি লগ</span>
              </button>
            </>
          ) : (
            <span className="text-[10px] text-slate-400 italic px-2 py-1">
              (মডারেটর অ্যাকাউন্ট শুধুমাত্র প্রোডাক্ট ও ক্যাটালগ ভিউ দেখতে পারবে)
            </span>
          )}
        </div>
      </div>

      {/* 3. Main Tab Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <CMSDashboardOverview
            onOpenAddProduct={handleOpenAddProduct}
            onOpenEditProduct={handleOpenEditProduct}
            onNavigateTab={tab => setActiveTab(tab)}
          />
        )}

        {/* PRODUCTS TAB */}
        {activeTab === 'products' && (
          <div className="space-y-4">
            {/* Products Action Bar */}
            <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 flex-1">
                {/* Search */}
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchFilter}
                    onChange={e => setSearchFilter(e.target.value)}
                    placeholder="কোড বা পোশাকের নাম দিয়ে খুঁজুন..."
                    className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF5000]"
                  />
                </div>

                {/* Category Filter */}
                <select
                  value={categoryFilter}
                  onChange={e => setCategoryFilter(e.target.value)}
                  className="px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF5000] bg-white"
                >
                  <option value="all">সকল ক্যাটাগরি</option>
                  {categories.map(c => (
                    <option key={c.id} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>

                {/* Status Filter */}
                <select
                  value={statusFilter}
                  onChange={e => setStatusFilter(e.target.value as any)}
                  className="px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF5000] bg-white"
                >
                  <option value="all">সকল স্ট্যাটাস</option>
                  <option value="published">লাইভ (পাবলিশড)</option>
                  <option value="draft">ড্রাফট (হাইড)</option>
                </select>

                {/* Noor Original Filter */}
                <select
                  value={noorFilter}
                  onChange={e => setNoorFilter(e.target.value as any)}
                  className="px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF5000] bg-white"
                >
                  <option value="all">সকল পোশাক</option>
                  <option value="noor">নূর অরিজিনালস</option>
                  <option value="regular">সাধারণ কালেকশন</option>
                </select>
              </div>

              {/* Add Product Button */}
              <button
                id="btn-add-product-main"
                onClick={handleOpenAddProduct}
                className="px-4 py-2 bg-[#FF5000] hover:bg-[#E62E04] active:scale-95 text-white font-bold text-xs rounded-xl shadow-xs flex items-center justify-center gap-1.5 transition-all shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>নতুন পোশাক যোগ করুন</span>
              </button>
            </div>

            {/* Products Table */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
              <div className="p-3 bg-slate-50 border-b border-slate-100 flex items-center justify-between text-xs text-slate-500 font-semibold">
                <span>মোট প্রদর্শিত: {filteredProducts.length} টি পোশাক</span>
                <span>Supabase Real-Time Persistence</span>
              </div>

              {filteredProducts.length === 0 ? (
                <div className="p-12 text-center text-slate-400 text-xs">
                  কোনো প্রোডাক্ট পাওয়া যায়নি
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {filteredProducts.map(p => (
                    <div
                      key={p.id}
                      className="p-4 hover:bg-slate-50/70 transition-colors flex flex-col md:flex-row md:items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <img
                          src={p.primaryImage || p.images[0] || 'https://via.placeholder.com/80'}
                          alt={p.name}
                          className="w-14 h-14 rounded-xl object-cover border border-slate-200 shrink-0 bg-slate-100"
                        />

                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-mono text-sm font-black text-slate-900">
                              {p.productCode}
                            </span>
                            {p.isNoorOriginal && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-100 text-orange-800 border border-orange-200 flex items-center gap-1">
                                <Sparkles className="w-2.5 h-2.5" />
                                <span>নূর অরিজিনাল</span>
                              </span>
                            )}
                            {p.newCollection && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 border border-rose-200 flex items-center gap-1">
                                <Flame className="w-2.5 h-2.5" />
                                <span>নতুন লট</span>
                              </span>
                            )}
                            {p.published ? (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                                লাইভ
                              </span>
                            ) : (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200">
                                ড্রাফট
                              </span>
                            )}
                          </div>

                          <h4 className="text-xs font-bold text-slate-800 mt-0.5 truncate">
                            {p.name}
                          </h4>

                          <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-1 flex-wrap">
                            <span>ক্যাটাগরি: <strong className="text-slate-700">{p.category}</strong></span>
                            <span>•</span>
                            <span>সাইজ: {p.sizes.join(', ') || 'স্ট্যান্ডার্ড'}</span>
                            <span>•</span>
                            <span>কালার: {p.colors.length} টি</span>
                            <span>•</span>
                            <span>ছবি: {p.images.length} টি</span>
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-2 shrink-0 self-end md:self-auto">
                        <button
                          onClick={() => togglePublish(p.id)}
                          title={p.published ? 'ড্রাফটে নিন' : 'পাবলিশ করুন'}
                          className={`p-2 rounded-xl border transition-colors ${
                            p.published
                              ? 'border-emerald-200 text-emerald-600 hover:bg-emerald-50'
                              : 'border-slate-200 text-slate-400 hover:bg-slate-50'
                          }`}
                        >
                          {p.published ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                        </button>

                        <button
                          onClick={() => handleOpenEditProduct(p)}
                          className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
                          title="সম্পাদনা"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => navigateTo({ type: 'product-details', code: p.productCode })}
                          className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
                          title="পাবলিক পেজ"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </button>

                        <button
                          onClick={() => handleDeleteProduct(p.id, p.productCode)}
                          className="p-2 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 transition-colors"
                          title="মুছে ফেলুন"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* CATEGORIES TAB */}
        {activeTab === 'categories' && isFullAdmin && <CategoryManager />}

        {/* BANNERS TAB */}
        {activeTab === 'banners' && isFullAdmin && <BannerManager />}

        {/* HOMEPAGE SECTIONS TAB */}
        {activeTab === 'homepage' && isFullAdmin && <HomepageSectionBuilder />}

        {/* SITE SETTINGS TAB */}
        {activeTab === 'settings' && isFullAdmin && <SiteSettingsPanel />}

        {/* ACTIVITY LOGS TAB */}
        {activeTab === 'logs' && isFullAdmin && <ActivityLogPanel />}

        {/* ACCOUNTS TAB */}
        {activeTab === 'accounts' && isFullAdmin && (
          <div className="space-y-6">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
              <h3 className="font-heading text-base font-bold text-slate-900 flex items-center gap-2 mb-4">
                <Users className="w-4 h-4 text-[#FF5000]" />
                <span>নতুন অ্যাডমিন / মডারেটর অ্যাকাউন্ট তৈরি করুন</span>
              </h3>

              {accountSuccess && (
                <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold rounded-xl flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>{accountSuccess}</span>
                </div>
              )}

              <form onSubmit={handleCreateAccount} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">পূর্ণ নাম</label>
                  <input
                    type="text"
                    value={newName}
                    onChange={e => setNewName(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF5000]"
                    placeholder="যেমন: মোঃ করিম"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">ইউজারনেম</label>
                  <input
                    type="text"
                    value={newUsername}
                    onChange={e => setNewUsername(e.target.value)}
                    className="w-full px-3 py-2 text-xs font-mono rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF5000]"
                    placeholder="karim_admin"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">পাসওয়ার্ড</label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={e => setNewPassword(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF5000]"
                    placeholder="পাসওয়ার্ড দিন"
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-700 block mb-1">রোল (ভূমিকা)</label>
                  <select
                    value={newRole}
                    onChange={e => setNewRole(e.target.value as AdminRole)}
                    className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:outline-none focus:border-[#FF5000] bg-white"
                  >
                    <option value="moderator">মডারেটর (Moderator - শুধুমাত্র প্রোডাক্ট)</option>
                    <option value="admin">ফুল অ্যাডমিন (Full Admin - সকল অ্যাক্সেস)</option>
                  </select>
                </div>

                <div className="sm:col-span-2 md:col-span-4 flex justify-end pt-2">
                  <button
                    type="submit"
                    className="px-5 py-2 bg-[#FF5000] hover:bg-[#E62E04] text-white text-xs font-bold rounded-xl shadow-xs transition-colors"
                  >
                    অ্যাকাউন্ট যুক্ত করুন
                  </button>
                </div>
              </form>
            </div>

            {/* Accounts Table */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
              <div className="p-4 border-b border-slate-100">
                <h4 className="font-heading text-sm font-bold text-slate-900">
                  নিবন্ধিত অ্যাডমিন ও মডারেটর তালিকা ({adminUsers.length})
                </h4>
              </div>
              <div className="divide-y divide-slate-100">
                {adminUsers.map(u => (
                  <div key={u.id} className="p-4 flex items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs text-slate-900">{u.name}</span>
                        <span className="font-mono text-xs text-slate-500">(@{u.username})</span>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                            u.role === 'admin'
                              ? 'bg-purple-50 text-purple-700 border border-purple-200'
                              : 'bg-blue-50 text-blue-700 border border-blue-200'
                          }`}
                        >
                          {u.role === 'admin' ? 'Admin' : 'Moderator'}
                        </span>
                      </div>
                    </div>
                    {adminUsers.length > 1 && (
                      <button
                        onClick={() => deleteAdminUser(u.id)}
                        className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                        title="অ্যাকাউন্ট সরান"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Product Form Modal (For Add / Edit) */}
      {productModalOpen && (
        <ProductFormModal
          isOpen={productModalOpen}
          onClose={() => {
            setProductModalOpen(false);
            setProductToEdit(null);
          }}
          productToEdit={productToEdit}
        />
      )}
    </div>
  );
};
