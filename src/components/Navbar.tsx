import React from 'react';
import { useCart } from '../context/CartContext';
import { SHOP_INFO } from '../data/products';
import { ShoppingBag, Heart, Search } from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    cart,
    wishlist,
    currentView,
    setCurrentView,
    setIsCartOpen,
    searchQuery,
    setSearchQuery
  } = useCart();

  const totalCartItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentView('shop');
  };

  return (
    <nav className="navbar">
      <div className="container">
        {/* Logo */}
        <div className="logo" onClick={() => setCurrentView('home')}>
          <ShoppingBag size={28} strokeWidth={2.5} />
          <span>{SHOP_INFO.name.split(' ')[0]}</span>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 500, alignSelf: 'flex-end', marginBottom: '4px' }}>
            by {SHOP_INFO.owner}
          </span>
        </div>

        {/* Links */}
        <ul className="nav-links">
          <li
            className={`nav-link ${currentView === 'home' ? 'active' : ''}`}
            onClick={() => setCurrentView('home')}
          >
            Home
          </li>
          <li
            className={`nav-link ${currentView === 'shop' ? 'active' : ''}`}
            onClick={() => {
              setSearchQuery('');
              setCurrentView('shop');
            }}
          >
            Shop
          </li>
          <li
            className={`nav-link ${currentView === 'orders' ? 'active' : ''}`}
            onClick={() => setCurrentView('orders')}
          >
            My Orders
          </li>
        </ul>

        {/* Actions */}
        <div className="nav-actions">
          {/* Search */}
          <form className="search-bar" onSubmit={handleSearchSubmit}>
            <Search size={18} className="text-secondary" />
            <input
              type="text"
              placeholder="Search gadgets..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>

          {/* Wishlist */}
          <button
            className="icon-btn"
            onClick={() => {
              // Filters to shop showing wishlist
              setSearchQuery('wishlist:active');
              setCurrentView('shop');
            }}
            title="Wishlist"
          >
            <Heart size={20} />
            {wishlist.length > 0 && (
              <span className="badge">{wishlist.length}</span>
            )}
          </button>

          {/* Cart Trigger */}
          <button
            className="icon-btn btn-cart"
            onClick={() => setIsCartOpen(true)}
            title="Cart"
          >
            <ShoppingBag size={20} />
            {totalCartItems > 0 && (
              <span className="badge">{totalCartItems}</span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
