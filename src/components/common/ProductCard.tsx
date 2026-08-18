import React from 'react';
import { MessageCircle, Eye, Tag, Sparkles } from 'lucide-react';
import { Product } from '../../types';
import { useCatalog } from '../../context/CatalogContext';
import { createWhatsAppLink, createProductInquiryMessage } from '../../utils/whatsapp';

interface ProductCardProps {
  product: Product;
  onOpenQuickInquiry?: (product: Product) => void;
  className?: string;
  id?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  className = '',
  id,
}) => {
  const { navigateTo, settings } = useCatalog();

  const handleCardClick = () => {
    navigateTo({ type: 'product-details', code: product.productCode });
  };

  const handleWhatsAppClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const msg = createProductInquiryMessage(
      product.productCode,
      product.name,
      settings.businessName
    );
    const link = createWhatsAppLink(settings.whatsappRaw || settings.whatsapp, msg);
    window.open(link, '_blank');
  };

  const primaryImage = product.primaryImage || product.images?.[0] || 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=600&q=80';

  return (
    <div
      id={id || `product-card-${product.productCode}`}
      onClick={handleCardClick}
      className={`group cursor-pointer bg-white rounded-xl border border-slate-200/90 hover:border-[#FF5000] shadow-xs hover:shadow-lg transition-all duration-200 flex flex-col justify-between overflow-hidden relative ${className}`}
    >
      <div>
        {/* Product Image Container (4:5 Aspect Ratio) */}
        <div className="relative w-full aspect-[4/5] bg-slate-100 overflow-hidden">
          <img
            src={primaryImage}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
          />

          {/* Top Badges */}
          <div className="absolute top-1.5 left-1.5 flex flex-col gap-1 z-10">
            <span className="inline-flex items-center gap-1 bg-black/80 backdrop-blur-xs text-white text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded shadow-xs">
              <Tag className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-yellow-400" />
              {product.productCode}
            </span>
            
            {/* Noor Originals Badge */}
            {product.isNoorOriginal && (
              <span className="inline-flex items-center gap-0.5 bg-amber-500 text-white text-[9px] sm:text-[10px] font-bold px-1.5 py-0.5 rounded shadow-xs">
                <Sparkles className="w-2.5 h-2.5" />
                Noor Originals
              </span>
            )}

            {product.newCollection && !product.isNoorOriginal && (
              <span className="inline-flex items-center gap-0.5 bg-[#FF5000] text-white text-[9px] sm:text-[10px] font-bold px-1.5 py-0.5 rounded shadow-xs">
                <Sparkles className="w-2.5 h-2.5" />
                নতুন লট
              </span>
            )}
          </div>

          {/* Direct WhatsApp Quick Floating Action */}
          <button
            id={`quick-whatsapp-${product.productCode}`}
            type="button"
            onClick={handleWhatsAppClick}
            title="সরাসরি হোয়াটসঅ্যাপে রেট জানুন"
            aria-label="Direct WhatsApp Wholesale Inquiry"
            className="absolute bottom-2 right-2 p-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-md transform transition-all duration-200 hover:scale-110 active:scale-95 z-10"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
          </button>

          {/* MOQ / Stock Indicator Badge on Image Bottom */}
          <div className="absolute bottom-2 left-2 bg-slate-900/85 backdrop-blur-xs text-white text-[9px] sm:text-[10px] font-medium px-2 py-0.5 rounded">
            {product.stockType ? `${product.stockType} লট` : `সর্বনিম্ন: ${product.minimumOrderQuantity}`}
          </div>
        </div>

        {/* Card Body Information */}
        <div className="p-2 sm:p-3">
          
          {/* Category Tag */}
          <div className="flex items-center justify-between text-[10px] sm:text-[11px] mb-1">
            <span className="font-bold text-[#FF5000] bg-orange-50 px-1.5 py-0.5 rounded truncate max-w-[130px]">
              {product.category}
            </span>
            <span className="text-slate-500 text-[10px] font-medium">
              {product.sizeType ? `${product.sizeType} সাইজ` : 'ফ্যাক্টরি লট'}
            </span>
          </div>

          {/* Product Name (2 Lines) */}
          <h3 className="font-bold text-slate-900 text-xs sm:text-sm line-clamp-2 leading-snug group-hover:text-[#FF5000] transition-colors mb-1">
            {product.name}
          </h3>

          {/* Fabric or Sleeve preview */}
          <p className="text-[10px] sm:text-[11px] text-slate-500 line-clamp-1">
            {product.fabric ? (
              <>
                <span className="font-medium text-slate-400">ফেব্রিক:</span> {product.fabric}
              </>
            ) : product.sleeveType ? (
              <>
                <span className="font-medium text-slate-400">হাতা:</span> {product.sleeveType}
              </>
            ) : (
              <span className="text-slate-400">পাইকারি পোশাক লট</span>
            )}
          </p>

          {/* Wholesale Pricing Note */}
          <div className="mt-1.5 flex items-center justify-between">
            <div className="text-[11px] sm:text-xs font-bold text-[#FF5000]">
              {product.priceNote || "ফ্যাক্টরি পাইকারি রেট"}
            </div>
          </div>
        </div>
      </div>

      {/* Card Bottom CTA Actions */}
      <div className="px-2 sm:px-3 pb-2.5 pt-1">
        <div className="grid grid-cols-2 gap-1.5">
          <button
            id={`btn-view-details-${product.productCode}`}
            type="button"
            onClick={handleCardClick}
            className="w-full py-1.5 px-1 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-[11px] sm:text-xs font-bold transition-colors flex items-center justify-center gap-1"
          >
            <Eye className="w-3 h-3" />
            <span>বিস্তারিত</span>
          </button>

          <button
            type="button"
            onClick={handleWhatsAppClick}
            className="w-full py-1.5 px-1 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white rounded-lg text-[11px] sm:text-xs font-bold transition-colors flex items-center justify-center gap-1 shadow-2xs"
          >
            <MessageCircle className="w-3 h-3 fill-current" />
            <span>দাম জানুন</span>
          </button>
        </div>
      </div>
    </div>
  );
};
