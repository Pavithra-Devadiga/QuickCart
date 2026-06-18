import React from 'react';
import { useCart } from '../context/CartContext';
import { FileText, Calendar } from 'lucide-react';

export const Orders: React.FC = () => {
  const { orders, setCurrentView } = useCart();

  return (
    <div className="container">
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.5rem', fontWeight: 800 }}>
          My Purchase History
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Track shipping progress and manage recent digital receipts
        </p>
      </div>

      {orders.length === 0 ? (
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
            maxWidth: '600px',
            margin: '0 auto 5rem',
          }}
        >
          <FileText size={48} strokeWidth={1} />
          <div>
            <p style={{ fontWeight: 600, fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
              No Orders Placed Yet
            </p>
            <p style={{ fontSize: '0.9rem' }}>Fill your cart with tech and place an order to see it here.</p>
          </div>
          <button className="btn btn-primary" onClick={() => setCurrentView('shop')}>
            Browse Products
          </button>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order.id} className="glass-panel order-card">
              {/* Card Header */}
              <div className="order-card-header">
                <div className="order-meta-info">
                  <div className="meta-item">
                    <span className="meta-label">Order Reference</span>
                    <span className="meta-value" style={{ fontFamily: 'monospace' }}>{order.id}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">Date Placed</span>
                    <span className="meta-value">{order.date}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-label">Total Amount</span>
                    <span className="meta-value" style={{ color: 'var(--text-primary)', fontWeight: 800 }}>
                      ₹{order.total.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <div className="order-status-badge processing">
                  <Calendar size={14} />
                  <span>{order.status}</span>
                </div>
              </div>

              {/* Card Body */}
              <div className="order-items-grid">
                {/* List of items */}
                <div className="order-items-list">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="order-item-row">
                      <img src={item.product.image} alt={item.product.name} className="order-item-img" />
                      <div style={{ flex: 1 }}>
                        <p style={{ fontWeight: 600, fontSize: '0.95rem' }}>{item.product.name}</p>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                          Color: {item.selectedColor} | Qty: {item.quantity}
                        </p>
                      </div>
                      <span style={{ fontWeight: 700 }}>₹{(item.product.price * item.quantity).toLocaleString('en-IN')}</span>
                    </div>
                  ))}
                </div>

                {/* Delivery Tracker Bar */}
                <div className="order-delivery-tracking">
                  <h4 className="tracker-title">Estimated Delivery: {order.estimatedDelivery}</h4>

                  {/* Visual Tracker Bar */}
                  <div style={{ position: 'relative', height: '4px', background: 'var(--border-color)', borderRadius: '99px', margin: '1rem 0' }}>
                    {/* Progress Fill */}
                    <div style={{ position: 'absolute', top: 0, left: 0, width: '25%', height: '100%', background: 'var(--accent-purple)', borderRadius: '99px' }} />

                    {/* Nodes */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', position: 'absolute', width: '100%', top: '-6px' }}>
                      <div
                        title="Processing"
                        style={{ width: '16px', height: '16px', borderRadius: '50%', background: 'var(--accent-purple)', border: '2px solid var(--bg-secondary)' }}
                      />
                      <div
                        title="Shipped"
                        style={{ width: '16px', height: '16px', borderRadius: '50%', background: 'var(--border-color)', border: '2px solid var(--bg-secondary)' }}
                      />
                      <div
                        title="Out for Delivery"
                        style={{ width: '16px', height: '16px', borderRadius: '50%', background: 'var(--border-color)', border: '2px solid var(--bg-secondary)' }}
                      />
                      <div
                        title="Delivered"
                        style={{ width: '16px', height: '16px', borderRadius: '50%', background: 'var(--border-color)', border: '2px solid var(--bg-secondary)' }}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    <span>Processing</span>
                    <span>Shipped</span>
                    <span>Out for delivery</span>
                    <span>Delivered</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
export default Orders;
