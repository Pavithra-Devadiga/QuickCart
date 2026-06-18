import React, { useEffect } from 'react';
import { CartProvider, useCart } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';

const MainAppContent: React.FC = () => {
  const { currentView } = useCart();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentView]);

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Home />;
      case 'shop':
        return <Shop />;
      case 'product-detail':
        return <ProductDetail />;
      case 'checkout':
        return <Checkout />;
      case 'orders':
        return <Orders />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="app-layout">
      {/* Global Navbar */}
      <Navbar />

      {/* Main View Port */}
      <main className="main-content">
        {renderView()}
      </main>

      {/* Global Sliding Cart Drawer */}
      <CartDrawer />

      {/* Global Footer */}
      <Footer />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <CartProvider>
      <MainAppContent />
    </CartProvider>
  );
};

export default App;
