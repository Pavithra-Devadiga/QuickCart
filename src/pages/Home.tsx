import React from 'react';
import { useCart } from '../context/CartContext';
import { Hero } from '../components/Hero';
import { Star, ArrowRight, Cpu, Headphones, Gamepad2, Sparkles, Smartphone, Heart, Plus } from 'lucide-react';
import { type Product } from '../data/products';

export const Home: React.FC = () => {
  const { products, toggleWishlist, wishlist, addToCart, setCurrentView, setSelectedProductId, setSearchQuery } = useCart();

  // Pick top 4 featured products
  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);

  const categories = [
    { name: 'audio', icon: <Headphones size={24} />, count: products.filter(p => p.category === 'audio').length },
    { name: 'gaming', icon: <Gamepad2 size={24} />, count: products.filter(p => p.category === 'gaming').length },
    { name: 'computing', icon: <Cpu size={24} />, count: products.filter(p => p.category === 'computing').length },
    { name: 'wearables', icon: <Smartphone size={24} />, count: products.filter(p => p.category === 'wearables').length }
  ];

  const handleProductClick = (id: string) => {
    setSelectedProductId(id);
    setCurrentView('product-detail');
  };

  const handleCategoryClick = (categoryName: string) => {
    setSearchQuery(categoryName);
    setCurrentView('shop');
  };

  const handleQuickAdd = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    addToCart(product, 1, product.colors[0] || '#ffffff');
  };

  return (
    <div>
      {/* Hero Slider */}
      <Hero />

      {/* Categories Section */}
      <section className="container" style={{ marginBottom: '5rem' }}>
        <div className="section-header">
          <div className="section-title-wrap">
            <h2>Shop by Category</h2>
            <p>Select a category to discover curated tech deals</p>
          </div>
          <button className="btn btn-secondary" onClick={() => setCurrentView('shop')}>
            View All Products <ArrowRight size={16} />
          </button>
        </div>

        <div className="categories-grid">
          {categories.map((cat) => (
            <div
              key={cat.name}
              className="glass-panel-glow category-card"
              onClick={() => handleCategoryClick(cat.name)}
            >
              <div className="category-icon">{cat.icon}</div>
              <h3 className="category-name" style={{ textTransform: 'capitalize' }}>{cat.name}</h3>
              <p className="category-count">{cat.count} Items Available</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container" style={{ marginBottom: '5rem' }}>
        <div className="section-header">
          <div className="section-title-wrap">
            <h2>Featured Products</h2>
            <p>Our top recommended releases and premium selections</p>
          </div>
        </div>

        <div className="products-grid">
          {featuredProducts.map((product) => {
            const isWishlisted = wishlist.includes(product.id);
            return (
              <div
                key={product.id}
                className="glass-panel-glow product-card"
                onClick={() => handleProductClick(product.id)}
                style={{ cursor: 'pointer' }}
              >
                <div className="product-card-image-wrap">
                  <img src={product.image} alt={product.name} className="product-card-image" />
                  <button
                    className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(product.id);
                    }}
                  >
                    <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
                  </button>
                  {product.originalPrice && (
                    <div className="product-badge">
                      Sale
                    </div>
                  )}
                </div>

                <div className="product-card-info">
                  <div className="product-card-category">{product.category}</div>
                  <h3 className="product-card-title">{product.name}</h3>

                  <div className="rating-stars">
                    <span className="rating-value">{product.rating}</span>
                    <Star size={14} fill="currentColor" className="rating-value" />
                    <span className="rating-count">({product.reviewCount})</span>
                  </div>

                  <div className="product-card-footer">
                    <div className="price-wrap">
                      {product.originalPrice && (
                        <span className="old-price">₹{product.originalPrice.toLocaleString('en-IN')}</span>
                      )}
                      <span className="current-price">₹{product.price.toLocaleString('en-IN')}</span>
                    </div>
                    <button
                      className="quick-add-btn"
                      onClick={(e) => handleQuickAdd(e, product)}
                      title="Add to Cart"
                    >
                      <Plus size={18} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Mid Gaming Promo Banner */}
      <section className="container" style={{ marginBottom: '5rem' }}>
        <div className="gaming-banner">
          <div className="gaming-banner-glow" />
          <div className="gaming-banner-content">
            <span className="hero-tag" style={{ background: 'rgba(6, 182, 212, 0.15)', border: '1px solid rgba(6, 182, 212, 0.3)', color: 'var(--accent-teal)' }}>
              Featured Release
            </span>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', fontWeight: 800, color: '#ffffff', marginBottom: '1rem', lineHeight: 1.2 }}>
              Level Up Your Gaming Experience
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: 1.6 }}>
              From immersive 3D spatial sound to precise adaptive trigger controls — discover everything you need to win. Secure your PlayStation 5 setup today.
            </p>
            <button className="btn btn-accent" onClick={() => handleProductClick('2')}>
              Discover PS5 <Sparkles size={16} />
            </button>
          </div>
          <div className="gaming-banner-img">
            <img src="https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=600&q=80" alt="PS5" style={{ borderRadius: '16px', maxWidth: '380px' }} />
          </div>
        </div>
      </section>

      {/* Subscription Section */}
      <section className="container">
        <div className="glass-panel subscribe-section">
          <div className="subscribe-section-glow" />
          <h2 className="subscribe-title">Subscribe now & get 20% off</h2>
          <p className="subscribe-desc">
            Join our mailing list to receive premium release announcements, customized gear suggestions, and coupon codes.
          </p>
          <form className="subscribe-form" onSubmit={(e) => { e.preventDefault(); alert("Thanks! Check your email for code WELCOME20."); }}>
            <input type="email" placeholder="Enter your email address" required />
            <button type="submit" className="btn btn-primary">
              Subscribe Now
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};
export default Home;
