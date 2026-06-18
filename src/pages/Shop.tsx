import React, { useState, useMemo } from 'react';
import { useCart } from '../context/CartContext';
import { type Product } from '../data/products';
import { Star, Heart, Plus, SlidersHorizontal } from 'lucide-react';

export const Shop: React.FC = () => {
  const {
    products,
    wishlist,
    toggleWishlist,
    addToCart,
    setCurrentView,
    setSelectedProductId,
    searchQuery,
    setSearchQuery
  } = useCart();

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(300000);
  const [sortBy, setSortBy] = useState<string>('featured');

  // Categories count
  const categoriesList = useMemo(() => {
    const counts: Record<string, number> = { all: products.length };
    products.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, [products]);

  // Filtered and Sorted Products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Wishlist specific filter
    if (searchQuery === 'wishlist:active') {
      return result.filter((p) => wishlist.includes(p.id));
    }

    // Category Filter
    if (selectedCategory !== 'all') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Price Filter
    result = result.filter((p) => p.price <= maxPrice);

    // Search Query Filter
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      );
    }

    // Sorting
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'featured') {
      result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return result;
  }, [products, selectedCategory, maxPrice, searchQuery, sortBy, wishlist]);

  const handleProductClick = (id: string) => {
    setSelectedProductId(id);
    setCurrentView('product-detail');
  };

  const handleQuickAdd = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    // Quick add uses the first color choice
    const defaultColor = product.colors[0] || '#ffffff';
    addToCart(product, 1, defaultColor);
  };

  return (
    <div className="container">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', fontWeight: 800 }}>
          {searchQuery === 'wishlist:active' ? 'My Wishlist' : 'Explore Gadgets'}
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          {searchQuery === 'wishlist:active'
            ? `Saved premium items (${filteredProducts.length})`
            : `Showing ${filteredProducts.length} premium products`}
        </p>
      </div>

      <div className="shop-layout">
        {/* Filters Sidebar */}
        <aside className="glass-panel filters-sidebar">
          {/* Categories */}
          <div className="filter-group">
            <h4 className="filter-title">Categories</h4>
            <div className="category-filter-list">
              {Object.keys(categoriesList).map((cat) => (
                <div
                  key={cat}
                  className={`category-filter-item ${
                    (cat === 'all' && selectedCategory === 'all') || selectedCategory === cat
                      ? 'active'
                      : ''
                  }`}
                  onClick={() => {
                    if (searchQuery === 'wishlist:active') setSearchQuery('');
                    setSelectedCategory(cat);
                  }}
                >
                  <div className="filter-checkbox" />
                  <span style={{ textTransform: 'capitalize' }}>{cat}</span>
                  <span style={{ marginLeft: 'auto', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                    ({categoriesList[cat]})
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="filter-group">
            <h4 className="filter-title">Max Price</h4>
            <div className="price-range-wrap">
              <input
                type="range"
                min="5000"
                max="300000"
                step="5000"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="price-slider"
              />
              <div className="price-values">
                <span>₹5,000</span>
                <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>₹{maxPrice.toLocaleString('en-IN')}</span>
                <span>₹3,00,000</span>
              </div>
            </div>
          </div>

          {/* Reset Filters */}
          <button
            className="btn btn-secondary"
            style={{ width: '100%', borderRadius: '10px' }}
            onClick={() => {
              setSelectedCategory('all');
              setMaxPrice(300000);
              setSortBy('featured');
              setSearchQuery('');
            }}
          >
            Reset Filters
          </button>
        </aside>

        {/* Products Grid Section */}
        <div>
          {/* Top Sorting Bar */}
          <div className="shop-main-controls">
            <div className="results-count">
              Showing <strong>{filteredProducts.length}</strong> items
            </div>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Sort By:</span>
              <select
                className="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Rating</option>
              </select>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div
              className="glass-panel"
              style={{
                textAlign: 'center',
                padding: '5rem 2rem',
                color: 'var(--text-secondary)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '1.5rem',
              }}
            >
              <SlidersHorizontal size={48} strokeWidth={1} />
              <div>
                <p style={{ fontWeight: 600, fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
                  No Products Found
                </p>
                <p style={{ fontSize: '0.9rem' }}>Try clearing filters or searching for something else.</p>
              </div>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setSelectedCategory('all');
                  setMaxPrice(3000);
                  setSearchQuery('');
                }}
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <div className="products-grid" style={{ marginBottom: 0 }}>
              {filteredProducts.map((product) => {
                const isWishlisted = wishlist.includes(product.id);
                return (
                  <div
                    key={product.id}
                    className="glass-panel-glow product-card"
                    onClick={() => handleProductClick(product.id)}
                    style={{ cursor: 'pointer' }}
                  >
                    {/* Image wrap */}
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
                          Save ₹{(product.originalPrice - product.price).toLocaleString('en-IN')}
                        </div>
                      )}
                    </div>

                    {/* Content */}
                    <div className="product-card-info">
                      <div className="product-card-category">{product.category}</div>
                      <h3 className="product-card-title">{product.name}</h3>

                      {/* Ratings */}
                      <div className="rating-stars">
                        <span className="rating-value">{product.rating}</span>
                        <Star size={14} fill="currentColor" className="rating-value" />
                        <span className="rating-count">({product.reviewCount})</span>
                      </div>

                      {/* Footer */}
                      <div className="product-card-footer">
                        <div className="price-wrap">
                          {product.originalPrice && (
                            <span className="old-price">₹{product.originalPrice.toLocaleString('en-IN')}</span>
                          )}
                          <span className="current-price">₹{product.price.toLocaleString('en-IN')}</span>
                        </div>
                        {product.inStock ? (
                          <button
                            className="quick-add-btn"
                            onClick={(e) => handleQuickAdd(e, product)}
                            title="Add to Cart"
                          >
                            <Plus size={18} />
                          </button>
                        ) : (
                          <span style={{ fontSize: '0.8rem', color: '#ef4444', fontWeight: 600 }}>
                            Out of stock
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default Shop;
