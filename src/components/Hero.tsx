import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingBag, ChevronLeft, ChevronRight } from 'lucide-react';

interface Slide {
  title: string;
  tag: string;
  desc: string;
  image: string;
  productId: string;
}

const SLIDES: Slide[] = [
  {
    tag: "Limited Time Offer 30% Off",
    title: "Experience Pure Sound",
    desc: "Your perfect headphones await. Immerse yourself in premium acoustics and smart active noise cancellation.",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1200&q=80",
    productId: "1"
  },
  {
    tag: "Exclusive Deal 40% Off",
    title: "Next-Level Gaming Starts Here",
    desc: "Discover PlayStation 5 today. Stunning graphics, haptic feedback, and lightning-fast loading speeds.",
    image: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=1200&q=80",
    productId: "2"
  },
  {
    tag: "Power Meets Elegance",
    title: "MacBook Pro M3 Max",
    desc: "Engineered for absolute performance. Experience beautiful liquid retina XDR screen and all-day battery life.",
    image: "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=1200&q=80",
    productId: "3"
  }
];

export const Hero: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const { setCurrentView, setSelectedProductId } = useCart();

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % SLIDES.length);
  };

  const handleShopNow = (productId: string) => {
    setSelectedProductId(productId);
    setCurrentView('product-detail');
  };

  return (
    <section className="hero">
      {SLIDES.map((slide, index) => (
        <div
          key={index}
          className={`hero-slide ${index === activeSlide ? 'active' : ''}`}
        >
          <div
            className="hero-slide-bg"
            style={{ backgroundImage: `url(${slide.image})` }}
          />
          <div className="hero-content">
            <span className="hero-tag">{slide.tag}</span>
            <h1 className="hero-title">{slide.title}</h1>
            <p className="hero-desc">{slide.desc}</p>
            <button
              className="btn btn-primary"
              onClick={() => handleShopNow(slide.productId)}
            >
              Shop Now <ShoppingBag size={18} />
            </button>
          </div>
        </div>
      ))}

      {/* Dots navigation */}
      <div className="hero-dots">
        {SLIDES.map((_, index) => (
          <div
            key={index}
            className={`hero-dot ${index === activeSlide ? 'active' : ''}`}
            onClick={() => setActiveSlide(index)}
          />
        ))}
      </div>

      {/* Chevron controls */}
      <div className="hero-controls">
        <button className="icon-btn" onClick={handlePrev}>
          <ChevronLeft size={20} />
        </button>
        <button className="icon-btn" onClick={handleNext}>
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  );
};
export default Hero;
