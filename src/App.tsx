import React from 'react';
import { CatalogProvider, useCatalog } from './context/CatalogContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { MobileBottomNav } from './components/layout/MobileBottomNav';
import { HomePage } from './components/pages/HomePage';
import { AllProductsPage } from './components/pages/AllProductsPage';
import { CategoryProductsPage } from './components/pages/CategoryProductsPage';
import { ProductDetailsPage } from './components/pages/ProductDetailsPage';
import { AboutPage } from './components/pages/AboutPage';
import { ContactPage } from './components/pages/ContactPage';
import { AdminLoginPage } from './components/pages/AdminLoginPage';
import { AdminDashboardPage } from './components/pages/AdminDashboardPage';
import { MessageCircle } from 'lucide-react';
import { createWhatsAppLink, createGeneralWholesaleInquiryMessage } from './utils/whatsapp';

const MainLayout: React.FC = () => {
  const { pageView, settings } = useCatalog();

  const renderActivePage = () => {
    switch (pageView.type) {
      case 'home':
        return <HomePage />;
      case 'all-products':
        return (
          <AllProductsPage
            initialCategory={pageView.categoryFilter}
            initialQuery={pageView.searchQuery}
          />
        );
      case 'category':
        return <CategoryProductsPage slug={pageView.slug} />;
      case 'product-details':
        return <ProductDetailsPage code={pageView.code} />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      case 'admin-login':
        return <AdminLoginPage />;
      case 'admin-dashboard':
        return <AdminDashboardPage />;
      default:
        return <HomePage />;
    }
  };

  const handleFloatingWhatsApp = () => {
    const msg = createGeneralWholesaleInquiryMessage(settings.businessName);
    const link = createWhatsAppLink(settings.whatsappRaw || settings.whatsapp, msg);
    window.open(link, '_blank');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 selection:bg-rose-500 selection:text-white">
      {/* Universal Header */}
      <Header />

      {/* Main Content Area */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-2 sm:px-4 lg:px-8 py-3 sm:py-6">
        {renderActivePage()}
      </main>

      {/* Floating WhatsApp Quick Action Button (Desktop Floating Pill) */}
      <button
        id="btn-floating-whatsapp"
        type="button"
        onClick={handleFloatingWhatsApp}
        className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-2.5 px-4 py-3 bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-bold text-xs rounded-full shadow-xl shadow-emerald-950/30 border border-emerald-400/30 transition-all hover:scale-105"
        title="Direct WhatsApp Wholesale Help"
      >
        <MessageCircle className="w-5 h-5 fill-current" />
        <span>WhatsApp Wholesale Desk</span>
      </button>

      {/* Mobile Fixed Bottom Navigation */}
      <MobileBottomNav />

      {/* Universal Footer */}
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <CatalogProvider>
      <MainLayout />
    </CatalogProvider>
  );
}
