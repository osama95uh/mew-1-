import { Product, Category, BusinessSettings, SiteTexts, AdminUser } from '../types';

export const defaultSiteTexts: SiteTexts = {
  // Hero & Banners
  heroSlide1: {
    title: "সরাসরি ফ্যাক্টরি পাইকারি পোশাক ক্যাটালগ",
    highlight: "পোশাক পাইকারি বাজার BD",
    description: "ফ্রক, ২ পিস, থ্রি-পিস ও পাইকারি রেডিমেড পোশাকের নির্ভরযোগ্য সোর্সিং। সরাসরি ফ্যাক্টরি দর ও বিশ্বস্ত লট সাপ্লাই।",
    badge: "⭐ ১০০% ফ্যাক্টরি ডিরেক্ট পাইকারি রেট",
    cta: "ক্যাটালগ দেখুন",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1000&q=80"
  },
  heroSlide2: {
    title: "নতুন সিজন ফ্রক ও ২ পিস কালেকশন",
    highlight: "নূর অরিজিনালস ও হট সেলিং লট",
    description: "দোকানের জন্য দ্রুত বিক্রি হওয়া সুতি, লিলেন, নেট ও পার্টি ফ্রক এবং ২ পিস পাইকারি বান্ডিল।",
    badge: "🔥 বুটিক ও শপ ওনারদের সেরা পছন্দ",
    cta: "হট লট দেখুন",
    image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=1000&q=80"
  },
  heroSlide3: {
    title: "সারাদেশে নিরাপদ কুরিয়ার ডেলিভারি",
    highlight: "৬৪ জেলায় পাইকারি পার্সেল",
    description: "সুন্দরবন, এসএ পরিবহন, স্টিডফাস্ট ও রেডএক্সের মাধ্যমে নিরাপদে দোকানে পৌঁছে দেওয়া হয়। শো-রুমে এসে স্যাম্পল দেখার পূর্ণ সুবিধা।",
    badge: "🚚 দ্রুত ও নির্ভরযোগ্য পাইকারি কুরিয়ার",
    cta: "ডেলিভারি নিয়ম দেখুন",
    image: "https://images.unsplash.com/photo-1627885408803-f7253569550e?auto=format&fit=crop&w=1000&q=80"
  },
  heroSidebarTitle: "পোশাক ক্যাটাগরি",
  heroSidebarBadge: "ফ্যাক্টরি ডিরেক্ট",
  heroDeskTitle: "পাইকারি হেল্পডেস্ক",
  heroDeskAgentStatus: "প্রতিনিধি লাইভ আছেন",
  heroDeskPoint1Title: "স্যাম্পল যাচাই:",
  heroDeskPoint1Desc: "শো-রুমে এসে কাপড়ের কোয়ালিটি ও ফিনিশিং যাচাইয়ের সুযোগ।",
  heroDeskPoint2Title: "কুরিয়ার ডেলিভারি:",
  heroDeskPoint2Desc: "৬৪ জেলায় বিশ্বস্ত কুরিয়ারে দ্রুততম সময়ে ডেলিভারি।",
  heroDeskPoint3Title: "স্টক ও অর্ডার:",
  heroDeskPoint3Desc: "প্রতি বান্ডিলে ডজন বা পিস হিসেবে প্রস্তুত লট।",
  heroDeskButtonText: "হোয়াটসঅ্যাপে রেট জানুন",
  heroDeskSubtext: "পোশাকের কোড পাঠিয়ে দ্রুত দাম ও স্টক কনফার্ম করুন",

  // Flash Deals
  flashDealsTitle: "ফ্ল্যাশ পাইকারি ডিল",
  flashDealsViewAllText: "সকল ফ্ল্যাশ ডিল দেখুন",

  // Home Sections
  popularCategoriesTitle: "জনপ্রিয় পোশাক ক্যাটাগরি",
  popularCategoriesSubtitle: "সরাসরি ফ্যাক্টরি পাইকারি ফ্রক, ২ পিস ও অন্যান্য পোশাক লট",
  newSeasonTitle: "নতুন সিজন কালেকশন (হট সেলিং লট)",
  newSeasonSubtitle: "রিটেইলার ও শো-রুমের জন্য প্রস্তুত রানিং পাইকারি পোশাক",
  newSeasonButtonText: "আরো দেখুন",

  // How to order wholesale
  howToOrderBadge: "সহজ ও নির্ভরযোগ্য সোর্সিং প্রক্রিয়া",
  howToOrderTitle: "পাইকারি অর্ডার করার সহজ ৪ ধাপ",
  howToOrderSubtitle: "বাংলাদেশের ফ্যাশন ও কাপড়ের দোকানদারদের জন্য ঝামেলাহীন পাইকারি সার্ভিস।",
  steps: [
    {
      num: "০১",
      title: "পোশাক পছন্দ করুন ও কোড নিন",
      desc: "আমাদের ক্যাটালগ থেকে প্রোডাক্ট কোড বেছে নিন অথবা পোশাকের ছবি হোয়াটসঅ্যাপে পাঠান।"
    },
    {
      num: "০২",
      title: "পাইকারি রেট ও বান্ডিল জানুন",
      desc: "ফ্যাক্টরি পাইকারি দর (BDT), ডজন বা পিস রেট সরাসরি হোয়াটসঅ্যাপ মেসেজে পান।"
    },
    {
      num: "০৩",
      title: "স্যাম্পল ও অর্ডার কনফার্মেশন",
      desc: "শো-রুমে এসে কাপড়ের কোয়ালিটি দেখে অথবা ভিডিও কলে স্যাম্পল দেখে অর্ডার নিশ্চিত করুন।"
    },
    {
      num: "০৪",
      title: "দোকানে সরাসরি কুরিয়ার ডেলিভারি",
      desc: "সুন্দরবন, এসএ পরিবহন বা স্টিডফাস্ট কুরিয়ারের মাধ্যমে বাংলাদেশের ৬৪ জেলায় দ্রুত পৌঁছে যাবে।"
    }
  ],

  // B2B Custom Sourcing Banner
  b2bBannerBadge: "কাস্টম সোর্সিং ডেস্ক",
  b2bBannerTitle: "ফ্যাক্টরি থেকে বিশেষ ডিজাইনের ড্রেস লট দরকার?",
  b2bBannerDescription: "পোশাকের ছবি বা শো-রুমের কাস্টম চাহিদাপত্র পাঠিয়ে সরাসরি আমাদের পাইকারি প্রতিনিধি টিমের সাথে কথা বলুন।",
  b2bBannerBtnWhatsApp: "হোয়াটসঅ্যাপ এজেন্ট",
  b2bBannerBtnCall: "শো-রুমে কল করুন",

  // Trust Ticker Bar
  trustTicker1: "১০০% কোয়ালিটি চেকড লট",
  trustTicker2: "৬৪ জেলায় কুরিয়ার সুবিধা",
  trustTicker3: "সরাসরি ফ্যাক্টরি পাইকারি রেট",
  trustTicker4: "লাইভ হোয়াটসঅ্যাপ সাপোর্ট",

  // Full Catalog Section
  allWholesaleTitle: "সকল পাইকারি পোশাক কালেকশন",
  allWholesaleSubtitle: "দোকানের জন্য বিভিন্ন ক্যাটাগরির রেডি পাইকারি ড্রেস",
  exploreCatalogBtnText: "সম্পূর্ণ ক্যাটালগ দেখুন",

  // About Page Texts
  aboutBannerBadge: "সরাসরি ফ্যাক্টরি সোর্সিং",
  aboutBannerTitle: "আমাদের সম্পর্কে",
  aboutBannerSubtitle: "বাংলাদেশের বুটিক শপ ও পোশাক বিক্রেতাদের জন্য কোয়ালিটি ফ্রক, ২ পিস ও রেডিমেড পোশাকের পাইকারি প্ল্যাটফর্ম।",
  aboutPillars: [
    {
      title: "সরাসরি ফ্যাক্টরি রেট",
      desc: "কোনো মধ্যস্বত্বভোগী ছাড়াই সরাসরি উৎপাদন থেকে সরবরাহ করায় পাচ্ছেন সাশ্রয়ী ও আকর্ষণীয় পাইকারি রেট।"
    },
    {
      title: "নিখুঁত ফেব্রিক ও কোয়ালিটি",
      desc: "পিওর সুতি, লিলেন, নেট ও প্রিমিয়াম ফেব্রিকের নিখুঁত সেলাই ও কালার গ্যারান্টি যাচাই করেই সরবরাহ করা হয়।"
    },
    {
      title: "সারাদেশে নিরাপদ কুরিয়ার",
      desc: "সুন্দরবন, এসএ পরিবহন বা স্টিডফাস্ট কুরিয়ারের মাধ্যমে দেশের যেকোনো প্রান্তের দোকানে পার্সেল পৌঁছে দেওয়া হয়।"
    }
  ],
  aboutShowroomBadge: "শো-রুম ও ওয়্যারহাউজ",
  aboutShowroomTitle: "আমাদের পাইকারি শো-রুম পরিদর্শন করুন",
  aboutShowroomDesc: "পোশাক ব্যবসায়ী ও শপ ওনারদের সরাসরি শো-রুমে এসে কাপড়ের মান যাচাই ও প্রস্তুত লট সরাসরি নিয়ে যাওয়ার সাদর আমন্ত্রণ।",

  // Contact Page Texts
  contactBannerBadge: "পাইকারি শো-রুম ও সার্বক্ষণিক হেল্পলাইন",
  contactBannerTitle: "যোগাযোগ ও কাস্টমার সাপোর্ট",
  contactBannerSubtitle: "পাইকারি রেট, প্রোডাক্ট কোড কনফার্মেশন, কাস্টম লট এবং শো-রুম স্যাম্পল পরিদর্শনের জন্য সরাসরি যোগাযোগ করুন।",
  contactCard1Title: "হোয়াটসঅ্যাপ হেল্পডেস্ক",
  contactCard1Desc: "তাৎক্ষণিক রেট, ভিডিও স্যাম্পল ও ক্যাটালগ তথ্য পেতে সরাসরি মেসেজ দিন।",
  contactCard2Title: "শো-রুম হটলাইন",
  contactCard2Desc: "সরাসরি আমাদের পাইকারি প্রতিনিধির সাথে কথা বলতে কল করুন।",
  contactCard3Title: "অফিশিয়াল ইমেইল",
  contactCard3Desc: "বড় বাল্ক লট সাপ্লাই ও প্রাতিষ্ঠানিক অর্ডারের তথ্যের জন্য।",
  contactFormTitle: "দোকানের পাইকারি তথ্যের ফরম পূরণ করুন",
  contactFormSubtitle: "নিচের ঘরে আপনার দোকানের তথ্য দিলে সরাসরি হোয়াটসঅ্যাপে মেসেজ তৈরি হবে",
  contactShowroomTitle: "ওয়্যারহাউজ ও শো-রুম লোকেশন",
  contactShowroomNotice: "* পরামর্শ: শো-রুমে নির্দিষ্ট কোনো লট বা স্যাম্পল দেখতে আসার আগে অনুগ্রহ করে হোয়াটসঅ্যাপে বা ফোনে যোগাযোগ করে আসুন।",

  // Footer Texts
  footerCtaTitle: "পাইকারি পোশাকে বড় লট অর্ডার বা বিশেষ অনুসন্ধান করতে চান?",
  footerCtaSubtitle: "যেকোনো পোশাকের ছবি বা কোড হোয়াটসঅ্যাপে পাঠিয়ে তাৎক্ষণিক রেট ও স্টক জানুন।",
  footerCtaButton: "হোয়াটসঅ্যাপে কথা বলুন",
  footerMissionText: "বাংলাদেশের খুচরা পোশাক বিক্রেতা ও শপ ওনারদের জন্য সরাসরি ফ্যাক্টরি রেটে প্রিমিয়াম ফ্রক, ২ পিস ও পোশাক সরবরাহের বিশ্বস্ত বি২বি পাইকারি প্ল্যাটফর্ম।",
  footerBadgeText: "ভেরিফাইড বি২বি পাইকারি সাপ্লায়ার",
  footerCourierTitle: "কুরিয়ার ডেলিভারি পার্টনার (৬৪ জেলা)",
  footerPaymentTitle: "টাকা পরিশোধের মাধ্যম (BDT)",
  footerCopyrightText: "পাইকারি পোশাক নেটওয়ার্ক বাংলাদেশ"
};

export const initialAdminUsers: AdminUser[] = [
  {
    id: 'user-admin-1',
    username: 'admin',
    name: 'Full Access Admin',
    role: 'admin',
    password: 'admin',
    createdAt: '2026-08-01T00:00:00Z',
  },
  {
    id: 'user-mod-1',
    username: 'moderator',
    name: 'Product & Image Moderator',
    role: 'moderator',
    password: 'mod',
    createdAt: '2026-08-01T00:00:00Z',
  },
];

export const initialBusinessSettings: BusinessSettings = {
  businessName: "মেসার্স নূর ট্রেডার্স",
  businessNameBn: "মেসার্স নূর ট্রেডার্স",
  businessNameEn: "M/s. Noor Traders",
  proprietor: "মোঃ দেলোয়ার হোসেন",
  bkashNumber: "01882806631",
  businessType: "পাইকারী বিক্রেতা (Wholesaler)",
  productTypes: ["শার্ট", "প্যান্ট", "ফ্রক", "থ্রি-পিছ", "গার্মেন্টস এর পোশাক"],
  tagline: "শার্ট, প্যান্ট, ফ্রক, থ্রি-পিছ ও গার্মেন্টস পোশাকের বিশ্বস্ত পাইকারী বিক্রেতা",
  phone: "01234567897",
  phoneRaw: "01234567897",
  whatsapp: "01882806631",
  whatsappRaw: "8801882806631",
  email: "noortraders@gmail.com",
  address: "১২৯/১৩০, মিডঃ হকার্স মার্কেট, সদরঘাট, ঢাকা-১১০০।",
  marketLocation: "মিডঃ হকার্স মার্কেট, সদরঘাট, ঢাকা-১১০০",
  openingHours: "শনিবার - বৃহস্পতিবার: সকাল ৯:০০ - রাত ৯:০০ (শুক্রবার কুরিয়ার বুকিং চালু)",
  announcement: "🔥 মেসার্স নূর ট্রেডার্স — শার্ট, প্যান্ট, ফ্রক ও থ্রি-পিছ এর নতুন পাইকারি লট এসেছে! সারা দেশে কুরিয়ারে ডেলিভারি দেওয়া হচ্ছে।",
  moqDefault: "১ ডজন / ১ বান্ডিল",
  logoText: "NOOR TRADERS",
  adminPassword: "admin",
  modPassword: "mod",
  adminUsers: initialAdminUsers,
  siteTexts: defaultSiteTexts
};

export const initialCategories: Category[] = [
  {
    id: "cat-shirts",
    name: "শার্ট",
    slug: "shirt",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=600&q=80",
    description: "এক্সপোর্ট ফরমাল শার্ট, অক্সফোর্ড কটন ক্যাজুয়াল শার্ট ও প্রিন্টেড শার্টের পাইকারি বান্ডিল।",
    active: true,
  },
  {
    id: "cat-pants",
    name: "প্যান্ট",
    slug: "pant",
    image: "https://images.unsplash.com/photo-1542272604-780c96856592?auto=format&fit=crop&w=600&q=80",
    description: "প্রিমিয়াম স্ট্রেচেবল ডেনিম জিন্স, টুইল গ্যাবার্ডিন ও ক্যাজুয়াল ট্রাউজার পাইকারি লট।",
    active: true,
  },
  {
    id: "cat-frock",
    name: "ফ্রক",
    slug: "frock",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80",
    description: "সুতি, লিলেন, নেট, চন্দ্রি ও ফ্যান্সি পার্টি ফ্রক পাইকারি বান্ডিল।",
    active: true,
  },
  {
    id: "cat-three-piece",
    name: "থ্রি-পিছ",
    slug: "three-piece",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=600&q=80",
    description: "সুতি বাটিক, পাকিস্তানি লন স্টাইল, বুটিক ও জর্জেট এমব্রয়ডারি থ্রি-পিছ।",
    active: true,
  },
  {
    id: "cat-garments",
    name: "গার্মেন্টস এর পোশাক",
    slug: "garments-wear",
    image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=600&q=80",
    description: "এক্সপোর্ট কোয়ালিটি পোলো টি-শার্ট, গোল গলা টি-শার্ট, ২ পিস ও বেবি কম্বো সেট।",
    active: true,
  }
];

export const initialProducts: Product[] = [
  // --- 1. ফ্রক (Frock) ---
  {
    id: "p-fk-101",
    productCode: "FK-101",
    name: "প্রিমিয়াম সুতি ডিজাইনার ফ্যান্সি ফ্রক লট",
    categoryId: "cat-frock",
    category: "ফ্রক",
    categorySlug: "frock",
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=800&q=80"
    ],
    primaryImage: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80",
    sizes: ["28-32", "30-40"],
    sizeType: "পাকা",
    stockType: "Dozen",
    colors: ["গোলাপী", "নীল", "হলুদ"],
    fabricType: ["সুতি"],
    fabric: "১০০% পিওর সুতি",
    sleeveType: "ফুল হাতা",
    isNoorOriginal: true,
    description: "আকর্ষণীয় প্রিন্ট ও নিখুঁত সেলাইয়ের সুতি ফ্রক। দোকান ও শোরুমের জন্য সর্বাধিক বিক্রিত রানিং আইটেম। পাকা সাইজ ও ১ ডজন বান্ডিল প্যাক।",
    minimumOrderQuantity: "১ ডজন (১২ পিস)",
    priceNote: "পাইকারি রেট জানতে হোয়াটসঅ্যাপ করুন",
    featured: true,
    newCollection: true,
    published: true,
    createdAt: "2026-08-15T10:00:00Z",
    updatedAt: "2026-08-17T10:00:00Z"
  },
  {
    id: "p-fk-102",
    productCode: "FK-102",
    name: "নেট / পার্টি ড্রেস গর্জিয়াস ফ্লেয়ার ফ্রক",
    categoryId: "cat-frock",
    category: "ফ্রক",
    categorySlug: "frock",
    images: [
      "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80"
    ],
    primaryImage: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=800&q=80",
    sizes: ["22-26", "28-32", "28-38"],
    sizeType: "পাকা",
    stockType: "Dozen",
    colors: ["লাল", "সাদা", "গোলাপী"],
    fabricType: ["নেট / পার্টি ড্রেস", "চন্দ্রি"],
    fabric: "নেট ও চন্দ্রি পার্টি ফেব্রিক",
    sleeveType: "মেক্সি হাতা",
    isNoorOriginal: false,
    description: "উৎসব ও পার্টির জন্য স্পেশাল ডাবল লেয়ার নেট ফ্রক। সফট ইনার আস্তরণযুক্ত ও বাচ্চাদের জন্য আরামদায়ক।",
    minimumOrderQuantity: "১ ডজন",
    priceNote: "পাইকারি ডজন রেট (BDT)",
    featured: true,
    newCollection: true,
    published: true,
    createdAt: "2026-08-14T10:00:00Z",
    updatedAt: "2026-08-16T10:00:00Z"
  },
  {
    id: "p-fk-103",
    productCode: "FK-103",
    name: "লিলেন প্রিন্টেড ক্যাজুয়াল সামার ফ্রক",
    categoryId: "cat-frock",
    category: "ফ্রক",
    categorySlug: "frock",
    images: [
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=800&q=80"
    ],
    primaryImage: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=800&q=80",
    sizes: ["16-20", "22-26"],
    sizeType: "কাঁচা",
    stockType: "Piece",
    colors: ["হালকা", "প্রিন্ট কাপড়", "নীল"],
    fabricType: ["লিলেন", "3D"],
    fabric: "প্রিমিয়াম সফট লিলেন",
    sleeveType: "হাতাবিহীন",
    isNoorOriginal: true,
    description: "হালকা ও আকর্ষণীয় ৩ডি প্রিন্ট লিলেন ফ্রক। গরমের সিজনের জন্য বেস্ট সেলিং প্রোডাক্ট।",
    minimumOrderQuantity: "১২ পিস",
    priceNote: "ফ্যাক্টরি ডিরেক্ট রেট",
    featured: false,
    newCollection: true,
    published: true,
    createdAt: "2026-08-13T10:00:00Z",
    updatedAt: "2026-08-16T10:00:00Z"
  },
  {
    id: "p-fk-104",
    productCode: "FK-104",
    name: "চন্দ্রি সিল্ক উৎসব ফ্রক ও কোটি সেট",
    categoryId: "cat-frock",
    category: "ফ্রক",
    categorySlug: "frock",
    images: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80"
    ],
    primaryImage: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80",
    sizes: ["26-30", "32-36"],
    sizeType: "পাকা",
    stockType: "Dozen",
    colors: ["মেরুন", "গোল্ডেন", "রয়েল ব্লু"],
    fabricType: ["চন্দ্রি", "সিল্ক"],
    fabric: "প্রিমিয়াম চন্দ্রি সিল্ক ও গর্জিয়াস জরি কোটি",
    sleeveType: "মেক্সি হাতা",
    isNoorOriginal: true,
    description: "ঈদ ও উৎসব স্পেশাল গর্জিয়াস ফ্রক উইথ কোটি সেট। উন্নত সুইং ও পাইকারি বান্ডিল প্যাকেজিং।",
    minimumOrderQuantity: "১ ডজন",
    priceNote: "পাইকারি বান্ডিল রেট",
    featured: true,
    newCollection: true,
    published: true,
    createdAt: "2026-08-16T10:00:00Z",
    updatedAt: "2026-08-17T10:00:00Z"
  },

  // --- 2. ২ পিস (Two-Piece) ---
  {
    id: "p-tp-201",
    productCode: "TP-201",
    name: "পিওর কটন প্রিন্টেড ২ পিস বুটিক সেট",
    categoryId: "cat-two-piece",
    category: "২ পিস",
    categorySlug: "two-piece",
    images: [
      "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=800&q=80"
    ],
    primaryImage: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=800&q=80",
    sizes: ["38-42", "42-46"],
    sizeType: "পাকা",
    stockType: "Dozen",
    colors: ["কালো", "খয়েরী", "সাদা"],
    fabricType: ["সুতি"],
    fabric: "১০০% আরামদায়ক সুতি কাপড়",
    sleeveType: "ফুল হাতা",
    isNoorOriginal: true,
    description: "রেডিমেড ২ পিস কামিজ ও পায়জামা সেট। নিখুঁত সেলাই ও আরামদায়ক কাটিং। বুটিক ও খুচরা দোকানে দ্রুত বিক্রয়যোগ্য।",
    minimumOrderQuantity: "১ ডজন",
    priceNote: "পাইকারি রেটের জন্য যোগাযোগ করুন",
    featured: true,
    newCollection: true,
    published: true,
    createdAt: "2026-08-16T10:00:00Z",
    updatedAt: "2026-08-17T10:00:00Z"
  },
  {
    id: "p-tp-202",
    productCode: "TP-202",
    name: "লিলেন এমব্রয়ডারি ২ পিস পার্টি সেট",
    categoryId: "cat-two-piece",
    category: "২ পিস",
    categorySlug: "two-piece",
    images: [
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80"
    ],
    primaryImage: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
    sizes: ["30-40", "38-42"],
    sizeType: "পাকা",
    stockType: "Piece",
    colors: ["গোলাপী", "নীল", "লাল"],
    fabricType: ["লিলেন"],
    fabric: "প্রিমিয়াম সফট লিলেন",
    sleeveType: "মেক্সি হাতা",
    isNoorOriginal: false,
    description: "হাতে করা কারুকাজ ও উন্নত লিলেন কাপড়ের ২ পিস ড্রেস। নিখুঁত বাটন ও গলার ফিনিশিং।",
    minimumOrderQuantity: "৬ পিস লট",
    priceNote: "পাইকারি রেট BDT",
    featured: false,
    newCollection: true,
    published: true,
    createdAt: "2026-08-12T10:00:00Z",
    updatedAt: "2026-08-15T10:00:00Z"
  },
  {
    id: "p-tp-203",
    productCode: "TP-203",
    name: "জয়পুরি সুতি বাটিক ২ পিস কামিজ-পায়জামা",
    categoryId: "cat-two-piece",
    category: "২ পিস",
    categorySlug: "two-piece",
    images: [
      "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=800&q=80"
    ],
    primaryImage: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=800&q=80",
    sizes: ["38", "40", "42", "44"],
    sizeType: "পাকা",
    stockType: "Dozen",
    colors: ["নেভি ব্লু", "জলপাই", "মাস্টার্ড"],
    fabricType: ["সুতি"],
    fabric: "১০০% কটন জয়পুরি বাটিক প্রিন্ট",
    sleeveType: "ফুল হাতা",
    isNoorOriginal: true,
    description: "রং ১০০% পাকা গ্যারান্টিযুক্ত জয়পুরি কটন ২ পিস বান্ডিল। গরমের সেরা বুটিক আইটেম।",
    minimumOrderQuantity: "১ ডজন",
    priceNote: "ফ্যাক্টরি পাইকারি রেট",
    featured: true,
    newCollection: true,
    published: true,
    createdAt: "2026-08-15T10:00:00Z",
    updatedAt: "2026-08-17T10:00:00Z"
  },

  // --- 3. পাঞ্জাবি ও কাবলি (Panjabi & Kabli) ---
  {
    id: "p-pj-301",
    productCode: "PJ-301",
    name: "এক্সক্লুসিভ সেমি-লং ডিজিটাল প্রিন্ট কটন পাঞ্জাবি লট",
    categoryId: "cat-panjabi",
    category: "পাঞ্জাবি ও কাবলি",
    categorySlug: "panjabi-kabli",
    images: [
      "https://images.unsplash.com/photo-1627885408803-f7253569550e?auto=format&fit=crop&w=800&q=80"
    ],
    primaryImage: "https://images.unsplash.com/photo-1627885408803-f7253569550e?auto=format&fit=crop&w=800&q=80",
    sizes: ["38", "40", "42", "44"],
    sizeType: "পাকা",
    stockType: "Dozen",
    colors: ["অ্যাশ", "অফ হোয়াইট", "নেভি ব্লু", "কালো"],
    fabricType: ["১০০% সুতি", "ডিজিটাল প্রিন্ট"],
    fabric: "প্রিমিয়াম ফাইন কটন ও নিখুঁত কলার ফিনিশিং",
    sleeveType: "ফুল হাতা",
    isNoorOriginal: true,
    description: "ঈদ ও সিজনাল উৎসবের জন্য ডিজিটাল প্রিন্ট ডিজাইনার পাঞ্জাবি। মেটাল বাটন ও আধুনিক ফিটিং। পাইকারি ডজন প্যাক।",
    minimumOrderQuantity: "১ ডজন (১২ পিস)",
    priceNote: "পাইকারি ডজন দর",
    featured: true,
    newCollection: true,
    published: true,
    createdAt: "2026-08-16T10:00:00Z",
    updatedAt: "2026-08-17T10:00:00Z"
  },
  {
    id: "p-pj-302",
    productCode: "PJ-302",
    name: "প্রিমিয়াম কাবলি সেট উইথ কটি",
    categoryId: "cat-panjabi",
    category: "পাঞ্জাবি ও কাবলি",
    categorySlug: "panjabi-kabli",
    images: [
      "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=800&q=80"
    ],
    primaryImage: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=800&q=80",
    sizes: ["38", "40", "42", "44"],
    sizeType: "পাকা",
    stockType: "Piece",
    colors: ["কালো", "রয়েল ব্লু", "মেরুন", "সাদা"],
    fabricType: ["সিল্ক ও পলিয়েস্টার ব্লেন্ড"],
    fabric: "উন্নত টুইল ফেব্রিক ও গর্জিয়াস এমব্রয়ডারি কোটি",
    sleeveType: "ফুল হাতা",
    isNoorOriginal: true,
    description: "ক্লাসিক টু-পিস কাবলি সুট উইথ ম্যাচিং কোটি। বুটিক ও শো-রুমের হট সেলিং আইটেম।",
    minimumOrderQuantity: "৬ পিস লট",
    priceNote: "পাইকারি স্পেশাল রেট",
    featured: true,
    newCollection: true,
    published: true,
    createdAt: "2026-08-15T10:00:00Z",
    updatedAt: "2026-08-17T10:00:00Z"
  },
  {
    id: "p-pj-303",
    productCode: "PJ-303",
    name: "জ্যাকার্ড উইভিং ঈদের স্পেশাল পাঞ্জাবি বান্ডিল",
    categoryId: "cat-panjabi",
    category: "পাঞ্জাবি ও কাবলি",
    categorySlug: "panjabi-kabli",
    images: [
      "https://images.unsplash.com/photo-1627885408803-f7253569550e?auto=format&fit=crop&w=800&q=80"
    ],
    primaryImage: "https://images.unsplash.com/photo-1627885408803-f7253569550e?auto=format&fit=crop&w=800&q=80",
    sizes: ["40", "42", "44"],
    sizeType: "পাকা",
    stockType: "Dozen",
    colors: ["গোল্ডেন", "সাদা", "পেস্ট"],
    fabricType: ["জ্যাকার্ড কটন"],
    fabric: "হাই কোয়ালিটি জ্যাকার্ড উইভিং কটন",
    sleeveType: "ফুল হাতা",
    isNoorOriginal: false,
    description: "উন্নত বুনন ও প্রিমিয়াম কাপড়ের পাঞ্জাবি। প্রতিটি বান্ডিলে সাইজ রেশিও অনুযায়ী সাজানো।",
    minimumOrderQuantity: "১ ডজন",
    priceNote: "পাইকারি রেটের জন্য হোয়াটসঅ্যাপ করুন",
    featured: false,
    newCollection: true,
    published: true,
    createdAt: "2026-08-14T10:00:00Z",
    updatedAt: "2026-08-16T10:00:00Z"
  },

  // --- 4. শার্ট ও টি-শার্ট (Shirts & T-Shirts) ---
  {
    id: "p-sh-401",
    productCode: "SH-401",
    name: "অক্সফোর্ড ১০০% কটন ক্যাজুয়াল ও ফরমাল শার্ট",
    categoryId: "cat-shirts",
    category: "শার্ট ও টি-শার্ট",
    categorySlug: "shirts-tshirts",
    images: [
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80"
    ],
    primaryImage: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=800&q=80",
    sizes: ["M", "L", "XL", "XXL"],
    sizeType: "পাকা",
    stockType: "Dozen",
    colors: ["স্কাই ব্লু", "সাদা", "নেভি ব্লু", "অলিভ"],
    fabricType: ["অক্সফোর্ড কটন"],
    fabric: "১০০% প্রিমিয়াম কম্বড অক্সফোর্ড সুতি",
    sleeveType: "ফুল হাতা",
    isNoorOriginal: true,
    description: "এক্সপোর্ট কোয়ালিটি সুইং ও ব্র্যান্ডেড ফিনিশিং। পাকা সাইজ M-XXL রেশিও প্যাক।",
    minimumOrderQuantity: "১ ডজন (১২ পিস)",
    priceNote: "ফ্যাক্টরি ডিরেক্ট পাইকারি রেট",
    featured: true,
    newCollection: true,
    published: true,
    createdAt: "2026-08-15T10:00:00Z",
    updatedAt: "2026-08-17T10:00:00Z"
  },
  {
    id: "p-sh-402",
    productCode: "SH-402",
    name: "এক্সপোর্ট কোয়ালিটি পিকে কটন পোলো টি-শার্ট লট",
    categoryId: "cat-shirts",
    category: "শার্ট ও টি-শার্ট",
    categorySlug: "shirts-tshirts",
    images: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80"
    ],
    primaryImage: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80",
    sizes: ["M", "L", "XL"],
    sizeType: "পাকা",
    stockType: "Dozen",
    colors: ["কালো", "মেরুন", "রয়েল ব্লু", "সাদা"],
    fabricType: ["২২০ GSM পিকে কটন"],
    fabric: "২২০ জিএসএম হেভি পিকে লাকোস্ট ফেব্রিক",
    sleeveType: "হাফ হাতা",
    isNoorOriginal: false,
    description: "কালার ১০০% গ্যারান্টি, প্রিমিয়াম কলার ও কাফ রিব। দোকানের জন্য রানিং পাইকারি আইটেম।",
    minimumOrderQuantity: "১ ডজন",
    priceNote: "ডজন রেট (BDT)",
    featured: true,
    newCollection: false,
    published: true,
    createdAt: "2026-08-13T10:00:00Z",
    updatedAt: "2026-08-16T10:00:00Z"
  },
  {
    id: "p-sh-403",
    productCode: "SH-403",
    name: "ড্রপ শোল্ডার ওভারসাইজড প্রিন্টেড টি-শার্ট",
    categoryId: "cat-shirts",
    category: "শার্ট ও টি-শার্ট",
    categorySlug: "shirts-tshirts",
    images: [
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=800&q=80"
    ],
    primaryImage: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=800&q=80",
    sizes: ["M", "L", "XL"],
    sizeType: "পাকা",
    stockType: "Dozen",
    colors: ["ব্ল্যাক", "অ্যাশ", "বটল গ্রিন"],
    fabricType: ["১৮০ GSM সুতি"],
    fabric: "১৮০ জিএসএম ১০০% কম্বড কটন",
    sleeveType: "হাফ হাতা",
    isNoorOriginal: true,
    description: "তরুণদের ট্রেন্ডি ওভারসাইজড ড্রপ শোল্ডার টি-শার্ট। হাই কোয়ালিটি রাবার ও স্ক্রিন প্রিন্ট।",
    minimumOrderQuantity: "১ ডজন",
    priceNote: "ফ্যাক্টরি পাইকারি রেট",
    featured: false,
    newCollection: true,
    published: true,
    createdAt: "2026-08-14T10:00:00Z",
    updatedAt: "2026-08-17T10:00:00Z"
  },

  // --- 5. থ্রি-পিস ও কুর্তি (Three-Piece & Kurtis) ---
  {
    id: "p-th-501",
    productCode: "TH-501",
    name: "আনস্টিচড প্রিমিয়াম বুটিক সুতি থ্রি-পিস লট",
    categoryId: "cat-three-piece",
    category: "থ্রি-পিস ও কুর্তি",
    categorySlug: "three-piece-kurti",
    images: [
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=800&q=80"
    ],
    primaryImage: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80",
    sizes: ["Free Size (Unstitched)"],
    sizeType: "পাকা",
    stockType: "Piece",
    colors: ["গোলাপী", "হলুদ", "ফিরোজা", "ল্যাভেন্ডার"],
    fabricType: ["পিওর সুতি", "শিফন ওড়না"],
    fabric: "কামিজ ও সালোয়ার পিওর সুতি এবং ৫ হাত সফট শিফন ওড়না",
    sleeveType: "ফুল হাতা",
    isNoorOriginal: true,
    description: "বুটিক ও কাপড়ের দোকানের জন্য প্রিমিয়াম প্রিন্ট ও এমব্রয়ডারি থ্রি-পিস বান্ডিল।",
    minimumOrderQuantity: "৬ পিস লট",
    priceNote: "পাইকারি লট রেট",
    featured: true,
    newCollection: true,
    published: true,
    createdAt: "2026-08-15T10:00:00Z",
    updatedAt: "2026-08-17T10:00:00Z"
  },
  {
    id: "p-th-502",
    productCode: "TH-502",
    name: "সফট জর্জেট সিকোয়েন্স এমব্রয়ডারি পার্টি থ্রি-পিস",
    categoryId: "cat-three-piece",
    category: "থ্রি-পিস ও কুর্তি",
    categorySlug: "three-piece-kurti",
    images: [
      "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=800&q=80"
    ],
    primaryImage: "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=800&q=80",
    sizes: ["Free Size"],
    sizeType: "পাকা",
    stockType: "Piece",
    colors: ["মেরুন", "নেভি ব্লু", "ডার্ক গ্রিন"],
    fabricType: ["ওয়েটলেস জর্জেট"],
    fabric: "ওয়েটলেস জর্জেট উইথ ফুল সিকোয়েন্স কারুকাজ",
    sleeveType: "ফুল হাতা",
    isNoorOriginal: false,
    description: "ওয়েডিং ও পার্টি কালেকশন গর্জিয়াস রেডি/আনস্টিচড থ্রি-পিস।",
    minimumOrderQuantity: "৪ পিস লট",
    priceNote: "পাইকারি স্পেশাল দর",
    featured: true,
    newCollection: true,
    published: true,
    createdAt: "2026-08-14T10:00:00Z",
    updatedAt: "2026-08-16T10:00:00Z"
  },

  // --- 6. বাচ্চাদের পোশাক (Kids Wear) ---
  {
    id: "p-kd-601",
    productCode: "KD-601",
    name: "বেবি বয় সুতি শার্ট ও ডেনিম হাফ প্যান্ট সেট",
    categoryId: "cat-kids",
    category: "বাচ্চাদের পোশাক",
    categorySlug: "kids-wear",
    images: [
      "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=800&q=80"
    ],
    primaryImage: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=800&q=80",
    sizes: ["1-2 Years", "2-3 Years", "4-5 Years"],
    sizeType: "পাকা",
    stockType: "Dozen",
    colors: ["হলুদ-নীল", "সাদা-ডেনিম", "লাল-কালো"],
    fabricType: ["১০০% সুতি ও সফট ডেনিম"],
    fabric: "শিশুদের ত্বকের জন্য ১০০% নরম সুতি ও ইলাস্টিক ডেনিম",
    sleeveType: "হাফ হাতা",
    isNoorOriginal: true,
    description: "বাচ্চাদের ২ পিস কম্বো সেট। আরামদায়ক কাটিং ও রঙিন প্রিন্ট।",
    minimumOrderQuantity: "১ ডজন (১২ সেট)",
    priceNote: "ফ্যাক্টরি বান্ডিল দর",
    featured: true,
    newCollection: true,
    published: true,
    createdAt: "2026-08-15T10:00:00Z",
    updatedAt: "2026-08-17T10:00:00Z"
  },

  // --- 7. প্যান্ট ও ট্রাউজার (Pants & Trousers) ---
  {
    id: "p-pn-701",
    productCode: "PN-701",
    name: "প্রিমিয়াম স্ট্রেচেবল এক্সপোর্ট ডেনিম জিন্স প্যান্ট",
    categoryId: "cat-pants",
    category: "প্যান্ট ও ট্রাউজার",
    categorySlug: "pants-trousers",
    images: [
      "https://images.unsplash.com/photo-1542272604-780c96856592?auto=format&fit=crop&w=800&q=80"
    ],
    primaryImage: "https://images.unsplash.com/photo-1542272604-780c96856592?auto=format&fit=crop&w=800&q=80",
    sizes: ["30", "32", "34", "36"],
    sizeType: "পাকা",
    stockType: "Dozen",
    colors: ["ডার্ক ব্লু", "লাইটস ব্লু", "ব্ল্যাক ওয়াশ"],
    fabricType: ["স্ট্রেচ ডেনিম"],
    fabric: "১১.৫ আউন্স স্ট্রেচেবল এক্সপোর্ট ডেনিম",
    sleeveType: "ফুল হাতা",
    isNoorOriginal: true,
    description: "টেকসই ওয়াশ ও নিখুঁত ফিটিংয়ের জিন্স প্যান্ট। প্রতিটি বান্ডিলে ৪টি সাইজ রেশিও সহ ১২ পিস লট।",
    minimumOrderQuantity: "১ ডজন (১২ পিস)",
    priceNote: "পাইকারি ডজন রেট",
    featured: true,
    newCollection: true,
    published: true,
    createdAt: "2026-08-16T10:00:00Z",
    updatedAt: "2026-08-17T10:00:00Z"
  },
  {
    id: "p-pn-702",
    productCode: "PN-702",
    name: "টুইল গ্যাবার্ডিন ক্যাজুয়াল স্লিম ফিট প্যান্ট",
    categoryId: "cat-pants",
    category: "প্যান্ট ও ট্রাউজার",
    categorySlug: "pants-trousers",
    images: [
      "https://images.unsplash.com/photo-1627885408803-f7253569550e?auto=format&fit=crop&w=800&q=80"
    ],
    primaryImage: "https://images.unsplash.com/photo-1627885408803-f7253569550e?auto=format&fit=crop&w=800&q=80",
    sizes: ["30", "32", "34", "36", "38"],
    sizeType: "পাকা",
    stockType: "Dozen",
    colors: ["খাকি", "কালো", "নেভি", "অলিভ"],
    fabricType: ["টুইল গ্যাবার্ডিন"],
    fabric: "১০০% প্রিমিয়াম সুতি টুইল ফেব্রিক",
    sleeveType: "ফুল হাতা",
    isNoorOriginal: false,
    description: "অফিস ও ক্যাজুয়াল ব্যবহারের জন্য আরামদায়ক গ্যাবার্ডিন প্যান্ট। রঙ ও সেলাইয়ের শতভাগ নিশ্চয়তা।",
    minimumOrderQuantity: "১ ডজন",
    priceNote: "ফ্যাক্টরি ডিরেক্ট রেট",
    featured: false,
    newCollection: true,
    published: true,
    createdAt: "2026-08-14T10:00:00Z",
    updatedAt: "2026-08-16T10:00:00Z"
  },

  // --- 8. অন্যান্য ও এক্সক্লুসিভ (Other) ---
  {
    id: "p-ot-901",
    productCode: "OT-901",
    name: "দুবাই চেরি ফেব্রিক এক্সক্লুসিভ বোরকা ও আবায়া লট",
    categoryId: "cat-other",
    category: "অন্যান্য ও এক্সক্লুসিভ",
    categorySlug: "other",
    images: [
      "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1609357605129-26f69add5d6e?auto=format&fit=crop&w=800&q=80"
    ],
    primaryImage: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?auto=format&fit=crop&w=800&q=80",
    sizes: ["52", "54", "56"],
    sizeType: "পাকা",
    stockType: "Piece",
    colors: ["কালো", "কফি", "মেরুন"],
    fabricType: ["দুবাই চেরি জর্জেট"],
    fabric: "প্রিমিয়াম সফট দুবাই চেরি কাপড় ও মেটাল স্টোন কারুকাজ",
    sleeveType: "ফুল হাতা",
    isNoorOriginal: true,
    description: "মার্জিত ও আকর্ষণীয় ডিজাইনের বোরকা ও আবায়া পাইকারি লট। বুটিক শপ ও শো-রুমের জন্য প্রস্তুত।",
    minimumOrderQuantity: "৬ পিস লট",
    priceNote: "পাইকারি স্পেশাল রেট",
    featured: true,
    newCollection: true,
    published: true,
    createdAt: "2026-08-16T10:00:00Z",
    updatedAt: "2026-08-17T10:00:00Z"
  }
];
