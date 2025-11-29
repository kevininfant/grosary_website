import React from 'react';
import { useShop } from '../../context/ShopContext';

export function Dashboard() {
  const { products, orders, cartTotal } = useShop();

  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const pendingOrders = orders.filter(o => o.status === 'Processing').length;

  return (
    <div className="admin-dashboard">
      <h1>Dashboard</h1>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📦</div>
          <div className="stat-info">
            <h3>{products.length}</h3>
            <p>Total Products</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">🛒</div>
          <div className="stat-info">
            <h3>{orders.length}</h3>
            <p>Total Orders</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">⏳</div>
          <div className="stat-info">
            <h3>{pendingOrders}</h3>
            <p>Pending Orders</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-info">
            <h3>${totalRevenue.toFixed(2)}</h3>
            <p>Total Revenue</p>
          </div>
        </div>
      </div>

      <div className="recent-orders">
        <h2>Recent Orders</h2>
        {orders.length === 0 ? (
          <p className="empty-state">No orders yet</p>
        ) : (
          <div className="orders-list">
            {orders.slice(0, 5).map(order => (
              <div key={order.id} className="order-item">
                <div>
                  <strong>Order #{order.id}</strong>
                  <p>{new Date(order.date).toLocaleString()}</p>
                </div>
                <div>
                  <span className={`status-badge ${order.status.toLowerCase()}`}>
                    {order.status}
                  </span>
                  <strong>${order.total.toFixed(2)}</strong>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        .admin-dashboard h1 {
          margin-bottom: var(--spacing-xl);
          color: var(--color-text-main);
        }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: var(--spacing-lg);
          margin-bottom: var(--spacing-2xl);
        }
        .stat-card {
          background: var(--color-surface);
          padding: var(--spacing-lg);
          border-radius: var(--radius-lg);
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
          box-shadow: var(--shadow-sm);
        }
        .stat-icon {
          font-size: 2.5rem;
        }
        .stat-info h3 {
          font-size: var(--font-size-2xl);
          color: var(--color-primary);
          margin-bottom: var(--spacing-xs);
        }
        .stat-info p {
          color: var(--color-text-muted);
          font-size: var(--font-size-sm);
        }
        .recent-orders {
          background: var(--color-surface);
          padding: var(--spacing-xl);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
        }
        .recent-orders h2 {
          margin-bottom: var(--spacing-lg);
          color: var(--color-text-main);
        }
        .empty-state {
          text-align: center;
          color: var(--color-text-muted);
          padding: var(--spacing-2xl);
        }
        .orders-list {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-md);
        }
        .order-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: var(--spacing-md);
          background: var(--color-background);
          border-radius: var(--radius-md);
        }
        .order-item p {
          color: var(--color-text-muted);
          font-size: var(--font-size-sm);
          margin-top: var(--spacing-xs);
        }
        .status-badge {
          padding: 4px 12px;
          border-radius: var(--radius-sm);
          font-size: var(--font-size-sm);
          font-weight: 600;
          margin-right: var(--spacing-md);
        }
        .status-badge.processing {
          background: #fef3c7;
          color: #92400e;
        }
        .status-badge.delivered {
          background: #d1fae5;
          color: #065f46;
        }
      `}</style>
    </div>
  );
}
