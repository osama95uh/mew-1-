import React from 'react';
import { Home, LayoutGrid, Search, PhoneCall, MessageCircle, Camera } from 'lucide-react';
import { useCatalog } from '../../context/CatalogContext';
import { createWhatsAppLink, createGeneralWholesaleInquiryMessage } from '../../utils/whatsapp';

export const MobileBottomNav: React.FC = () => {
  const { pageView, navigateTo, settings } = useCatalog();

  const isHome = pageView.type === 'home';
  const isProducts = pageView.type === 'all-products' || pageView.type === 'category';
  const isContact = pageView.type === 'contact';

  const handleWhatsApp = () => {
    const msg = createGeneralWholesaleInquiryMessage(settings.businessName);
    const link = createWhatsAppLink(settings.whatsappRaw || settings.whatsapp, msg);
    window.open(link, '_blank');
  };

  return (
    <nav
      id="mobile-bottom-nav"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-orange-100 shadow-[0_-2px_10px_rgba(0,0,0,0.06)] px-2 py-1.5"
    >
      <div className="grid grid-cols-5 items-center justify-around text-center max-w-md mx-auto">
        {/* Home */}
        <button
          id="btn-nav-home"
          type="button"
          onClick={() => navigateTo({ type: 'home' })}
          className={`flex flex-col items-center justify-center py-1 select-none transition-colors ${
            isHome ? 'text-[#FF5000] font-bold' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Home className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] leading-tight font-medium">হোম</span>
        </button>

        {/* Categories */}
        <button
          id="btn-nav-categories"
          type="button"
          onClick={() => navigateTo({ type: 'all-products' })}
          className={`flex flex-col items-center justify-center py-1 select-none transition-colors ${
            isProducts ? 'text-[#FF5000] font-bold' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <LayoutGrid className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] leading-tight font-medium">ক্যাটাগরি</span>
        </button>

        {/* Center Highlight: WhatsApp Direct CTA */}
        <div className="flex justify-center">
          <button
            id="btn-nav-center-whatsapp"
            type="button"
            onClick={handleWhatsApp}
            className="w-12 h-12 -mt-5 rounded-full bg-gradient-to-tr from-emerald-600 to-emerald-500 text-white flex items-center justify-center shadow-lg shadow-emerald-700/30 border-2 border-white transform transition-transform active:scale-90 animate-pulse"
            title="সরাসরি হোয়াটসঅ্যাপ পাইকারি ডেস্ক"
          >
            <MessageCircle className="w-6 h-6 fill-current" />
          </button>
        </div>

        {/* Search */}
        <button
          id="btn-nav-search"
          type="button"
          onClick={() => {
            const input = document.getElementById('mobile-search-input');
            if (input) {
              input.focus();
            } else {
              navigateTo({ type: 'all-products' });
            }
          }}
          className="flex flex-col items-center justify-center py-1 text-slate-500 hover:text-[#FF5000] select-none transition-colors"
        >
          <Search className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] leading-tight font-medium">সার্চ</span>
        </button>

        {/* Contact */}
        <button
          id="btn-nav-contact"
          type="button"
          onClick={() => navigateTo({ type: 'contact' })}
          className={`flex flex-col items-center justify-center py-1 select-none transition-colors ${
            isContact ? 'text-[#FF5000] font-bold' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <PhoneCall className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] leading-tight font-medium">শো-রুম</span>
        </button>
      </div>
    </nav>
  );
};
