import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { X, Trash2, ShoppingCart, ArrowRight } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    applyCoupon,
    couponCode,
    discountPercentage,
    setCurrentView
  } = useCart();

  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState(false);
  const [couponSuccess, setCouponSuccess] = useState(false);

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountAmount = Math.round(subtotal * (discountPercentage / 100));
  const total = subtotal - discountAmount;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const success = applyCoupon(couponInput);
    if (success) {
      setCouponSuccess(true);
      setCouponError(false);
    } else {
      setCouponError(true);
      setCouponSuccess(false);
    }
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setCurrentView('checkout');
  };

  return (
    <div className={`cart-overlay ${isCartOpen ? 'open' : ''}`} onClick={() => setIsCartOpen(false)}>
      <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h3>Shopping Cart</h3>
          <button className="icon-btn" onClick={() => setIsCartOpen(false)}>
            <X size={20} />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="cart-empty">
            <ShoppingCart size={64} strokeWidth={1} />
            <div>
              <p style={{ fontWeight: 600, fontSize: '1.1rem', marginBottom: '0.5rem' }}>Your Cart is Empty</p>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Fill it with premium gadgets!</p>
            </div>
            <button className="btn btn-primary" onClick={() => { setIsCartOpen(false); setCurrentView('shop'); }}>
              Start Shopping
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item, idx) => (
                <div key={`${item.product.id}-${item.selectedColor}-${idx}`} className="cart-item">
                  <img src={item.product.image} alt={item.product.name} className="cart-item-img" />
                  <div className="cart-item-details">
                    <div>
                      <div className="cart-item-name">{item.product.name}</div>
                      <div className="cart-item-meta">
                        <span>Color:</span>
                        <div
                          className="color-dot-indicator"
                          style={{ backgroundColor: item.selectedColor }}
                        />
                      </div>
                    </div>
                    <div className="cart-item-price-row">
                      <div className="quantity-picker">
                        <button onClick={() => updateQuantity(item.product.id, item.selectedColor, item.quantity - 1)}>-</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.product.id, item.selectedColor, item.quantity + 1)}>+</button>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <span style={{ fontWeight: 700 }}>₹{(item.product.price * item.quantity).toLocaleString('en-IN')}</span>
                        <button
                          className="cart-item-remove"
                          onClick={() => removeFromCart(item.product.id, item.selectedColor)}
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-footer">
              {/* Coupon Form */}
              <form className="coupon-section" onSubmit={handleApplyCoupon}>
                <input
                  type="text"
                  placeholder="Enter Coupon (e.g. SUPER30)"
                  value={couponInput}
                  onChange={(e) => {
                    setCouponInput(e.target.value);
                    setCouponError(false);
                    setCouponSuccess(false);
                  }}
                  disabled={!!couponCode}
                />
                <button
                  type="submit"
                  className="btn btn-secondary"
                  style={{ borderRadius: '8px', padding: '0.5rem 1rem' }}
                  disabled={!!couponCode}
                >
                  Apply
                </button>
              </form>

              {couponSuccess && (
                <p style={{ color: '#10b981', fontSize: '0.85rem', marginTop: '-1rem', marginBottom: '1rem', fontWeight: 600 }}>
                  Coupon Applied! {discountPercentage}% discount.
                </p>
              )}
              {couponCode && !couponSuccess && (
                <p style={{ color: '#10b981', fontSize: '0.85rem', marginTop: '-1rem', marginBottom: '1rem', fontWeight: 600 }}>
                  Active Coupon: {couponCode} ({discountPercentage}% Off)
                </p>
              )}
              {couponError && (
                <p style={{ color: '#ef4444', fontSize: '0.85rem', marginTop: '-1rem', marginBottom: '1rem', fontWeight: 600 }}>
                  Invalid coupon. Try 'WELCOME20' or 'SUPER30'.
                </p>
              )}

              {/* Bill Summary */}
              <div className="bill-row">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              {discountAmount > 0 && (
                <div className="bill-row">
                  <span>Discount</span>
                  <span style={{ color: '#ef4444' }}>-₹{discountAmount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="bill-row total">
                <span>Total</span>
                <span>₹{total.toLocaleString('en-IN')}</span>
              </div>

              <button className="btn btn-primary" style={{ width: '100%', borderRadius: '12px' }} onClick={handleCheckout}>
                Proceed To Checkout <ArrowRight size={18} />
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
export default CartDrawer;
