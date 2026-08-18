import React, { useState } from 'react';
import {
  ChevronRight,
  MessageCircle,
  Phone,
  Tag,
  Copy,
  Check,
  Sparkles,
  Layers,
  ShieldCheck,
  Truck,
  ArrowLeft,
  Maximize2,
  X,
  Share2,
  PackageCheck,
  Store,
  Scissors
} from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';
import { ProductCard } from '../common/ProductCard';
import { createWhatsAppLink, createProductInquiryMessage } from '../../utils/whatsapp';

interface ProductDetailsPageProps {
  code: string;
}

export const ProductDetailsPage: React.FC<ProductDetailsPageProps> = ({ code }) => {
  const { products, getProductByCode, navigateTo, settings } = useCatalog();
  const product = getProductByCode(code);

  const [selectedImageIndex, setSelectedImageIndex] = useState<number>(0);
  const [isZoomOpen, setIsZoomOpen] = useState<boolean>(false);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);
  const [copiedShare, setCopiedShare] = useState<boolean>(false);

  if (!product) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 p-8 sm:p-12 text-center max-w-md mx-auto my-12">
        <Tag className="w-12 h-12 text-slate-300 mx-auto mb-3" />
        <h2 className="font-heading font-bold text-lg text-slate-900">
          পণ্যটি পাওয়া যায়নি
        </h2>
        <p className="text-xs text-slate-500 mt-1 mb-5">
          "{code}" কোডের প্রোডাক্টটি বর্তমানে ক্যাটালগে নেই বা স্টক শেষ হয়েছে।
        </p>
        <button
          onClick={() => navigateTo({ type: 'all-products' })}
          className="px-5 py-2.5 bg-[#FF5000] hover:bg-[#E62E04] text-white text-xs font-bold rounded-xl"
        >
          পাইকারি ক্যাটালগে ফিরে যান
        </button>
      </div>
    );
  }

  const rawImages = product.images && product.images.length > 0
    ? product.images
    : (product.primaryImage ? [product.primaryImage] : ['https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80']);

  // Ensure primary image is first if not already
  const images = product.primaryImage && rawImages.includes(product.primaryImage)
    ? [product.primaryImage, ...rawImages.filter(img => img !== product.primaryImage)]
    : rawImages;

  const currentImage = images[selectedImageIndex] || images[0];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(product.productCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleShare = () => {
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({
        title: `${product.productCode} - ${product.name}`,
        text: `পাইকারি পোশাক লট: ${product.name} (কোড: ${product.productCode})`,
        url,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(url);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2000);
    }
  };

  const handleWhatsAppInquiry = () => {
    const msg = createProductInquiryMessage(
      product.productCode,
      product.name,
      settings.businessName
    );
    const link = createWhatsAppLink(settings.whatsappRaw || settings.whatsapp, msg);
    window.open(link, '_blank');
  };

  // Related products from the same category
  const relatedProducts = products
    .filter(p => p.published && p.id !== product.id && p.categorySlug === product.categorySlug)
    .slice(0, 4);

  return (
    <div className="space-y-6 sm:space-y-8 pb-16">
      
      {/* Breadcrumb Navigation */}
      <div className="px-2 sm:px-0 flex items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-1.5 truncate">
          <button onClick={() => navigateTo({ type: 'home' })} className="hover:text-[#FF5000]">হোম</button>
          <ChevronRight className="w-3.5 h-3.5" />
          <button onClick={() => navigateTo({ type: 'category', slug: product.categorySlug })} className="hover:text-[#FF5000] truncate">
            {product.category}
          </button>
          <ChevronRight className="w-3.5 h-3.5" />
          <span className="text-slate-900 font-bold truncate">{product.productCode}</span>
        </div>
        <button
          onClick={() => navigateTo({ type: 'all-products' })}
          className="text-xs font-bold text-[#FF5000] hover:underline flex items-center gap-1 shrink-0"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>ক্যাটালগে ফিরুন</span>
        </button>
      </div>

      {/* Main Product Showcase Section (ChinaOnlineBD Product View) */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-3.5 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
        
        {/* Left Column: Image Gallery (5 cols on desktop) */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          {/* Main Large Image Container */}
          <div className="relative aspect-[4/5] bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 group shadow-xs">
            <img
              src={currentImage}
              alt={product.name}
              className="w-full h-full object-cover object-top select-none transition-transform duration-300"
            />

            {/* Top Badges */}
            <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
              <span className="inline-flex items-center gap-1 bg-black/85 text-white text-xs font-bold px-2.5 py-1 rounded-md shadow-md tracking-wide">
                <Tag className="w-3.5 h-3.5 text-yellow-400" />
                {product.productCode}
              </span>
              
              {product.isNoorOriginal && (
                <span className="inline-flex items-center gap-1 bg-amber-500 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-md">
                  <Sparkles className="w-3 h-3" />
                  Noor Originals
                </span>
              )}

              {product.newCollection && !product.isNoorOriginal && (
                <span className="inline-flex items-center gap-1 bg-[#FF5000] text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-md">
                  <Sparkles className="w-3 h-3" />
                  নতুন কালেকশন
                </span>
              )}
            </div>

            {/* Zoom / Fullscreen Button */}
            <button
              id="btn-zoom-image"
              type="button"
              onClick={() => setIsZoomOpen(true)}
              className="absolute top-3 right-3 p-2 rounded-xl bg-black/60 hover:bg-black/80 text-white backdrop-blur-xs transition-transform active:scale-90"
              title="বড় করে দেখুন"
            >
              <Maximize2 className="w-4 h-4" />
            </button>

            {/* Quick Share */}
            <button
              id="btn-share-product"
              type="button"
              onClick={handleShare}
              className="absolute bottom-3 right-3 p-2 rounded-xl bg-white/90 hover:bg-white text-slate-800 shadow-md backdrop-blur-xs transition-transform active:scale-90"
              title="শেয়ার করুন"
            >
              {copiedShare ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
            </button>
          </div>

          {/* Thumbnails Gallery Slider / Grid */}
          {images.length > 1 && (
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
              {images.map((img, idx) => (
                <button
                  key={`thumb-${idx}`}
                  type="button"
                  onClick={() => setSelectedImageIndex(idx)}
                  className={`relative w-16 h-20 sm:w-20 sm:h-24 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                    selectedImageIndex === idx
                      ? 'border-[#FF5000] ring-2 ring-orange-500/30 scale-105'
                      : 'border-slate-200 opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover object-top"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Product Specs & Direct Inquiry (7 cols on desktop) */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            
            {/* Category & Product Code Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#FF5000] bg-orange-50 px-2.5 py-1 rounded-md">
                  {product.category}
                </span>
                {product.isNoorOriginal && (
                  <span className="text-xs font-bold bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 rounded-md flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-amber-600" />
                    Noor Originals
                  </span>
                )}
                <span className="text-xs text-slate-400 font-medium">•</span>
                <span className="text-xs text-emerald-600 font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                  পাইকারি স্টক প্রস্তুত
                </span>
              </div>

              {/* Copyable Code */}
              <button
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
                title="প্রোডাক্ট কোড কপি করুন"
              >
                <Tag className="w-3 h-3 text-slate-500" />
                <span>কোড: {product.productCode}</span>
                {copiedCode ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3 text-slate-400" />}
              </button>
            </div>

            {/* Product Title */}
            <h1 className="font-heading text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 leading-tight">
              {product.name}
            </h1>

            {/* Wholesale Pricing Note Card (ChinaOnlineBD Style) */}
            <div className="bg-gradient-to-r from-slate-950 to-slate-900 text-white rounded-2xl p-4 sm:p-5 shadow-sm space-y-2 border border-orange-950/50">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-yellow-400 flex items-center gap-1.5">
                  <PackageCheck className="w-4 h-4" />
                  ফ্যাক্টরি পাইকারি রেট (BDT)
                </span>
                <span className="text-[11px] bg-orange-500/20 text-orange-300 border border-orange-500/30 px-2 py-0.5 rounded font-bold">
                  স্টক ইউনিট: {product.stockType || 'Dozen'}
                </span>
              </div>
              <p className="text-sm sm:text-base text-white leading-relaxed font-bold">
                {product.priceNote || 'ফ্যাক্টরি পাইকারি মূল্য জানতে হোয়াটসঅ্যাপে নক করুন। আপনার দোকানের নাম ও কোয়ান্টিটি পাঠান।'}
              </p>
              <div className="pt-1 flex flex-wrap items-center gap-4 text-xs text-orange-200 font-bold">
                <div className="flex items-center gap-1.5">
                  <Layers className="w-4 h-4 shrink-0 text-yellow-400" />
                  <span>সর্বনিম্ন অর্ডার (MOQ): {product.minimumOrderQuantity || settings.moqDefault}</span>
                </div>
                {product.sizeType && (
                  <div className="flex items-center gap-1.5 bg-white/10 px-2 py-0.5 rounded">
                    <Scissors className="w-3.5 h-3.5 text-amber-300" />
                    <span>সাইজ টাইপ: {product.sizeType}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Fabric Specification */}
            {(product.fabric || (product.fabricType && product.fabricType.length > 0)) && (
              <div className="p-3.5 bg-orange-50/50 rounded-xl border border-orange-100">
                <span className="text-[10px] uppercase font-bold text-[#FF5000] tracking-wider block mb-1">
                  ফেব্রিক / কাপড়ের ধরন
                </span>
                <p className="text-xs sm:text-sm text-slate-800 font-bold leading-relaxed">
                  {product.fabric || product.fabricType?.join(', ')}
                </p>
              </div>
            )}

            {/* Sleeve Type (হাতা) */}
            {product.sleeveType && (
              <div className="flex items-center gap-2 text-xs">
                <span className="font-bold text-slate-500">হাতার ধরন:</span>
                <span className="px-2.5 py-1 bg-slate-100 text-slate-800 font-bold rounded-md border border-slate-200">
                  {product.sleeveType}
                </span>
              </div>
            )}

            {/* Available Colors */}
            {product.colors && product.colors.length > 0 && (
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-2">
                  উপলব্ধ কালার ভ্যারিয়েন্ট ({product.colors.length}টি):
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {product.colors.map((color, i) => (
                    <span
                      key={`color-${i}`}
                      className="px-3 py-1 bg-white border border-slate-300 text-slate-800 text-xs font-semibold rounded-lg shadow-2xs"
                    >
                      {color}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Available Sizes */}
            {product.sizes && product.sizes.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    বান্ডিলের সাইজসমূহ:
                  </span>
                  {product.sizeType && (
                    <span className="text-[11px] text-[#FF5000] font-bold">
                      ({product.sizeType} সাইজ)
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {product.sizes.map((size, i) => (
                    <span
                      key={`size-${i}`}
                      className="px-3 py-1 bg-slate-100 text-slate-900 border border-slate-200 text-xs font-bold rounded-lg"
                    >
                      {size}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Product Description */}
            {product.description && (
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-700 block mb-1.5">
                  পোশাকের বিস্তারিত ও রিসেলিং ফিচার
                </span>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-line bg-slate-50 p-3 rounded-xl border border-slate-100">
                  {product.description}
                </p>
              </div>
            )}
          </div>

          {/* PRIMARY ACTION BUTTONS (WHATSAPP & PHONE CALL) */}
          <div className="pt-4 border-t border-slate-200 space-y-3">
            <div className="flex flex-col sm:flex-row items-stretch gap-3">
              {/* WhatsApp Main CTA */}
              <button
                id="btn-whatsapp-inquiry-primary"
                type="button"
                onClick={handleWhatsAppInquiry}
                className="flex-1 py-3.5 px-5 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 active:scale-[0.98] text-white font-bold text-sm sm:text-base rounded-xl shadow-lg shadow-emerald-900/20 flex items-center justify-center gap-2.5 transition-all"
              >
                <MessageCircle className="w-5 h-5 fill-current shrink-0" />
                <span>হোয়াটসঅ্যাপে রেট ও অর্ডার কনফার্ম করুন</span>
              </button>

              {/* Call Now Secondary CTA */}
              <a
                id="btn-phone-call-secondary"
                href={`tel:${settings.phoneRaw || settings.phone}`}
                className="py-3.5 px-6 bg-slate-900 hover:bg-slate-800 active:scale-[0.98] text-white font-bold text-sm sm:text-base rounded-xl shadow-sm flex items-center justify-center gap-2 transition-all shrink-0"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>শো-রুমে কল দিন</span>
              </a>
            </div>

            {/* Wholesaler Guarantee Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2 text-[11px] text-slate-600 font-bold">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>১০০% কোয়ালিটি চেকড লট</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#FF5000] shrink-0" />
                <span>৬৪ জেলায় কুরিয়ার সার্ভিস</span>
              </div>
              <div className="flex items-center gap-1.5 col-span-2 sm:col-span-1">
                <Store className="w-4 h-4 text-sky-600 shrink-0" />
                <span>শো-রুমে স্যাম্পল চেক</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Image Zoom Lightbox Modal */}
      {isZoomOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 animate-in fade-in"
          onClick={() => setIsZoomOpen(false)}
        >
          <div className="relative max-w-4xl max-h-[90vh] w-full flex items-center justify-center" onClick={e => e.stopPropagation()}>
            <button
              onClick={() => setIsZoomOpen(false)}
              className="absolute -top-10 right-0 p-2 text-white hover:text-yellow-400 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={currentImage}
              alt={product.name}
              className="max-h-[85vh] max-w-full object-contain rounded-xl shadow-2xl"
            />
          </div>
        </div>
      )}

      {/* Related Products in the same category */}
      {relatedProducts.length > 0 && (
        <section className="px-2 sm:px-0 pt-4">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-200">
            <div>
              <h3 className="font-heading text-base sm:text-xl font-bold text-slate-900 uppercase">
                একই ক্যাটাগরির অন্যান্য পাইকারি লট
              </h3>
              <p className="text-xs text-slate-500">
                আপনার শপের জন্য প্রস্তুত আরো আকর্ষণীয় ডিজাইন
              </p>
            </div>
            <button
              onClick={() => navigateTo({ type: 'category', slug: product.categorySlug })}
              className="text-xs sm:text-sm font-bold text-[#FF5000] hover:underline"
            >
              আরো দেখুন &rarr;
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-4 md:gap-5">
            {relatedProducts.map(rel => (
              <ProductCard key={`rel-${rel.id}`} product={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
