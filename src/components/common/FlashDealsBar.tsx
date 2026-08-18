import React, { useState, useEffect } from 'react';
import { Flame, Clock, ArrowRight, MessageCircle, Zap } from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';
import { createWhatsAppLink, createProductInquiryMessage } from '../../utils/whatsapp';

export const FlashDealsBar: React.FC = () => {
  const { products, settings, navigateTo } = useCatalog();

  // Simulated live countdown timer for flash deals
  const [timeLeft, setTimeLeft] = useState({
    hours: 5,
    minutes: 42,
    seconds: 18,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          return { hours: 6, minutes: 0, seconds: 0 };
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const flashProducts = products.filter(p => p.published && (p.featured || p.newCollection)).slice(0, 4);

  const formatNumber = (num: number) => num.toString().padStart(2, '0');

  return (
    <section className="my-4 sm:my-6">
      <div className="bg-gradient-to-r from-[#FF5000] via-[#FF4500] to-[#E62E04] rounded-2xl p-3.5 sm:p-5 text-white shadow-md">
        
        {/* Flash Deals Header Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 sm:pb-4 border-b border-white/20">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 bg-white text-[#FF5000] font-bold text-xs sm:text-sm px-3 py-1 rounded-lg shadow-xs uppercase tracking-wider">
              <Flame className="w-4 h-4 fill-current animate-bounce" />
              <span>{settings.siteTexts?.flashDealsTitle || "ফ্ল্যাশ পাইকারি ডিল"}</span>
            </div>
            
            {/* Live Countdown Timer */}
            <div className="flex items-center gap-1 text-xs font-semibold text-white/90">
              <Clock className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">বাকি সময়:</span>
              <div className="flex items-center gap-1 ml-1">
                <span className="bg-black/40 px-1.5 py-0.5 rounded text-xs font-mono font-bold">
                  {formatNumber(timeLeft.hours)}ঘণ্টা
                </span>
                <span>:</span>
                <span className="bg-black/40 px-1.5 py-0.5 rounded text-xs font-mono font-bold">
                  {formatNumber(timeLeft.minutes)}মি
                </span>
                <span>:</span>
                <span className="bg-black/40 px-1.5 py-0.5 rounded text-xs font-mono font-bold text-yellow-300">
                  {formatNumber(timeLeft.seconds)}সে
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => navigateTo({ type: 'all-products' })}
            className="text-xs font-bold text-white hover:text-yellow-200 flex items-center gap-1 transition-colors group"
          >
            <span>{settings.siteTexts?.flashDealsViewAllText || "সকল ফ্ল্যাশ ডিল দেখুন"}</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 2-Column on Mobile, 4-Column on Desktop Flash Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4 mt-3 sm:mt-4">
          {flashProducts.map((prod, idx) => {
            const handleOrderViaWhatsApp = (e: React.MouseEvent) => {
              e.stopPropagation();
              const msg = createProductInquiryMessage(prod.productCode, prod.name, settings.businessName);
              const link = createWhatsAppLink(settings.whatsappRaw || settings.whatsapp, msg);
              window.open(link, '_blank');
            };

            return (
              <div
                key={prod.id}
                onClick={() => navigateTo({ type: 'product-details', code: prod.productCode })}
                className="bg-white rounded-xl p-2 sm:p-2.5 text-slate-900 shadow-xs hover:shadow-lg transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div>
                  {/* Image Container with Badges */}
                  <div className="relative aspect-[4/5] rounded-lg overflow-hidden bg-slate-100 mb-2">
                    <img
                      src={prod.images[0]}
                      alt={prod.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    
                    {/* Item Code Badge */}
                    <div className="absolute top-1.5 left-1.5 bg-slate-900/90 text-white text-[10px] font-bold px-1.5 py-0.5 rounded shadow-xs">
                      {prod.productCode}
                    </div>

                    {/* Discount/Flash Badge */}
                    <div className="absolute top-1.5 right-1.5 bg-[#FF5000] text-white text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-0.5 shadow-xs">
                      <Zap className="w-2.5 h-2.5 fill-current" />
                      <span>লট #{idx + 1}</span>
                    </div>

                    {/* MOQ strip */}
                    <div className="absolute bottom-0 inset-x-0 bg-black/60 backdrop-blur-xs text-white text-[9px] sm:text-[10px] font-medium py-0.5 px-2 text-center">
                      সর্বনিম্ন অর্ডার: {prod.minimumOrderQuantity}
                    </div>
                  </div>

                  {/* Title */}
                  <h4 className="text-xs font-bold text-slate-800 line-clamp-2 group-hover:text-[#FF5000] transition-colors leading-tight mb-1">
                    {prod.name}
                  </h4>

                  {/* Price or Note */}
                  <div className="text-[11px] font-bold text-[#FF5000]">
                    {prod.priceNote || "ফ্যাক্টরি পাইকারি রেট"}
                  </div>
                </div>

                {/* WhatsApp Fast Trigger */}
                <button
                  type="button"
                  onClick={handleOrderViaWhatsApp}
                  className="mt-2 w-full py-1.5 bg-emerald-600 hover:bg-emerald-700 active:scale-95 text-white font-bold text-[11px] rounded-lg flex items-center justify-center gap-1.5 transition-all shadow-xs"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-current" />
                  <span>হোয়াটসঅ্যাপে বুক করুন</span>
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
