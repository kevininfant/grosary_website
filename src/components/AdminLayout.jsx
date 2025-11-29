import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function AdminLayout() {
  const { logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="admin-layout">
      {/* Mobile Menu Toggle */}
      <button 
        className="mobile-menu-toggle" 
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        aria-label="Toggle Menu"
      >
        {isMobileMenuOpen ? '✕' : '☰'}
      </button>

      <aside className={`admin-sidebar ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
        <div className="admin-logo">
          <h2>Grosary Admin</h2>
        </div>
        <nav className="admin-nav">
          <Link 
            to="/admin/dashboard" 
            className={location.pathname === '/admin/dashboard' ? 'active' : ''}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            📊 Dashboard
          </Link>
          <Link 
            to="/admin/products" 
            className={location.pathname === '/admin/products' ? 'active' : ''}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            📦 Products
          </Link>
          <Link 
            to="/admin/orders" 
            className={location.pathname === '/admin/orders' ? 'active' : ''}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            🛒 Orders
          </Link>
        </nav>
        <div className="admin-footer">
          <button onClick={handleLogout} className="btn-logout">Logout</button>
        </div>
      </aside>
      <main className="admin-content">
        <Outlet />
      </main>
      <style>{`
        .admin-layout {
          display: flex;
          min-height: 100vh;
          background: var(--color-background);
          position: relative;
        }
        .mobile-menu-toggle {
          display: none;
          position: fixed;
          top: var(--spacing-md);
          left: var(--spacing-md);
          z-index: 1001;
          background: var(--color-primary);
          color: white;
          border: none;
          width: 44px;
          height: 44px;
          border-radius: var(--radius-md);
          font-size: 1.5rem;
          cursor: pointer;
          box-shadow: var(--shadow-lg);
          transition: var(--transition-3d);
        }
        .mobile-menu-toggle:hover {
          transform: scale(1.05);
          box-shadow: var(--shadow-xl);
        }
        .admin-sidebar {
          width: 250px;
          background: var(--color-surface);
          border-right: 1px solid var(--color-border);
          display: flex;
          flex-direction: column;
          padding: var(--spacing-lg);
          transition: transform 0.3s ease;
        }
        .admin-logo {
          margin-bottom: var(--spacing-2xl);
          color: var(--color-primary);
        }
        .admin-logo h2 {
          font-size: var(--font-size-xl);
        }
        .admin-nav {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-sm);
          flex: 1;
        }
        .admin-nav a {
          padding: var(--spacing-md);
          border-radius: var(--radius-md);
          color: var(--color-text-muted);
          font-weight: 500;
          transition: all 0.2s;
          text-decoration: none;
        }
        .admin-nav a:hover, .admin-nav a.active {
          background: var(--color-primary);
          color: white;
          transform: translateX(4px);
        }
        .admin-content {
          flex: 1;
          padding: var(--spacing-2xl);
          overflow-y: auto;
        }
        .btn-logout {
          width: 100%;
          padding: var(--spacing-md);
          background: transparent;
          border: 1px solid var(--color-border);
          color: var(--color-text-main);
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: all 0.2s;
          font-weight: 600;
        }
        .btn-logout:hover {
          background: #ef4444;
          color: white;
          border-color: #ef4444;
        }

        /* Mobile Responsive */
        @media (max-width: 768px) {
          .mobile-menu-toggle {
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .admin-sidebar {
            position: fixed;
            top: 0;
            left: 0;
            height: 100vh;
            z-index: 1000;
            transform: translateX(-100%);
            box-shadow: var(--shadow-xl);
          }
          .admin-sidebar.mobile-open {
            transform: translateX(0);
          }
          .admin-content {
            padding: var(--spacing-xl) var(--spacing-md);
            padding-top: 70px;
          }
        }

        @media (max-width: 480px) {
          .admin-sidebar {
            width: 80%;
            max-width: 280px;
          }
          .admin-content {
            padding: var(--spacing-lg) var(--spacing-sm);
            padding-top: 70px;
          }
        }
      `}</style>
    </div>
  );
}
