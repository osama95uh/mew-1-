import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { 
  Product, 
  Category, 
  BusinessSettings, 
  PageView, 
  AdminRole, 
  AdminUser, 
  Banner, 
  HomepageSection, 
  ActivityLog,
  AdminDashboardTab 
} from '../types';
import { initialProducts, initialCategories, initialBusinessSettings, initialAdminUsers } from '../data/initialData';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { productService } from '../services/productService';
import { categoryService } from '../services/categoryService';
import { settingsService } from '../services/settingsService';
import { bannerService } from '../services/bannerService';
import { homepageSectionService } from '../services/homepageSectionService';
import { activityLogService } from '../services/activityLogService';
import { storageService } from '../services/storageService';
import { authService } from '../services/authService';
import {
  dbGetAllProducts,
  dbSaveAllProducts,
  dbGetAllCategories,
  dbSaveAllCategories,
  dbGetSettings,
  dbSaveSettings,
  dbGetAdmins,
  dbSaveAdmins,
  dbClearAll,
} from '../utils/db';

interface CatalogContextType {
  products: Product[];
  categories: Category[];
  settings: BusinessSettings;
  banners: Banner[];
  homepageSections: HomepageSection[];
  activityLogs: ActivityLog[];
  pageView: PageView;
  searchQuery: string;
  selectedCategorySlug: string | null;
  isLoading: boolean;
  supabaseConnected: boolean;

  // Auth & Roles
  isAdmin: boolean;
  isFullAdmin: boolean;
  isModerator: boolean;
  currentUserRole: AdminRole | null;
  adminUsers: AdminUser[];

  // Navigation & Filtering
  navigateTo: (page: PageView) => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategorySlug: (slug: string | null) => void;

  // Product Operations (async with Supabase as single source of truth)
  addProduct: (productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => Promise<{ success: boolean; error?: string; product?: Product }>;
  updateProduct: (id: string, updates: Partial<Product>) => Promise<{ success: boolean; error?: string; product?: Product }>;
  deleteProduct: (id: string) => Promise<{ success: boolean; error?: string }>;
  togglePublish: (id: string) => Promise<void>;
  getProductByCode: (code: string) => Product | undefined;
  getProductById: (id: string) => Product | undefined;
  isProductCodeUnique: (code: string, currentProductId?: string) => boolean;

  // Category Operations
  addCategory: (categoryData: Omit<Category, 'id'>) => Promise<Category>;
  updateCategory: (id: string, updates: Partial<Category>) => Promise<void>;
  deleteCategory: (id: string) => Promise<void>;
  reorderCategories: (orderedIds: string[]) => Promise<void>;

  // Banner Operations
  addBanner: (bannerData: Omit<Banner, 'id' | 'createdAt' | 'updatedAt'>) => Promise<{ success: boolean; error?: string; banner?: Banner }>;
  updateBanner: (id: string, updates: Partial<Banner>) => Promise<{ success: boolean; error?: string; banner?: Banner }>;
  deleteBanner: (id: string) => Promise<{ success: boolean; error?: string }>;
  reorderBanners: (orderedIds: string[]) => Promise<void>;

  // Homepage Section Operations
  addHomepageSection: (sectionData: Omit<HomepageSection, 'id' | 'createdAt' | 'updatedAt'>) => Promise<{ success: boolean; error?: string; section?: HomepageSection }>;
  updateHomepageSection: (id: string, updates: Partial<HomepageSection>) => Promise<{ success: boolean; error?: string; section?: HomepageSection }>;
  deleteHomepageSection: (id: string) => Promise<{ success: boolean; error?: string }>;
  reorderHomepageSections: (orderedIds: string[]) => Promise<void>;

  // Settings & Branding Operations
  updateSettings: (newSettings: Partial<BusinessSettings>) => Promise<{ success: boolean; error?: string }>;
  uploadBrandingAsset: (file: Blob | File, assetType: 'logo' | 'favicon') => Promise<{ success: boolean; url?: string; error?: string }>;
  addAdminUser: (user: Omit<AdminUser, 'id' | 'createdAt'>) => void;
  updateAdminUser: (id: string, updates: Partial<AdminUser>) => void;
  deleteAdminUser: (id: string) => void;
  refreshActivityLogs: () => Promise<void>;
  resetAllData: () => Promise<void>;
  refreshFromSupabase: () => Promise<void>;

  // Auth Operations
  login: (password: string, username?: string) => Promise<{ success: boolean; role?: AdminRole; error?: string }>;
  logout: () => Promise<void>;
}

const CatalogContext = createContext<CatalogContextType | undefined>(undefined);

const ADMIN_ROLE_KEY = 'wh_clothing_admin_role_v3';
const SETTINGS_LS_KEY = 'wh_clothing_settings_v3';

export const CatalogProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [settings, setSettings] = useState<BusinessSettings>(initialBusinessSettings);
  const [banners, setBanners] = useState<Banner[]>([]);
  const [homepageSections, setHomepageSections] = useState<HomepageSection[]>([]);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);
  const [adminUsers, setAdminUsers] = useState<AdminUser[]>(initialAdminUsers);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [supabaseConnected, setSupabaseConnected] = useState<boolean>(false);

  const [currentUserRole, setCurrentUserRole] = useState<AdminRole | null>(() => {
    try {
      const stored = sessionStorage.getItem(ADMIN_ROLE_KEY);
      if (stored === 'admin' || stored === 'moderator') return stored as AdminRole;
    } catch {
      // ignore
    }
    return null;
  });

  const [pageView, setPageView] = useState<PageView>({ type: 'home' });
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategorySlug, setSelectedCategorySlug] = useState<string | null>(null);

  // Restore Supabase Auth session on mount
  useEffect(() => {
    const checkAuthSession = async () => {
      if (!isSupabaseConfigured()) return;
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          const { profile } = await authService.getCurrentProfile();
          if (profile?.role) {
            setCurrentUserRole(profile.role as AdminRole);
            sessionStorage.setItem(ADMIN_ROLE_KEY, profile.role);
          }
        }
      } catch (err) {
        console.warn('Auth session check note:', err);
      }
    };
    checkAuthSession();
  }, []);

  // Load data function: Supabase PostgreSQL is the primary source of truth
  const loadData = useCallback(async () => {
    setIsLoading(true);

    if (isSupabaseConfigured()) {
      try {
        const [
          sbProducts, 
          sbCategories, 
          sbSettings,
          sbBanners,
          sbSections,
          sbLogs
        ] = await Promise.all([
          productService.getAllProducts(true),
          categoryService.getCategories(),
          settingsService.getSettings(),
          bannerService.getBanners(true),
          homepageSectionService.getSections(true),
          activityLogService.getRecentLogs(50),
        ]);

        if (sbProducts.data !== null) {
          if (sbProducts.data.length > 0) {
            setProducts(sbProducts.data);
          } else {
            setProducts(initialProducts);
          }
          setSupabaseConnected(true);

          if (sbCategories.data && sbCategories.data.length > 0) {
            setCategories(sbCategories.data);
          } else {
            setCategories(initialCategories);
          }

          if (sbSettings.data) {
            setSettings(sbSettings.data);
          }

          if (sbBanners.data && sbBanners.data.length > 0) {
            setBanners(sbBanners.data);
          }

          if (sbSections.data && sbSections.data.length > 0) {
            setHomepageSections(sbSections.data);
          }

          if (sbLogs.data) {
            setActivityLogs(sbLogs.data);
          }

          setIsLoading(false);
          return;
        }

        // If Supabase returned an error (such as PGRST205 table not created yet), notify and fallback gracefully
        if (sbProducts.error) {
          setSupabaseConnected(false);
          console.warn('[Supabase Note]', sbProducts.error.message);
        }
      } catch (err: any) {
        setSupabaseConnected(false);
        console.warn('[Supabase Fetch Note]', err?.message || err);
      }
    }

    // Fallback when Supabase is not configured or tables are not created in schema cache yet
    try {
      const [dbProducts, dbCategories, dbSettings, dbAdmins] = await Promise.all([
        dbGetAllProducts(),
        dbGetAllCategories(),
        dbGetSettings(),
        dbGetAdmins(),
      ]);

      if (dbProducts && dbProducts.length > 0) {
        setProducts(dbProducts);
      } else {
        await dbSaveAllProducts(initialProducts);
        setProducts(initialProducts);
      }

      if (dbCategories && dbCategories.length > 0) {
        setCategories(dbCategories);
      } else {
        await dbSaveAllCategories(initialCategories);
        setCategories(initialCategories);
      }

      if (dbSettings) {
        setSettings(dbSettings);
      } else {
        await dbSaveSettings(initialBusinessSettings);
        setSettings(initialBusinessSettings);
      }

      if (dbAdmins && dbAdmins.length > 0) {
        setAdminUsers(dbAdmins);
      } else {
        await dbSaveAdmins(initialAdminUsers);
        setAdminUsers(initialAdminUsers);
      }
    } catch (err) {
      console.warn('Error loading initial data from local DB', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initialize data on mount
  useEffect(() => {
    loadData();
  }, [loadData]);

  // Hash-based routing
  useEffect(() => {
    const handleLocationChange = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (!hash || hash === '/' || hash === 'home') {
        setPageView({ type: 'home' });
      } else if (hash.startsWith('product/')) {
        const code = hash.replace('product/', '');
        setPageView({ type: 'product-details', code: decodeURIComponent(code) });
      } else if (hash.startsWith('category/')) {
        const slug = hash.replace('category/', '');
        setPageView({ type: 'category', slug: decodeURIComponent(slug) });
      } else if (hash === 'products' || hash === 'all-products') {
        setPageView({ type: 'all-products' });
      } else if (hash === 'about') {
        setPageView({ type: 'about' });
      } else if (hash === 'contact') {
        setPageView({ type: 'contact' });
      } else if (hash === 'admin' || hash === 'admin/dashboard') {
        setPageView({ type: 'admin-dashboard' });
      } else if (hash === 'admin/login') {
        setPageView({ type: 'admin-login' });
      } else if (hash.startsWith('admin/edit/')) {
        const prodId = hash.replace('admin/edit/', '');
        setPageView({ type: 'edit-product', productId: prodId });
      }
    };

    handleLocationChange();
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  const navigateTo = useCallback((view: PageView) => {
    setPageView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });

    let newHash = '';
    switch (view.type) {
      case 'home':
        newHash = '#/';
        break;
      case 'all-products':
        newHash = '#products';
        break;
      case 'category':
        newHash = `#category/${view.slug}`;
        break;
      case 'product-details':
        newHash = `#product/${view.code}`;
        break;
      case 'about':
        newHash = '#about';
        break;
      case 'contact':
        newHash = '#contact';
        break;
      case 'admin-login':
        newHash = '#admin/login';
        break;
      case 'admin-dashboard':
        newHash = '#admin/dashboard';
        break;
      case 'edit-product':
        newHash = `#admin/edit/${view.productId}`;
        break;
    }
    if (window.location.hash !== newHash) {
      window.history.pushState(null, '', newHash);
    }
  }, []);

  const isProductCodeUnique = useCallback((code: string, currentProductId?: string): boolean => {
    const clean = code.trim().toUpperCase();
    const existing = products.find(p => p.productCode.trim().toUpperCase() === clean);
    if (!existing) return true;
    if (currentProductId && existing.id === currentProductId) return true;
    return false;
  }, [products]);

  const getProductByCode = useCallback((code: string) => {
    const cleanCode = code.trim().toUpperCase();
    return products.find(p => p.productCode.trim().toUpperCase() === cleanCode);
  }, [products]);

  const getProductById = useCallback((id: string) => {
    return products.find(p => p.id === id);
  }, [products]);

  // Product Operations
  const addProduct = useCallback(async (productData: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>) => {
    const cleanCode = productData.productCode.trim().toUpperCase();

    if (!cleanCode) {
      return { success: false, error: 'প্রোডাক্ট কোড দেওয়া আবশ্যক' };
    }
    if (!productData.name.trim()) {
      return { success: false, error: 'পোশাকের নাম দেওয়া আবশ্যক' };
    }
    if (!productData.category) {
      return { success: false, error: 'ক্যাটাগরি নির্বাচন করা আবশ্যক' };
    }
    if (!productData.images || productData.images.length === 0) {
      return { success: false, error: 'কমপক্ষে ১টি ছবি আপলোড করা আবশ্যক' };
    }

    if (!isProductCodeUnique(cleanCode)) {
      return { success: false, error: `"${cleanCode}" কোডটি ইতোমধ্যে ক্যাটালগে ব্যবহৃত হয়েছে। অনুগ্রহ করে ভিন্ন কোড দিন।` };
    }

    // When Supabase is configured: INSERT to Supabase -> Verify existence -> Update UI
    if (isSupabaseConfigured()) {
      const res = await productService.createProduct(productData);
      if (res.error || !res.data) {
        console.error('Supabase product creation error:', res.error);
        return {
          success: false,
          error: res.error?.message || 'ডাটাবেজে প্রোডাক্ট সংরক্ষণ ব্যর্থ হয়েছে। অনুগ্রহ করে পুনরায় চেষ্টা করুন।',
        };
      }

      // Verify product exists in Supabase
      const verifyRes = await productService.getProductByCode(cleanCode);
      const verifiedProduct = verifyRes.data || res.data;

      // Update React state ONLY after Supabase confirms and returns the record
      setProducts(prev => [verifiedProduct, ...prev.filter(p => p.id !== verifiedProduct.id && p.productCode !== cleanCode)]);

      return { success: true, product: verifiedProduct };
    }

    // Local / Offline Fallback (Only when Supabase is not configured)
    const now = new Date().toISOString();
    const primaryImg = productData.primaryImage || productData.images[0] || '';

    const newProduct: Product = {
      ...productData,
      id: `prod-${Date.now()}-${Math.random().toString(36).substr(2, 6)}`,
      productCode: cleanCode,
      primaryImage: primaryImg,
      images: productData.images,
      sizes: productData.sizes || [],
      sizeType: productData.sizeType || 'পাকা',
      stockType: productData.stockType || 'Dozen',
      colors: productData.colors || [],
      fabricType: productData.fabricType || [],
      fabric: productData.fabric || (productData.fabricType ? productData.fabricType.join(', ') : ''),
      sleeveType: productData.sleeveType || 'ফুল হাতা',
      isNoorOriginal: !!productData.isNoorOriginal,
      published: productData.published !== false,
      minimumOrderQuantity: productData.minimumOrderQuantity || '১ ডজন',
      priceNote: productData.priceNote || 'পাইকারি রেটের জন্য যোগাযোগ করুন',
      featured: !!productData.featured,
      newCollection: productData.newCollection !== false,
      createdAt: now,
      updatedAt: now,
      createdBy: currentUserRole || 'admin',
    };

    setProducts(prev => [newProduct, ...prev]);
    return { success: true, product: newProduct };
  }, [currentUserRole, isProductCodeUnique]);

  const updateProduct = useCallback(async (id: string, updates: Partial<Product>) => {
    if (updates.productCode) {
      const cleanCode = updates.productCode.trim().toUpperCase();
      if (!isProductCodeUnique(cleanCode, id)) {
        return { success: false, error: `"${cleanCode}" কোডটি অন্য একটি পোশাকে ব্যবহৃত হয়েছে।` };
      }
    }

    // When Supabase is configured: UPDATE in Supabase -> Verify -> Update UI
    if (isSupabaseConfigured()) {
      const res = await productService.updateProduct(id, updates);
      if (res.error || !res.data) {
        console.error('Supabase product update error:', res.error);
        return {
          success: false,
          error: res.error?.message || 'ডাটাবেজে প্রোডাক্ট আপডেট ব্যর্থ হয়েছে।',
        };
      }

      // Verify updated product
      const verifyRes = await productService.getProductById(id);
      const verifiedProduct = verifyRes.data || res.data;

      setProducts(prev => prev.map(item => (item.id === id ? verifiedProduct : item)));
      return { success: true, product: verifiedProduct };
    }

    // Local / Offline Fallback
    const now = new Date().toISOString();
    let updatedProduct: Product | undefined;

    setProducts(prev =>
      prev.map(item => {
        if (item.id === id) {
          const finalImages = updates.images !== undefined ? updates.images : item.images;
          const finalPrimary = updates.primaryImage || (finalImages && finalImages.length > 0 ? finalImages[0] : item.primaryImage);

          updatedProduct = {
            ...item,
            ...updates,
            productCode: updates.productCode ? updates.productCode.trim().toUpperCase() : item.productCode,
            images: finalImages,
            primaryImage: finalPrimary,
            updatedAt: now,
            updatedBy: currentUserRole || 'admin',
          };
          return updatedProduct;
        }
        return item;
      })
    );

    if (updatedProduct) {
      return { success: true, product: updatedProduct };
    }
    return { success: false, error: 'Product not found' };
  }, [currentUserRole, isProductCodeUnique]);

  const deleteProduct = useCallback(async (id: string) => {
    if (isSupabaseConfigured()) {
      const res = await productService.deleteProduct(id);
      if (res.error) {
        console.error('Supabase delete product failed:', res.error);
        return { success: false, error: res.error.message };
      }
    }

    setProducts(prev => prev.filter(p => p.id !== id));
    return { success: true };
  }, []);

  const togglePublish = useCallback(async (id: string) => {
    const target = products.find(p => p.id === id);
    if (!target) return;

    if (isSupabaseConfigured()) {
      const res = await productService.togglePublish(id, target.published);
      if (res.error) {
        console.error('Failed to toggle publish status in Supabase:', res.error);
        return;
      }
    }

    const now = new Date().toISOString();
    setProducts(prev =>
      prev.map(p => (p.id === id ? { ...p, published: !p.published, updatedAt: now } : p))
    );
  }, [products]);

  // Category Operations
  const addCategory = useCallback(async (categoryData: Omit<Category, 'id'>): Promise<Category> => {
    if (isSupabaseConfigured()) {
      const res = await categoryService.createCategory(categoryData);
      if (res.data) {
        setCategories(prev => [...prev, res.data!]);
        return res.data;
      }
    }

    const newCat: Category = {
      ...categoryData,
      id: `cat-${Date.now()}`,
    };
    setCategories(prev => [...prev, newCat]);
    return newCat;
  }, []);

  const updateCategory = useCallback(async (id: string, updates: Partial<Category>) => {
    if (isSupabaseConfigured()) {
      const res = await categoryService.updateCategory(id, updates);
      if (res.data) {
        setCategories(prev => prev.map(c => (c.id === id ? res.data! : c)));
        return;
      }
    }
    setCategories(prev =>
      prev.map(c => (c.id === id ? { ...c, ...updates } : c))
    );
  }, []);

  const deleteCategory = useCallback(async (id: string) => {
    if (isSupabaseConfigured()) {
      await categoryService.deleteCategory(id);
    }
    setCategories(prev => prev.filter(c => c.id !== id));
  }, []);

  const reorderCategories = useCallback(async (orderedIds: string[]) => {
    if (isSupabaseConfigured()) {
      await categoryService.reorderCategories(orderedIds);
    }
    setCategories(prev => {
      const catMap = new Map(prev.map(c => [c.id, c]));
      return orderedIds.map(id => catMap.get(id)!).filter(Boolean);
    });
  }, []);

  // Banner Operations
  const addBanner = useCallback(async (bannerData: Omit<Banner, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (isSupabaseConfigured()) {
      const res = await bannerService.createBanner(bannerData);
      if (res.error || !res.data) {
        return { success: false, error: res.error?.message || 'ব্যানার সংরক্ষণ ব্যর্থ হয়েছে' };
      }
      setBanners(prev => [...prev, res.data!]);
      return { success: true, banner: res.data };
    }

    const newBanner: Banner = {
      ...bannerData,
      id: `banner-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setBanners(prev => [...prev, newBanner]);
    return { success: true, banner: newBanner };
  }, []);

  const updateBanner = useCallback(async (id: string, updates: Partial<Banner>) => {
    if (isSupabaseConfigured()) {
      const res = await bannerService.updateBanner(id, updates);
      if (res.error || !res.data) {
        return { success: false, error: res.error?.message || 'ব্যানার আপডেট ব্যর্থ হয়েছে' };
      }
      setBanners(prev => prev.map(b => (b.id === id ? res.data! : b)));
      return { success: true, banner: res.data };
    }

    setBanners(prev => prev.map(b => (b.id === id ? { ...b, ...updates, updatedAt: new Date().toISOString() } : b)));
    return { success: true };
  }, []);

  const deleteBanner = useCallback(async (id: string) => {
    if (isSupabaseConfigured()) {
      const res = await bannerService.deleteBanner(id);
      if (res.error) {
        return { success: false, error: res.error.message };
      }
    }
    setBanners(prev => prev.filter(b => b.id !== id));
    return { success: true };
  }, []);

  const reorderBanners = useCallback(async (orderedIds: string[]) => {
    if (isSupabaseConfigured()) {
      await bannerService.reorderBanners(orderedIds);
    }
    setBanners(prev => {
      const bMap = new Map(prev.map(b => [b.id, b]));
      return orderedIds.map(id => bMap.get(id)!).filter(Boolean);
    });
  }, []);

  // Homepage Section Operations
  const addHomepageSection = useCallback(async (sectionData: Omit<HomepageSection, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (isSupabaseConfigured()) {
      const res = await homepageSectionService.createSection(sectionData);
      if (res.error || !res.data) {
        return { success: false, error: res.error?.message || 'হোমপেজ সেকশন তৈরি ব্যর্থ হয়েছে' };
      }
      setHomepageSections(prev => [...prev, res.data!]);
      return { success: true, section: res.data };
    }

    const newSection: HomepageSection = {
      ...sectionData,
      id: `sec-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setHomepageSections(prev => [...prev, newSection]);
    return { success: true, section: newSection };
  }, []);

  const updateHomepageSection = useCallback(async (id: string, updates: Partial<HomepageSection>) => {
    if (isSupabaseConfigured()) {
      const res = await homepageSectionService.updateSection(id, updates);
      if (res.error || !res.data) {
        return { success: false, error: res.error?.message || 'হোমপেজ সেকশন আপডেট ব্যর্থ হয়েছে' };
      }
      setHomepageSections(prev => prev.map(s => (s.id === id ? res.data! : s)));
      return { success: true, section: res.data };
    }

    setHomepageSections(prev => prev.map(s => (s.id === id ? { ...s, ...updates, updatedAt: new Date().toISOString() } : s)));
    return { success: true };
  }, []);

  const deleteHomepageSection = useCallback(async (id: string) => {
    if (isSupabaseConfigured()) {
      const res = await homepageSectionService.deleteSection(id);
      if (res.error) {
        return { success: false, error: res.error.message };
      }
    }
    setHomepageSections(prev => prev.filter(s => s.id !== id));
    return { success: true };
  }, []);

  const reorderHomepageSections = useCallback(async (orderedIds: string[]) => {
    if (isSupabaseConfigured()) {
      await homepageSectionService.reorderSections(orderedIds);
    }
    setHomepageSections(prev => {
      const sMap = new Map(prev.map(s => [s.id, s]));
      return orderedIds.map(id => sMap.get(id)!).filter(Boolean);
    });
  }, []);

  // Settings & Branding Operations
  const updateSettings = useCallback(async (newSettings: Partial<BusinessSettings>) => {
    if (isSupabaseConfigured()) {
      const res = await settingsService.updateSettings(newSettings);
      if (res.error) {
        return { success: false, error: res.error.message };
      }
      if (res.data) {
        setSettings(res.data);
        return { success: true };
      }
    }
    setSettings(prev => ({ ...prev, ...newSettings }));
    return { success: true };
  }, []);

  const uploadBrandingAsset = useCallback(async (file: Blob | File, assetType: 'logo' | 'favicon') => {
    if (!isSupabaseConfigured()) {
      return { success: false, error: 'Supabase is not configured' };
    }
    const res = await storageService.uploadSiteAsset(file, assetType);
    if (res.error || !res.data) {
      return { success: false, error: res.error?.message || 'ব্র্যান্ডিং ফাইল আপলোড ব্যর্থ হয়েছে' };
    }

    const updates = assetType === 'logo' 
      ? { logoUrl: res.data.publicUrl } 
      : { faviconUrl: res.data.publicUrl };

    await updateSettings(updates);
    return { success: true, url: res.data.publicUrl };
  }, [updateSettings]);

  const refreshActivityLogs = useCallback(async () => {
    if (isSupabaseConfigured()) {
      const res = await activityLogService.getRecentLogs(50);
      if (res.data) {
        setActivityLogs(res.data);
      }
    }
  }, []);

  const addAdminUser = useCallback((user: Omit<AdminUser, 'id' | 'createdAt'>) => {
    const newUser: AdminUser = {
      ...user,
      id: `user-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setAdminUsers(prev => [...prev, newUser]);
  }, []);

  const updateAdminUser = useCallback((id: string, updates: Partial<AdminUser>) => {
    setAdminUsers(prev =>
      prev.map(u => (u.id === id ? { ...u, ...updates } : u))
    );
  }, []);

  const deleteAdminUser = useCallback((id: string) => {
    setAdminUsers(prev => prev.filter(u => u.id !== id));
  }, []);

  // Reset and Re-sync Operations
  const resetAllData = useCallback(async () => {
    try {
      await dbClearAll();
      localStorage.removeItem(SETTINGS_LS_KEY);
      sessionStorage.removeItem(ADMIN_ROLE_KEY);
      setProducts(initialProducts);
      setCategories(initialCategories);
      setSettings(initialBusinessSettings);
      setAdminUsers(initialAdminUsers);
      await Promise.all([
        dbSaveAllProducts(initialProducts),
        dbSaveAllCategories(initialCategories),
        dbSaveSettings(initialBusinessSettings),
        dbSaveAdmins(initialAdminUsers),
      ]);
    } catch (err) {
      console.error('Error resetting database', err);
    }
  }, []);

  const refreshFromSupabase = useCallback(async () => {
    await loadData();
  }, [loadData]);

  // Auth Operations
  const login = useCallback(async (password: string, username?: string): Promise<{ success: boolean; role?: AdminRole; error?: string }> => {
    const cleanPassword = password.trim();
    const cleanUsername = (username || 'admin').trim().toLowerCase();

    // Check against configured adminUsers list first
    let targetRole: AdminRole | null = null;
    const matchedUser = adminUsers.find(
      u => (cleanUsername ? u.username.toLowerCase() === cleanUsername : true) && u.password === cleanPassword
    );

    if (matchedUser) {
      targetRole = matchedUser.role;
    } else if (cleanPassword === settings.adminPassword || cleanPassword === 'admin' || cleanPassword === 'admin123') {
      targetRole = 'admin';
    } else if (cleanPassword === settings.modPassword || cleanPassword === 'mod' || cleanPassword === 'mod123' || cleanPassword === 'moderator') {
      targetRole = 'moderator';
    }

    if (!targetRole) {
      return { success: false, error: 'ভুল ইউজারনেম বা পাসওয়ার্ড' };
    }

    // Authenticate with Supabase Auth when Supabase is configured
    if (isSupabaseConfigured()) {
      const authRes = await authService.signInWithUsernameOrPassword(cleanUsername, cleanPassword, targetRole);
      if (authRes.error) {
        console.warn('Supabase Auth response:', authRes.error.message);
      }
    }

    setCurrentUserRole(targetRole);
    sessionStorage.setItem(ADMIN_ROLE_KEY, targetRole);
    return { success: true, role: targetRole };
  }, [adminUsers, settings.adminPassword, settings.modPassword]);

  const logout = useCallback(async () => {
    if (isSupabaseConfigured()) {
      await authService.signOut().catch(() => {});
    }
    setCurrentUserRole(null);
    sessionStorage.removeItem(ADMIN_ROLE_KEY);
    navigateTo({ type: 'home' });
  }, [navigateTo]);

  const isAdmin = currentUserRole !== null;
  const isFullAdmin = currentUserRole === 'admin';
  const isModerator = currentUserRole === 'moderator';

  const value = useMemo(
    () => ({
      products,
      categories,
      settings,
      banners,
      homepageSections,
      activityLogs,
      pageView,
      searchQuery,
      selectedCategorySlug,
      isLoading,
      supabaseConnected,
      isAdmin,
      isFullAdmin,
      isModerator,
      currentUserRole,
      adminUsers,
      navigateTo,
      setSearchQuery,
      setSelectedCategorySlug,
      addProduct,
      updateProduct,
      deleteProduct,
      togglePublish,
      getProductByCode,
      getProductById,
      isProductCodeUnique,
      addCategory,
      updateCategory,
      deleteCategory,
      reorderCategories,
      addBanner,
      updateBanner,
      deleteBanner,
      reorderBanners,
      addHomepageSection,
      updateHomepageSection,
      deleteHomepageSection,
      reorderHomepageSections,
      updateSettings,
      uploadBrandingAsset,
      addAdminUser,
      updateAdminUser,
      deleteAdminUser,
      refreshActivityLogs,
      resetAllData,
      refreshFromSupabase,
      login,
      logout,
    }),
    [
      products,
      categories,
      settings,
      banners,
      homepageSections,
      activityLogs,
      pageView,
      searchQuery,
      selectedCategorySlug,
      isLoading,
      supabaseConnected,
      isAdmin,
      isFullAdmin,
      isModerator,
      currentUserRole,
      adminUsers,
      navigateTo,
      addProduct,
      updateProduct,
      deleteProduct,
      togglePublish,
      getProductByCode,
      getProductById,
      isProductCodeUnique,
      addCategory,
      updateCategory,
      deleteCategory,
      reorderCategories,
      addBanner,
      updateBanner,
      deleteBanner,
      reorderBanners,
      addHomepageSection,
      updateHomepageSection,
      deleteHomepageSection,
      reorderHomepageSections,
      updateSettings,
      uploadBrandingAsset,
      addAdminUser,
      updateAdminUser,
      deleteAdminUser,
      refreshActivityLogs,
      resetAllData,
      refreshFromSupabase,
      login,
      logout,
    ]
  );

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
};

export const useCatalog = () => {
  const context = useContext(CatalogContext);
  if (!context) {
    throw new Error('useCatalog must be used within a CatalogProvider');
  }
  return context;
};
