import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { UIProvider } from './context/UIContext';
import { AuthProvider } from './context/AuthContext';
import { ProductProvider } from './context/ProductContext';

// Layout
import { Header } from './components/layout/Header';
import { MobileMenu } from './components/layout/MobileMenu';
import { Footer } from './components/layout/Footer';
import { FloatingWhatsApp } from './components/common/FloatingWhatsApp';
import { Toast } from './components/common/Toast';
import { LoadingScreen } from './components/common/LoadingScreen';

// Modals
import { CartDrawer } from './components/modals/CartDrawer';
import { WishlistDrawer } from './components/modals/WishlistDrawer';
import { QuickViewModal } from './components/modals/QuickViewModal';
import { SearchModal } from './components/modals/SearchModal';
import { AuthModal } from './components/modals/AuthModal';
import { BrandStoryModal } from './components/modals/BrandStoryModal';

// Pages
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { RentInfoPage } from './pages/RentInfoPage';
import { AboutPage } from './pages/AboutPage';
import { FaqPage } from './pages/FaqPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { WishlistPage } from './pages/WishlistPage';
import { PolicyPage } from './pages/PolicyPage';

// Scroll to top helper
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export const AppContent: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 900);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF8] text-[#171512] font-sans antialiased">
      <ScrollToTop />
      {/* Unified 3-Tier KUVERAS Header (Offer Bar + Main Header + Navigation) */}
      <Header />

      {/* Main Page Routing */}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/product/:slug" element={<ProductDetailPage />} />
          <Route path="/rent-info" element={<RentInfoPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/faqs" element={<FaqPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/shipping-policy" element={<PolicyPage type="shipping" />} />
          <Route path="/returns-policy" element={<PolicyPage type="returns" />} />
          <Route path="/rental-terms" element={<PolicyPage type="rental-terms" />} />
          <Route path="/privacy-policy" element={<PolicyPage type="privacy" />} />
          <Route path="/terms" element={<PolicyPage type="terms" />} />
        </Routes>
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Triggers & Notifications */}
      <FloatingWhatsApp />
      <Toast />

      {/* Modals & Drawers */}
      <CartDrawer />
      <WishlistDrawer />
      <QuickViewModal />
      <SearchModal />
      <AuthModal />
      <BrandStoryModal />
      <MobileMenu />
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ProductProvider>
          <UIProvider>
            <CartProvider>
              <WishlistProvider>
                <AppContent />
              </WishlistProvider>
            </CartProvider>
          </UIProvider>
        </ProductProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
