import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { CartDrawer } from '../components/CartDrawer';
import { FloatingWhatsApp } from '../components/FloatingWhatsApp';
import { LoadingScreen } from '../components/LoadingScreen';
import { HomePage } from '../pages/HomePage';
import { ShopPage } from '../pages/ShopPage';
import { ProductPage } from '../pages/ProductPage';
import { AboutPage } from '../pages/AboutPage';
import { ContactPage } from '../pages/ContactPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { AdminPage } from '../pages/AdminPage';

function AppShell() {
  const location = useLocation();
  const [showLoader, setShowLoader] = useState(() => {
    try { return sessionStorage.getItem('bhagat-session-intro') !== 'done'; } catch { return false; }
  });

  useEffect(() => {
    if (!showLoader) return;
    const timeout = window.setTimeout(() => {
      setShowLoader(false);
      try { sessionStorage.setItem('bhagat-session-intro', 'done'); } catch { /* ignore */ }
    }, 1050);
    return () => window.clearTimeout(timeout);
  }, [showLoader]);

  useEffect(() => {
    if (location.hash) {
      window.setTimeout(() => document.querySelector(location.hash)?.scrollIntoView({ behavior: 'smooth' }), 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [location.pathname, location.search, location.hash]);

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/catalog" element={<Navigate to="/shop" replace />} />
        <Route path="/category/:categorySlug" element={<ShopPage />} />
        <Route path="/goal/:goalSlug" element={<ShopPage />} />
        <Route path="/brand/:brandSlug" element={<ShopPage />} />
        <Route path="/search" element={<ShopPage />} />
        <Route path="/product/:slug" element={<ProductPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="*" element={<NotFoundPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
      <Footer />
      <FloatingWhatsApp />
      <CartDrawer />
      <AnimatePresence>{showLoader && <LoadingScreen />}</AnimatePresence>
    </>
  );
}

export function App() {
  return <BrowserRouter><AppShell /></BrowserRouter>;
}
