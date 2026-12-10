import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { Header } from './components/Header';
import { Marquee } from './components/Marquee';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductDetails } from './pages/ProductDetails';
import { Bundles } from './pages/Bundles';
import { Aromatherapy } from './pages/Aromatherapy';
import { About } from './pages/About';
import { CustomRequest } from './pages/CustomRequest';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Profile } from './pages/Profile';
import { Checkout } from './pages/Checkout';
import { OrderSuccess } from './pages/OrderSuccess';
import { OrderFailed } from './pages/OrderFailed';
import { AdminDashboard } from './pages/AdminDashboard';
import { Seasonal } from './pages/Seasonal';
import { Gifts } from './pages/Gifts';
import { FAQ } from './pages/FAQ';
import { MothersDay } from './pages/MothersDay';
import { SeasonBanner } from './components/SeasonBanner';
import { CartProvider } from './context/CartContext';
import { ProductProvider } from './context/ProductContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { isAdminEmail } from './utils/admin';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const AdminRoute: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) return null; // Or a spinner

  if (!user || !isAdminEmail(user.email)) {
    return <Navigate to="/" replace />;
  }

  return children;
};

const App: React.FC = () => {
  return (
    <ProductProvider>
      <AuthProvider>
        <CartProvider>
          <HashRouter>
            <ScrollToTop />
            <div className="flex flex-col min-h-screen font-sans bg-kimezu-bg text-kimezu-text">
              <Marquee />
              <Header />
              <SeasonBanner />
              <CartDrawer />
              <main className="flex-grow">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/shop" element={<Shop />} />
                  <Route path="/bundles" element={<Bundles />} />
                  <Route path="/aromatherapy" element={<Aromatherapy />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/custom-request" element={<CustomRequest />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/profile" element={<Profile />} />
                  <Route path="/checkout" element={<Checkout />} />
                  <Route path="/order-success" element={<OrderSuccess />} />
                  <Route path="/order-failed" element={<OrderFailed />} />
                  <Route path="/product/:id" element={<ProductDetails />} />
                  <Route path="/navidad" element={<Seasonal focus="navidad" />} />
                  <Route path="/ano-nuevo" element={<Seasonal focus="ano-nuevo" />} />
                  <Route path="/regalos" element={<Gifts />} />
                  <Route path="/faq" element={<FAQ />} />
                  <Route path="/dia-de-la-madre" element={<MothersDay />} />
                  <Route
                    path="/admin"
                    element={
                      <AdminRoute>
                        <AdminDashboard />
                      </AdminRoute>
                    }
                  />
                </Routes>
              </main>
              <WhatsAppButton />
              <Footer />
            </div>
          </HashRouter>
        </CartProvider>
      </AuthProvider>
    </ProductProvider>
  );
};

export default App;