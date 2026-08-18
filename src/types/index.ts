export type SizeType = 'কাঁচা' | 'পাকা' | string;
export type StockType = 'Dozen' | 'Piece' | string;
export type SleeveType = 'মেক্সি হাতা' | 'ফুল হাতা' | 'হাতাবিহীন' | string;
export type AdminRole = 'admin' | 'moderator';

export interface Product {
  id: string;
  productCode: string;
  name: string;
  categoryId?: string;
  category: string;
  categorySlug: string;
  images: string[];
  primaryImage: string;
  sizes: string[];
  sizeType?: SizeType;
  stockType?: StockType;
  colors: string[];
  fabricType?: string[];
  fabric?: string;
  sleeveType?: SleeveType;
  isNoorOriginal?: boolean;
  description: string;
  minimumOrderQuantity: string | number;
  priceNote?: string;
  featured: boolean;
  newCollection: boolean;
  published: boolean;
  createdAt: string;
  updatedAt: string;
  createdBy?: string;
  updatedBy?: string;
  weight?: string;
  fit?: string;
  specifications?: Record<string, string>;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image: string;
  description?: string;
  itemCount?: number;
  active: boolean;
  displayOrder?: number;
  icon?: string;
}

export interface AdminUser {
  id: string;
  username: string;
  name: string;
  role: AdminRole;
  password?: string;
  createdAt: string;
}

export interface HeroSlideText {
  title: string;
  highlight: string;
  description: string;
  badge: string;
  cta: string;
  image?: string;
}

export interface HowToOrderStep {
  num: string;
  title: string;
  desc: string;
}

export interface ValuePillar {
  title: string;
  desc: string;
}

export interface SiteTexts {
  // Hero & Banners
  heroSlide1: HeroSlideText;
  heroSlide2: HeroSlideText;
  heroSlide3: HeroSlideText;
  heroSidebarTitle: string;
  heroSidebarBadge: string;
  heroDeskTitle: string;
  heroDeskAgentStatus: string;
  heroDeskPoint1Title: string;
  heroDeskPoint1Desc: string;
  heroDeskPoint2Title: string;
  heroDeskPoint2Desc: string;
  heroDeskPoint3Title: string;
  heroDeskPoint3Desc: string;
  heroDeskButtonText: string;
  heroDeskSubtext: string;

  // Flash Deals
  flashDealsTitle: string;
  flashDealsViewAllText: string;

  // Home Sections
  popularCategoriesTitle: string;
  popularCategoriesSubtitle: string;
  newSeasonTitle: string;
  newSeasonSubtitle: string;
  newSeasonButtonText: string;

  // How to order wholesale
  howToOrderBadge: string;
  howToOrderTitle: string;
  howToOrderSubtitle: string;
  steps: HowToOrderStep[];

  // B2B Custom Sourcing Banner
  b2bBannerBadge: string;
  b2bBannerTitle: string;
  b2bBannerDescription: string;
  b2bBannerBtnWhatsApp: string;
  b2bBannerBtnCall: string;

  // Trust Ticker Bar (4 Items)
  trustTicker1: string;
  trustTicker2: string;
  trustTicker3: string;
  trustTicker4: string;

  // Full Catalog Section
  allWholesaleTitle: string;
  allWholesaleSubtitle: string;
  exploreCatalogBtnText: string;

  // About Page Texts
  aboutBannerBadge: string;
  aboutBannerTitle: string;
  aboutBannerSubtitle: string;
  aboutPillars: ValuePillar[];
  aboutShowroomBadge: string;
  aboutShowroomTitle: string;
  aboutShowroomDesc: string;

  // Contact Page Texts
  contactBannerBadge: string;
  contactBannerTitle: string;
  contactBannerSubtitle: string;
  contactCard1Title: string;
  contactCard1Desc: string;
  contactCard2Title: string;
  contactCard2Desc: string;
  contactCard3Title: string;
  contactCard3Desc: string;
  contactFormTitle: string;
  contactFormSubtitle: string;
  contactShowroomTitle: string;
  contactShowroomNotice: string;

  // Footer Texts
  footerCtaTitle: string;
  footerCtaSubtitle: string;
  footerCtaButton: string;
  footerMissionText: string;
  footerBadgeText: string;
  footerCourierTitle: string;
  footerPaymentTitle: string;
  footerCopyrightText: string;
}

export interface BusinessSettings {
  businessName: string;
  businessNameBn?: string;
  businessNameEn?: string;
  proprietor?: string;
  bkashNumber?: string;
  businessType?: string;
  productTypes?: string[];
  tagline: string;
  phone: string;
  phoneRaw: string;
  whatsapp: string;
  whatsappRaw: string;
  email: string;
  address: string;
  marketLocation: string;
  openingHours: string;
  announcement: string;
  moqDefault: string;
  logoText: string;
  adminPassword: string;
  modPassword?: string;
  adminUsers?: AdminUser[];
  siteTexts: SiteTexts;
  footerText?: string;
  logoUrl?: string;
  faviconUrl?: string;
  primaryColor?: string;
  secondaryColor?: string;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  buttonText: string;
  buttonLink: string;
  active: boolean;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
}

export type HomepageSectionType =
  | 'featured_products'
  | 'new_collection'
  | 'noor_originals'
  | 'category_products'
  | 'manual_products';

export interface HomepageSection {
  id: string;
  title: string;
  subtitle: string;
  sectionType: HomepageSectionType;
  categoryId?: string | null;
  categoryName?: string;
  categorySlug?: string;
  productLimit: number;
  active: boolean;
  displayOrder: number;
  manualProductIds?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ActivityLog {
  id: string;
  userId: string | null;
  action: string;
  entityType: string | null;
  entityId: string | null;
  metadata: any;
  createdAt: string;
}

export type AdminDashboardTab = 
  | 'products' 
  | 'categories' 
  | 'banners' 
  | 'homepage' 
  | 'settings' 
  | 'site-texts' 
  | 'accounts' 
  | 'logs' 
  | 'add-product';

export type PageView = 
  | { type: 'home' }
  | { type: 'all-products'; categoryFilter?: string; searchQuery?: string }
  | { type: 'category'; slug: string }
  | { type: 'product-details'; code: string }
  | { type: 'about' }
  | { type: 'contact' }
  | { type: 'admin-login' }
  | { type: 'admin-dashboard'; tab?: AdminDashboardTab }
  | { type: 'edit-product'; productId: string };

// Predefined Standards
export const AVAILABLE_SIZES = [
  'Zero',
  '16-20',
  '22-26',
  '28-32',
  '28-38',
  '30-40',
  '38-42',
  '42-46',
  '52-56',
  'Free Size'
] as const;

export const AVAILABLE_SIZE_TYPES = ['কাঁচা', 'পাকা'] as const;

export const AVAILABLE_STOCK_TYPES = ['Dozen', 'Piece'] as const;

export const AVAILABLE_COLORS = [
  'গোলাপী',
  'নীল',
  'হলুদ',
  'লাল',
  'সাদা',
  'কালো',
  'খয়েরী',
  'হালকা',
  'প্রিন্ট কাপড়'
] as const;

export const CATEGORY_FABRICS: Record<string, string[]> = {
  'ফ্রক': ['সুতি', 'লিলেন', 'নেট / পার্টি ড্রেস', 'চন্দ্রি', 'জিকজ্যাক', '3D'],
  '২ পিস': ['সুতি', 'লিলেন'],
};

export const AVAILABLE_SLEEVES = [
  'মেক্সি হাতা',
  'ফুল হাতা',
  'হাতাবিহীন'
] as const;
