import React, { createContext, useContext, useState, useEffect } from 'react';
import { type Product, PRODUCTS } from '../data/products';

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor: string;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
  shippingDetails: {
    fullName: string;
    email: string;
    address: string;
    city: string;
    zipCode: string;
  };
  status: 'Processing' | 'Shipped' | 'Out for Delivery' | 'Delivered';
  estimatedDelivery: string;
}

interface CartContextType {
  products: Product[];
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  currentView: 'home' | 'shop' | 'product-detail' | 'checkout' | 'orders';
  selectedProductId: string | null;
  couponCode: string;
  discountPercentage: number;
  isCartOpen: boolean;
  searchQuery: string;
  addToCart: (product: Product, quantity: number, color: string) => void;
  removeFromCart: (productId: string, color: string) => void;
  updateQuantity: (productId: string, color: string, quantity: number) => void;
  toggleWishlist: (productId: string) => void;
  applyCoupon: (code: string) => boolean;
  placeOrder: (shippingDetails: Order['shippingDetails']) => Order;
  setCurrentView: (view: 'home' | 'shop' | 'product-detail' | 'checkout' | 'orders') => void;
  setSelectedProductId: (id: string | null) => void;
  setIsCartOpen: (isOpen: boolean) => void;
  setSearchQuery: (q: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products] = useState<Product[]>(PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [currentView, setCurrentView] = useState<'home' | 'shop' | 'product-detail' | 'checkout' | 'orders'>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [couponCode, setCouponCode] = useState<string>('');
  const [discountPercentage, setDiscountPercentage] = useState<number>(0);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Load cart and wishlist from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('quickcart_cart');
    const savedWishlist = localStorage.getItem('quickcart_wishlist');
    const savedOrders = localStorage.getItem('quickcart_orders');
    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
    if (savedOrders) setOrders(JSON.parse(savedOrders));
  }, []);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('quickcart_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('quickcart_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('quickcart_orders', JSON.stringify(orders));
  }, [orders]);

  const addToCart = (product: Product, quantity: number, color: string) => {
    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex(
        (item) => item.product.id === product.id && item.selectedColor === color
      );

      if (existingItemIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingItemIndex].quantity += quantity;
        return newCart;
      }

      return [...prevCart, { product, quantity, selectedColor: color }];
    });
    // Trigger small animation notification/open drawer automatically
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string, color: string) => {
    setCart((prevCart) =>
      prevCart.filter((item) => !(item.product.id === productId && item.selectedColor === color))
    );
  };

  const updateQuantity = (productId: string, color: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, color);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId && item.selectedColor === color
          ? { ...item, quantity }
          : item
      )
    );
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prevWishlist) =>
      prevWishlist.includes(productId)
        ? prevWishlist.filter((id) => id !== productId)
        : [...prevWishlist, productId]
    );
  };

  const applyCoupon = (code: string): boolean => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'WELCOME20') {
      setCouponCode('WELCOME20');
      setDiscountPercentage(20);
      return true;
    } else if (cleanCode === 'SUPER30') {
      setCouponCode('SUPER30');
      setDiscountPercentage(30);
      return true;
    }
    return false;
  };

  const clearCart = () => {
    setCart([]);
    setCouponCode('');
    setDiscountPercentage(0);
  };

  const placeOrder = (shippingDetails: Order['shippingDetails']): Order => {
    const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
    const discount = Math.round(subtotal * (discountPercentage / 100));
    const total = subtotal - discount;

    const today = new Date();
    const estDelivery = new Date();
    estDelivery.setDate(today.getDate() + 4);

    const newOrder: Order = {
      id: 'QC-' + Math.floor(100000 + Math.random() * 900000),
      date: today.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      items: [...cart],
      subtotal,
      discount,
      total,
      shippingDetails,
      status: 'Processing',
      estimatedDelivery: estDelivery.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
    };

    setOrders((prevOrders) => [newOrder, ...prevOrders]);
    clearCart();
    return newOrder;
  };

  return (
    <CartContext.Provider
      value={{
        products,
        cart,
        wishlist,
        orders,
        currentView,
        selectedProductId,
        couponCode,
        discountPercentage,
        isCartOpen,
        searchQuery,
        addToCart,
        removeFromCart,
        updateQuantity,
        toggleWishlist,
        applyCoupon,
        placeOrder,
        setCurrentView,
        setSelectedProductId,
        setIsCartOpen,
        setSearchQuery,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
