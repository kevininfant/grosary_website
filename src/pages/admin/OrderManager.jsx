import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';

export function OrderManager() {
  const { orders, updateOrderStatus } = useShop();
  const [expandedOrder, setExpandedOrder] = useState(null);

  const handleStatusChange = (orderId, newStatus) => {
    updateOrderStatus(orderId, newStatus);
  };

  const toggleOrderDetails = (orderId) => {
    setExpandedOrder(expandedOrder === orderId ? null : orderId);
  };

  return (
    <div className="order-manager">
      <div className="manager-header">
        <h1>📦 Order Management</h1>
        <div className="order-stats">
          <div className="stat-badge">
            <span className="stat-number">{orders.length}</span>
            <span className="stat-label">Total Orders</span>
          </div>
          <div className="stat-badge">
            <span className="stat-number">{orders.filter(o => o.status === 'Processing').length}</span>
            <span className="stat-label">Pending</span>
          </div>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="empty-state glass-card">
          <div className="empty-icon">📭</div>
          <h3>No orders yet</h3>
          <p>Orders will appear here when customers make purchases</p>
        </div>
      ) : (
        <div className="orders-grid">
          {orders.map(order => (
            <div key={order.id} className="order-card glass-card">
              <div className="order-header" onClick={() => toggleOrderDetails(order.id)}>
                <div className="order-info">
                  <h3>Order #{order.id}</h3>
                  <p className="order-date">📅 {new Date(order.date).toLocaleString()}</p>
                </div>
                <div className="order-summary">
                  <div className="order-total">${order.total.toFixed(2)}</div>
                  <span className={`status-badge ${order.status.toLowerCase().replace(' ', '-')}`}>
                    {order.status}
                  </span>
                </div>
              </div>

              {expandedOrder === order.id && (
                <div className="order-expanded animate-fade-in">
                  <div className="details-grid">
                    {/* Customer Information */}
                    <div className="detail-section">
                      <h4>👤 Customer Details</h4>
                      <div className="detail-item">
                        <span className="detail-label">Name:</span>
                        <span className="detail-value">{order.customerName}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Email:</span>
                        <span className="detail-value">{order.email}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Phone:</span>
                        <span className="detail-value">{order.phone}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Address:</span>
                        <span className="detail-value">{order.address}</span>
                      </div>
                    </div>

                    {/* Payment Information */}
                    <div className="detail-section">
                      <h4>💳 Payment Details</h4>
                      <div className="detail-item">
                        <span className="detail-label">Payment Method:</span>
                        <span className="detail-value">💳 Credit Card</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Transaction ID:</span>
                        <span className="detail-value">TXN{order.id}ABC123</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Payment Status:</span>
                        <span className="payment-status success">✓ Paid</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Delivery:</span>
                        {order.deliveryMethod === 'express' ? (
                          <span className="express-badge">⚡ Express (15-30 min)</span>
                        ) : (
                          <span className="detail-value">🚚 Standard</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="order-items-section">
                    <h4>🛒 Order Items</h4>
                    <div className="items-list">
                      {order.items.map(item => (
                        <div key={item.id} className="order-item">
                          <div className="item-info">
                            <span className="item-name">{item.name}</span>
                            <span className="item-quantity">Qty: {item.quantity}</span>
                          </div>
                          <span className="item-price">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                    <div className="order-total-row">
                      <span>Total Amount:</span>
                      <span className="total-amount">${order.total.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Status Control */}
                  <div className="order-status-control">
                    <label>Update Status:</label>
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                      className={`status-select ${order.status.toLowerCase().replace(' ', '-')}`}
                    >
                      <option value="Processing">Processing</option>
                      <option value="Packed">Packed</option>
                      <option value="Out for Delivery">Out for Delivery</option>
                      <option value="Delivered">Delivered</option>
                    </select>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <style>{`
        .order-manager {
          max-width: 1200px;
        }
        .manager-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--spacing-xl);
          flex-wrap: wrap;
          gap: var(--spacing-md);
        }
        .manager-header h1 {
          color: var(--color-text-main);
          font-size: var(--font-size-2xl);
        }
        .order-stats {
          display: flex;
          gap: var(--spacing-md);
        }
        .stat-badge {
          background: var(--glass-bg);
          backdrop-filter: blur(8px);
          padding: var(--spacing-md) var(--spacing-lg);
          border-radius: var(--radius-lg);
          border: 1px solid var(--glass-border);
          display: flex;
          flex-direction: column;
          align-items: center;
          box-shadow: var(--shadow-md);
        }
        .stat-number {
          font-size: var(--font-size-2xl);
          font-weight: 800;
          color: var(--color-primary);
        }
        .stat-label {
          font-size: var(--font-size-sm);
          color: var(--color-text-muted);
        }
        .empty-state {
          padding: var(--spacing-2xl);
          text-align: center;
          color: var(--color-text-muted);
        }
        .empty-icon {
          font-size: 4rem;
          margin-bottom: var(--spacing-lg);
        }
        .empty-state h3 {
          color: var(--color-text-main);
          margin-bottom: var(--spacing-sm);
        }
        .orders-grid {
          display: grid;
          gap: var(--spacing-lg);
        }
        .order-card {
          background: var(--glass-bg);
          backdrop-filter: blur(var(--glass-blur));
          padding: var(--spacing-xl);
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-3d);
          border: 1px solid var(--glass-border);
          transition: var(--transition-3d);
        }
        .order-card:hover {
          box-shadow: var(--shadow-3d-hover);
        }
        .order-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          cursor: pointer;
          padding-bottom: var(--spacing-md);
          border-bottom: 1px solid var(--color-border);
        }
        .order-info h3 {
          color: var(--color-text-main);
          margin-bottom: var(--spacing-xs);
          font-size: var(--font-size-lg);
        }
        .order-date {
          color: var(--color-text-muted);
          font-size: var(--font-size-sm);
        }
        .order-summary {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: var(--spacing-sm);
        }
        .order-total {
          font-size: var(--font-size-xl);
          font-weight: 700;
          color: var(--color-primary);
        }
        .status-badge {
          padding: 4px 12px;
          border-radius: var(--radius-sm);
          font-size: var(--font-size-sm);
          font-weight: 600;
        }
        .status-badge.processing {
          background: #fef3c7;
          color: #92400e;
        }
        .status-badge.packed {
          background: #dbeafe;
          color: #1e40af;
        }
        .status-badge.out-for-delivery {
          background: #fce7f3;
          color: #9f1239;
        }
        .status-badge.delivered {
          background: #d1fae5;
          color: #065f46;
        }
        .order-expanded {
          margin-top: var(--spacing-lg);
          padding-top: var(--spacing-lg);
        }
        .details-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--spacing-lg);
          margin-bottom: var(--spacing-lg);
        }
        .detail-section {
          background: rgba(0, 0, 0, 0.05);
          padding: var(--spacing-lg);
          border-radius: var(--radius-md);
        }
        .detail-section h4 {
          margin-bottom: var(--spacing-md);
          color: var(--color-text-main);
          font-size: var(--font-size-base);
        }
        .detail-item {
          display: flex;
          justify-content: space-between;
          padding: var(--spacing-sm) 0;
          border-bottom: 1px solid var(--color-border);
        }
        .detail-item:last-child {
          border-bottom: none;
        }
        .detail-label {
          color: var(--color-text-muted);
          font-size: var(--font-size-sm);
        }
        .detail-value {
          color: var(--color-text-main);
          font-weight: 600;
          font-size: var(--font-size-sm);
        }
        .payment-status.success {
          color: #059669;
          font-weight: 700;
        }
        .express-badge {
          background: #fef3c7;
          color: #92400e;
          padding: 2px 8px;
          border-radius: var(--radius-sm);
          font-size: var(--font-size-sm);
          font-weight: 600;
        }
        .order-items-section {
          background: rgba(0, 0, 0, 0.05);
          padding: var(--spacing-lg);
          border-radius: var(--radius-md);
          margin-bottom: var(--spacing-lg);
        }
        .order-items-section h4 {
          margin-bottom: var(--spacing-md);
          color: var(--color-text-main);
        }
        .items-list {
          margin-bottom: var(--spacing-md);
        }
        .order-item {
          display: flex;
          justify-content: space-between;
          padding: var(--spacing-sm) 0;
          border-bottom: 1px solid var(--color-border);
        }
        .order-item:last-child {
          border-bottom: none;
        }
        .item-info {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .item-name {
          color: var(--color-text-main);
          font-weight: 600;
        }
        .item-quantity {
          color: var(--color-text-muted);
          font-size: var(--font-size-sm);
        }
        .item-price {
          color: var(--color-primary);
          font-weight: 700;
        }
        .order-total-row {
          display: flex;
          justify-content: space-between;
          padding-top: var(--spacing-md);
          border-top: 2px solid var(--color-border);
          font-weight: 700;
          color: var(--color-text-main);
        }
        .total-amount {
          color: var(--color-primary);
          font-size: var(--font-size-lg);
        }
        .order-status-control {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
        }
        .order-status-control label {
          font-weight: 600;
          color: var(--color-text-main);
        }
        .status-select {
          flex: 1;
          padding: var(--spacing-sm) var(--spacing-md);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          font-size: var(--font-size-base);
          font-weight: 600;
          cursor: pointer;
          transition: var(--transition-3d);
        }
        .status-select:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }
        .status-select.processing {
          background: #fef3c7;
          color: #92400e;
        }
        .status-select.packed {
          background: #dbeafe;
          color: #1e40af;
        }
        .status-select.out-for-delivery {
          background: #fce7f3;
          color: #9f1239;
        }
        .status-select.delivered {
          background: #d1fae5;
          color: #065f46;
        }

        @media (max-width: 768px) {
          .details-grid {
            grid-template-columns: 1fr;
          }
          .order-stats {
            width: 100%;
            justify-content: space-around;
          }
        }

        @media (max-width: 480px) {
          .order-header {
            flex-direction: column;
            gap: var(--spacing-md);
          }
          .order-summary {
            align-items: flex-start;
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
