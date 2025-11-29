import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export function Header({ cartCount, onCartClick }) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const handleLogout = () => {
    logout();
    setShowProfileMenu(false);
    navigate('/');
  };

  return (
    <header className="header">
      <div className="container flex items-center justify-between">
        <Link to="/" className="logo">
          <span className="logo-icon">🥬</span>
          <span className="logo-text">Grosary</span>
        </Link>
        
        <div className="header-actions">
          <button 
            className="btn btn-icon theme-btn" 
            onClick={toggleTheme}
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>

          {user ? (
            <div className="profile-menu-container">
              <button 
                className="btn btn-icon profile-btn"
                onClick={() => setShowProfileMenu(!showProfileMenu)}
              >
                <div className="avatar-placeholder">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              </button>
              
              {showProfileMenu && (
                <div className="profile-dropdown animate-fade-in">
                  <div className="profile-header">
                    <strong>{user.name}</strong>
                    <small>{user.email}</small>
                  </div>
                  <button onClick={handleLogout} className="dropdown-item text-danger">
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login" className="btn btn-sm btn-ghost">Login</Link>
          )}

          <button className="btn btn-icon cart-btn" onClick={onCartClick}>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            {cartCount > 0 && (
              <span className="cart-badge">{cartCount}</span>
            )}
          </button>
        </div>
      </div>
      <style>{`
        .header {
          background: var(--glass-bg);
          backdrop-filter: blur(var(--glass-blur));
          -webkit-backdrop-filter: blur(var(--glass-blur));
          border-bottom: 1px solid var(--glass-border);
          position: sticky;
          top: 0;
          z-index: 100;
          padding: var(--spacing-md) 0;
          box-shadow: var(--shadow-3d);
          transition: all 0.3s ease;
        }
        .logo {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          font-size: var(--font-size-xl);
          font-weight: 800;
          color: var(--color-primary);
          text-decoration: none;
          transition: var(--transition-3d);
        }
        .logo:hover {
          transform: scale(1.05);
          filter: drop-shadow(0 0 10px rgba(67, 56, 202, 0.3));
        }
        .logo-icon {
          font-size: 1.5rem;
          animation: float 3s ease-in-out infinite;
        }
        .header-actions {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
        }
        .cart-btn, .theme-btn {
          position: relative;
          transition: var(--transition-3d);
          background: var(--glass-bg);
          backdrop-filter: blur(8px);
          color: var(--color-text-main);
          border: 1px solid var(--glass-border);
          box-shadow: var(--shadow-md);
        }
        .cart-btn:hover, .theme-btn:hover {
          transform: translateY(-2px) scale(1.05);
          box-shadow: var(--shadow-lg);
          background: var(--color-surface);
        }
        .cart-btn:active, .theme-btn:active {
          transform: scale(0.95);
        }
        .cart-badge {
          position: absolute;
          top: -5px;
          right: -5px;
          background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
          color: white;
          font-size: 0.75rem;
          font-weight: bold;
          min-width: 20px;
          height: 20px;
          border-radius: var(--radius-full);
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid var(--color-surface);
          box-shadow: 0 2px 8px rgba(239, 68, 68, 0.4);
          animation: float 2s ease-in-out infinite;
        }
        .btn-ghost {
          color: var(--color-text-main);
          text-decoration: none;
          font-weight: 600;
          padding: var(--spacing-sm) var(--spacing-md);
          border-radius: var(--radius-md);
          transition: var(--transition-3d);
        }
        .btn-ghost:hover {
          color: var(--color-primary);
          background: var(--glass-bg);
          transform: translateY(-2px);
        }
        .profile-menu-container {
          position: relative;
        }
        .avatar-placeholder {
          width: 32px;
          height: 32px;
          background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%);
          color: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          font-size: 0.875rem;
          box-shadow: 0 4px 12px rgba(67, 56, 202, 0.3);
          transition: var(--transition-3d);
        }
        .profile-btn:hover .avatar-placeholder {
          transform: scale(1.1);
          box-shadow: 0 6px 16px rgba(67, 56, 202, 0.4);
        }
        .profile-dropdown {
          position: absolute;
          top: 100%;
          right: 0;
          margin-top: var(--spacing-sm);
          background: var(--glass-bg);
          backdrop-filter: blur(var(--glass-blur));
          -webkit-backdrop-filter: blur(var(--glass-blur));
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-3d);
          min-width: 200px;
          padding: var(--spacing-sm);
          border: 1px solid var(--glass-border);
          color: var(--color-text-main);
        }
        .profile-header {
          padding: var(--spacing-sm) var(--spacing-md);
          border-bottom: 1px solid var(--color-border);
          display: flex;
          flex-direction: column;
        }
        .profile-header small {
          color: var(--color-text-muted);
        }
        .dropdown-item {
          width: 100%;
          text-align: left;
          padding: var(--spacing-sm) var(--spacing-md);
          border-radius: var(--radius-sm);
          font-size: var(--font-size-sm);
          margin-top: var(--spacing-xs);
          color: var(--color-text-main);
          background: transparent;
          transition: var(--transition-3d);
        }
        .dropdown-item:hover {
          background: var(--color-background);
          transform: translateX(4px);
        }
        .text-danger {
          color: var(--color-danger);
        }
      `}</style>
    </header>
  );
}
