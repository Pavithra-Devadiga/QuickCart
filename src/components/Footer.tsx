import React from 'react';
import { useCart } from '../context/CartContext';
import { SHOP_INFO } from '../data/products';
import { ShoppingBag, Mail, Phone, MapPin, Send } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setCurrentView } = useCart();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for subscribing! You will receive 20% off your next purchase.');
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Logo & Description */}
          <div className="footer-logo-wrap">
            <div className="logo" onClick={() => setCurrentView('home')}>
              <ShoppingBag size={24} strokeWidth={2.5} />
              <span>{SHOP_INFO.name}</span>
            </div>
            <p>
              Experience the future of electronics shopping. We bring you hand-picked premium gadgets, from noise-cancelling headphones to powerhouse gaming systems.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="footer-heading">Company</h4>
            <ul className="footer-links">
              <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentView('home'); }}>Home</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentView('shop'); }}>Shop All Products</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentView('orders'); }}>My Orders</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); alert("QuickCart Premium - Designed for top performance and aesthetics."); }}>About Us</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="footer-heading">Get in touch</h4>
            <div className="footer-contact-item">
              <Mail size={16} />
              <span>{SHOP_INFO.email}</span>
            </div>
            <div className="footer-contact-item">
              <Phone size={16} />
              <span>{SHOP_INFO.phone}</span>
            </div>
            <div className="footer-contact-item">
              <MapPin size={16} />
              <span>{SHOP_INFO.address}</span>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="footer-heading">Subscribe now & get 20% off</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.25rem', lineHeight: 1.5 }}>
              Stay updated on exclusive releases and limited discount events.
            </p>
            <form className="subscribe-form" onSubmit={handleSubscribe} style={{ maxWidth: '100%' }}>
              <input type="email" placeholder="Your email address" required style={{ padding: '0.6rem 1rem', fontSize: '0.875rem' }} />
              <button type="submit" className="btn btn-primary" style={{ padding: '0.6rem 1rem', borderRadius: '9999px' }}>
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div>{SHOP_INFO.copyright}</div>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <a href="#" onClick={(e) => e.preventDefault()}>Privacy Policy</a>
            <a href="#" onClick={(e) => e.preventDefault()}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
