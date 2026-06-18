import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';

import { Star, Heart, ShoppingBag, ArrowLeft, Check, ShieldCheck, Truck, RefreshCw } from 'lucide-react';

export const ProductDetail: React.FC = () => {
  const {
    selectedProductId,
    products,
    wishlist,
    toggleWishlist,
    addToCart,
    setCurrentView,
    setSelectedProductId
  } = useCart();

  const product = products.find((p) => p.id === selectedProductId);

  if (!product) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '5rem 0' }}>
        <h2>Product not found</h2>
        <button className="btn btn-primary" onClick={() => setCurrentView('shop')}>
          Back to Shop
        </button>
      </div>
    );
  }

  const [activeImage, setActiveImage] = useState(product.image);
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || '#ffffff');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'features' | 'specs'>('features');

  // Reset page states when product selection changes
  useEffect(() => {
    setActiveImage(product.image);
    setSelectedColor(product.colors[0] || '#ffffff');
    setQuantity(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [product]);

  const isWishlisted = wishlist.includes(product.id);

  // Recommendations (products in the same category, excluding active one)
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor);
  };

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="container">
      {/* Back link */}
      <button
        onClick={() => setCurrentView('shop')}
        className="btn btn-secondary"
        style={{ marginBottom: '2rem', padding: '0.5rem 1rem', borderRadius: '8px' }}
      >
        <ArrowLeft size={16} /> Back to Shop
      </button>

      {/* Detail Grid */}
      <div className="detail-grid">
        {/* Gallery */}
        <div className="detail-gallery">
          <div className="main-image-wrap">
            <img src={activeImage} alt={product.name} className="main-image" />
            <button
              className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
              onClick={() => toggleWishlist(product.id)}
              style={{ top: '1.25rem', right: '1.25rem' }}
            >
              <Heart size={20} fill={isWishlisted ? "currentColor" : "none"} />
            </button>
          </div>

          <div className="thumbs-list">
            {product.images.map((img, idx) => (
              <div
                key={idx}
                className={`thumb-item ${activeImage === img ? 'active' : ''}`}
                onClick={() => setActiveImage(img)}
              >
                <img src={img} alt={`thumb-${idx}`} />
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="detail-info">
          <span className="detail-category">{product.category}</span>
          <h1 className="detail-title">{product.name}</h1>

          {/* Rating */}
          <div className="detail-rating-row">
            <div className="rating-stars" style={{ marginBottom: 0 }}>
              <span className="rating-value">{product.rating}</span>
              <Star size={16} fill="currentColor" className="rating-value" />
              <span className="rating-count">({product.reviewCount} user reviews)</span>
            </div>

            <div className="stock-indicator">
              <span className={`stock-dot ${product.inStock ? 'in-stock' : 'out-stock'}`} />
              <span style={{ color: product.inStock ? '#10b981' : '#ef4444' }}>
                {product.inStock ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>
          </div>

          {/* Price */}
          <div className="detail-price-row">
            <span className="detail-price">₹{product.price.toLocaleString('en-IN')}</span>
            {product.originalPrice && (
              <>
                <span className="detail-old-price">₹{product.originalPrice.toLocaleString('en-IN')}</span>
                <span className="detail-discount-pill">{discountPercent}% OFF</span>
              </>
            )}
          </div>

          <p className="detail-desc">{product.description}</p>

          {/* Color Options */}
          {product.colors.length > 0 && (
            <div className="detail-options-group">
              <h4 className="options-label">Select Color</h4>
              <div className="color-options">
                {product.colors.map((color, idx) => (
                  <button
                    key={color}
                    className={`color-option-btn ${selectedColor === color ? 'active' : ''}`}
                    style={{ backgroundColor: color }}
                    onClick={() => {
                      setSelectedColor(color);
                      if (product.images[idx]) {
                        setActiveImage(product.images[idx]);
                      }
                    }}
                    title={color}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="detail-actions">
            {product.inStock ? (
              <>
                <div className="detail-quantity">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                  <span>{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)}>+</button>
                </div>
                <button className="btn btn-primary detail-add-btn" onClick={handleAddToCart}>
                  Add To Cart <ShoppingBag size={18} />
                </button>
              </>
            ) : (
              <button className="btn btn-secondary" style={{ flex: 1, cursor: 'not-allowed' }} disabled>
                Out of Stock
              </button>
            )}
          </div>

          {/* Shipping Features */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)' }}>
            <div style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              <Truck size={24} style={{ color: 'var(--accent-purple)', marginBottom: '0.5rem' }} />
              <p style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Free Delivery</p>
              <p>On orders over ₹10,000</p>
            </div>
            <div style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              <RefreshCw size={24} style={{ color: 'var(--accent-purple)', marginBottom: '0.5rem' }} />
              <p style={{ fontWeight: 600, color: 'var(--text-primary)' }}>30 Days Return</p>
              <p>Hassle-free refunds</p>
            </div>
            <div style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              <ShieldCheck size={24} style={{ color: 'var(--accent-purple)', marginBottom: '0.5rem' }} />
              <p style={{ fontWeight: 600, color: 'var(--text-primary)' }}>2 Year Warranty</p>
              <p>Full brand protection</p>
            </div>
          </div>
        </div>
      </div>

      {/* Specifications & Features Tabs */}
      <div>
        <div className="tabs-header">
          <button
            className={`tab-btn ${activeTab === 'features' ? 'active' : ''}`}
            onClick={() => setActiveTab('features')}
          >
            Key Features
          </button>
          <button
            className={`tab-btn ${activeTab === 'specs' ? 'active' : ''}`}
            onClick={() => setActiveTab('specs')}
          >
            Technical Specs
          </button>
        </div>

        <div className="tab-panel">
          {activeTab === 'features' ? (
            <ul className="features-list">
              {product.features.map((feature, idx) => (
                <li key={idx}>
                  <Check size={18} />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="glass-panel" style={{ overflow: 'hidden' }}>
              <table className="specs-table">
                <tbody>
                  {Object.entries(product.specs).map(([key, val]) => (
                    <tr key={key}>
                      <td>{key}</td>
                      <td>{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div style={{ marginTop: '4rem', marginBottom: '5rem' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', fontWeight: 800, marginBottom: '2rem' }}>
            Related Products
          </h2>
          <div className="products-grid" style={{ marginBottom: 0 }}>
            {relatedProducts.map((p) => (
              <div
                key={p.id}
                className="glass-panel-glow product-card"
                onClick={() => setSelectedProductId(p.id)}
                style={{ cursor: 'pointer' }}
              >
                <div className="product-card-image-wrap">
                  <img src={p.image} alt={p.name} className="product-card-image" />
                </div>
                <div className="product-card-info">
                  <div className="product-card-category">{p.category}</div>
                  <h3 className="product-card-title">{p.name}</h3>
                  <div className="product-card-footer">
                    <span className="current-price">₹{p.price.toLocaleString('en-IN')}</span>
                    <button
                      className="quick-add-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(p, 1, p.colors[0] || '#ffffff');
                      }}
                    >
                      <ShoppingBag size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
export default ProductDetail;
