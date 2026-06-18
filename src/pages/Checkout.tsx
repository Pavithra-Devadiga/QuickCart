import React, { useState } from 'react';
import { useCart, type Order } from '../context/CartContext';
import { CreditCard, ChevronRight, CheckCircle2, ArrowLeft } from 'lucide-react';

export const Checkout: React.FC = () => {
  const { cart, discountPercentage, placeOrder, setCurrentView } = useCart();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);

  // Form states
  const [shippingForm, setShippingForm] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    zipCode: '',
  });

  const [paymentForm, setPaymentForm] = useState({
    cardNumber: '',
    cardExpiry: '',
    cardCvv: '',
    cardName: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountAmount = Math.round(subtotal * (discountPercentage / 100));
  const total = subtotal - discountAmount;

  // Handle Input Changes
  const handleShippingChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setShippingForm({ ...shippingForm, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const handlePaymentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPaymentForm({ ...paymentForm, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  // Validate Step 1
  const validateShipping = () => {
    const newErrors: Record<string, string> = {};
    if (!shippingForm.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!shippingForm.email.trim() || !/\S+@\S+\.\S+/.test(shippingForm.email)) {
      newErrors.email = 'Valid email is required';
    }
    if (!shippingForm.address.trim()) newErrors.address = 'Address is required';
    if (!shippingForm.city.trim()) newErrors.city = 'City is required';
    if (!shippingForm.zipCode.trim() || shippingForm.zipCode.length < 5) {
      newErrors.zipCode = 'Valid zip code is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Validate Step 2
  const validatePayment = () => {
    const newErrors: Record<string, string> = {};
    if (!paymentForm.cardNumber.replace(/\s?/g, '').match(/^\d{16}$/)) {
      newErrors.cardNumber = 'Valid 16-digit card number is required';
    }
    if (!paymentForm.cardExpiry.match(/^(0[1-9]|1[0-2])\/?([0-9]{2})$/)) {
      newErrors.cardExpiry = 'Expiry (MM/YY) is required';
    }
    if (!paymentForm.cardCvv.match(/^\d{3}$/)) {
      newErrors.cardCvv = '3-digit CVV is required';
    }
    if (!paymentForm.cardName.trim()) {
      newErrors.cardName = 'Cardholder name is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      if (validateShipping()) setStep(2);
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 2) {
      if (validatePayment()) {
        const order = placeOrder(shippingForm);
        setCreatedOrder(order);
        setStep(3);
      }
    }
  };

  // Cart check
  if (cart.length === 0 && step !== 3) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '5rem 0' }}>
        <h2>No items in checkout</h2>
        <button className="btn btn-primary" onClick={() => setCurrentView('shop')} style={{ marginTop: '1.5rem' }}>
          Back to Shop
        </button>
      </div>
    );
  }

  return (
    <div className="container">
      {/* Wizard Header */}
      <div className="checkout-steps" style={{ maxWidth: '600px', margin: '0 auto 4rem' }}>
        <div className={`checkout-step ${step >= 1 ? 'active' : ''} ${step > 1 ? 'completed' : ''}`}>
          <div className="step-number">1</div>
          <span className="step-label">Shipping</span>
        </div>
        <div className={`checkout-step ${step >= 2 ? 'active' : ''} ${step > 2 ? 'completed' : ''}`}>
          <div className="step-number">2</div>
          <span className="step-label">Payment</span>
        </div>
        <div className={`checkout-step ${step === 3 ? 'active completed' : ''}`}>
          <div className="step-number">3</div>
          <span className="step-label">Confirmation</span>
        </div>
      </div>

      {step === 3 && createdOrder ? (
        /* SUCCESS PAGE */
        <div className="glass-panel checkout-success-card">
          <div className="success-icon-wrap">
            <CheckCircle2 size={40} />
          </div>
          <h1 className="success-title">Order Confirmed!</h1>
          <p className="success-desc">
            Thank you for shopping with us, <strong>{createdOrder.shippingDetails.fullName}</strong>. We've sent a receipt to {createdOrder.shippingDetails.email}.
          </p>
          <div>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', display: 'block', marginBottom: '0.5rem' }}>
              Your Order Reference
            </span>
            <div className="order-id-badge">{createdOrder.id}</div>
          </div>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', fontSize: '0.95rem' }}>
            Estimated delivery: <strong>{createdOrder.estimatedDelivery}</strong>
          </p>
          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
            <button className="btn btn-secondary" onClick={() => setCurrentView('orders')}>
              Track Order
            </button>
            <button className="btn btn-primary" onClick={() => setCurrentView('home')}>
              Continue Shopping
            </button>
          </div>
        </div>
      ) : (
        /* WIZARD FLOW */
        <div className="checkout-layout">
          {/* Form Side */}
          <div className="glass-panel" style={{ padding: '2.5rem' }}>
            {step === 1 ? (
              <form onSubmit={handleNextStep}>
                <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', fontWeight: 800, marginBottom: '2rem' }}>
                  Shipping Information
                </h2>

                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    name="fullName"
                    className="form-input"
                    value={shippingForm.fullName}
                    onChange={handleShippingChange}
                    placeholder="John Doe"
                  />
                  {errors.fullName && <p style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '0.25rem' }}>{errors.fullName}</p>}
                </div>

                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    className="form-input"
                    value={shippingForm.email}
                    onChange={handleShippingChange}
                    placeholder="johndoe@example.com"
                  />
                  {errors.email && <p style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '0.25rem' }}>{errors.email}</p>}
                </div>

                <div className="form-group">
                  <label className="form-label">Delivery Address</label>
                  <input
                    type="text"
                    name="address"
                    className="form-input"
                    value={shippingForm.address}
                    onChange={handleShippingChange}
                    placeholder="123 Science Way"
                  />
                  {errors.address && <p style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '0.25rem' }}>{errors.address}</p>}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">City</label>
                    <input
                      type="text"
                      name="city"
                      className="form-input"
                      value={shippingForm.city}
                      onChange={handleShippingChange}
                      placeholder="Silicon Valley"
                    />
                    {errors.city && <p style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '0.25rem' }}>{errors.city}</p>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">Zip Code</label>
                    <input
                      type="text"
                      name="zipCode"
                      className="form-input"
                      value={shippingForm.zipCode}
                      onChange={handleShippingChange}
                      placeholder="94016"
                    />
                    {errors.zipCode && <p style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '0.25rem' }}>{errors.zipCode}</p>}
                  </div>
                </div>

                <button type="submit" className="btn btn-primary" style={{ width: '100%', borderRadius: '10px', marginTop: '1rem' }}>
                  Proceed To Payment <ChevronRight size={18} />
                </button>
              </form>
            ) : (
              <form onSubmit={handlePlaceOrder}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                  <button type="button" className="icon-btn" onClick={() => setStep(1)} style={{ width: '2rem', height: '2rem' }}>
                    <ArrowLeft size={16} />
                  </button>
                  <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', fontWeight: 800, margin: 0 }}>
                    Payment Details
                  </h2>
                </div>

                <div className="form-group">
                  <label className="form-label">Cardholder Name</label>
                  <input
                    type="text"
                    name="cardName"
                    className="form-input"
                    value={paymentForm.cardName}
                    onChange={handlePaymentChange}
                    placeholder="JOHN DOE"
                  />
                  {errors.cardName && <p style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '0.25rem' }}>{errors.cardName}</p>}
                </div>

                <div className="form-group">
                  <label className="form-label">Card Number</label>
                  <input
                    type="text"
                    name="cardNumber"
                    className="form-input"
                    value={paymentForm.cardNumber}
                    onChange={handlePaymentChange}
                    placeholder="1234 5678 1234 5678"
                  />
                  {errors.cardNumber && <p style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '0.25rem' }}>{errors.cardNumber}</p>}
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Expiry Date</label>
                    <input
                      type="text"
                      name="cardExpiry"
                      className="form-input"
                      value={paymentForm.cardExpiry}
                      onChange={handlePaymentChange}
                      placeholder="MM/YY"
                    />
                    {errors.cardExpiry && <p style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '0.25rem' }}>{errors.cardExpiry}</p>}
                  </div>
                  <div className="form-group">
                    <label className="form-label">CVV</label>
                    <input
                      type="password"
                      name="cardCvv"
                      className="form-input"
                      value={paymentForm.cardCvv}
                      onChange={handlePaymentChange}
                      placeholder="•••"
                    />
                    {errors.cardCvv && <p style={{ color: '#ef4444', fontSize: '0.8rem', marginTop: '0.25rem' }}>{errors.cardCvv}</p>}
                  </div>
                </div>

                <button type="submit" className="btn btn-accent" style={{ width: '100%', borderRadius: '10px', marginTop: '1rem' }}>
                  <CreditCard size={18} /> Place Order - ₹{total.toLocaleString('en-IN')}
                </button>
              </form>
            )}
          </div>

          {/* Checkout Summary Side */}
          <div className="glass-panel checkout-summary-box">
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.25rem', fontWeight: 800, marginBottom: '1.5rem' }}>
              Order Summary
            </h3>

            <div className="summary-items">
              {cart.map((item, idx) => (
                <div key={idx} className="summary-item">
                  <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      style={{ width: '3rem', height: '3rem', borderRadius: '6px', objectFit: 'cover' }}
                    />
                    <div>
                      <p style={{ fontWeight: 600, maxWidth: '180px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {item.product.name}
                      </p>
                      <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                        Qty: {item.quantity} | {item.selectedColor}
                      </p>
                    </div>
                  </div>
                  <span style={{ fontWeight: 700 }}>₹{(item.product.price * item.quantity).toLocaleString('en-IN')}</span>
                </div>
              ))}
            </div>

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
            <div className="bill-row total" style={{ marginBottom: 0 }}>
              <span>Total</span>
              <span>₹{total.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default Checkout;
