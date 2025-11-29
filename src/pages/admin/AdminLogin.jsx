import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

export function AdminLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Hardcoded admin credentials
    if (email === 'admin@grosary.com' && password === 'admin') {
      login({ email, name: 'Admin' });
      toast.success('Welcome Admin!');
      // Small delay to ensure state updates
      setTimeout(() => {
        navigate('/admin/dashboard');
        setIsLoading(false);
      }, 100);
    } else {
      toast.error('Invalid admin credentials');
      setIsLoading(false);
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-card glass-card animate-fade-in">
        <div className="admin-icon">
          🔐
        </div>
        <h1>Admin Portal</h1>
        <p className="admin-subtitle">Secure access to Grosary management</p>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@grosary.com"
              required
            />
          </div>
          
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>
          
          <button type="submit" className="btn btn-primary btn-lg btn-admin" disabled={isLoading}>
            {isLoading ? '⏳ Logging in...' : '🚀 Access Dashboard'}
          </button>
        </form>
        
        <div className="admin-hint">
          <div className="hint-header">
            <span>💡</span>
            <strong>Demo Credentials</strong>
          </div>
          <div className="hint-content">
            <div className="credential-row">
              <span className="label">Email:</span>
              <code>admin@grosary.com</code>
            </div>
            <div className="credential-row">
              <span className="label">Password:</span>
              <code>admin</code>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .admin-login-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: var(--spacing-xl);
          position: relative;
          overflow: hidden;
        }
        .admin-login-page::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px);
          background-size: 50px 50px;
          animation: float 20s linear infinite;
        }
        .admin-login-card {
          background: var(--glass-bg);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          padding: var(--spacing-2xl);
          border-radius: var(--radius-2xl);
          box-shadow: var(--shadow-3d);
          max-width: 450px;
          width: 100%;
          border: 1px solid rgba(255, 255, 255, 0.2);
          position: relative;
          z-index: 1;
        }
        .admin-icon {
          font-size: 4rem;
          text-align: center;
          margin-bottom: var(--spacing-lg);
          filter: drop-shadow(0 4px 8px rgba(0,0,0,0.2));
        }
        .admin-login-card h1 {
          margin-bottom: var(--spacing-sm);
          color: var(--color-text-main);
          text-align: center;
          font-size: var(--font-size-3xl);
          font-weight: 800;
        }
        .admin-subtitle {
          color: var(--color-text-muted);
          margin-bottom: var(--spacing-2xl);
          text-align: center;
          font-size: var(--font-size-base);
        }
        .form-group {
          margin-bottom: var(--spacing-lg);
        }
        .form-group label {
          display: block;
          margin-bottom: var(--spacing-sm);
          color: var(--color-text-main);
          font-weight: 600;
          font-size: var(--font-size-sm);
        }
        .form-group input {
          width: 100%;
          padding: var(--spacing-md);
          border: 1px solid var(--glass-border);
          border-radius: var(--radius-md);
          background: var(--glass-bg);
          backdrop-filter: blur(8px);
          color: var(--color-text-main);
          font-size: var(--font-size-base);
          transition: var(--transition-3d);
        }
        .form-group input:focus {
          outline: none;
          border-color: var(--color-primary);
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
          transform: translateY(-2px);
        }
        .form-group input::placeholder {
          color: var(--color-text-muted);
        }
        .btn-admin {
          width: 100%;
          margin-top: var(--spacing-md);
          font-weight: 700;
          font-size: var(--font-size-lg);
          box-shadow: var(--shadow-3d);
          transition: var(--transition-3d);
        }
        .btn-admin:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-3d-hover);
        }
        .admin-hint {
          margin-top: var(--spacing-2xl);
          padding: var(--spacing-lg);
          background: rgba(99, 102, 241, 0.1);
          border-radius: var(--radius-lg);
          border: 1px solid rgba(99, 102, 241, 0.2);
        }
        .hint-header {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          margin-bottom: var(--spacing-md);
          color: var(--color-text-main);
        }
        .hint-header span {
          font-size: 1.25rem;
        }
        .hint-content {
          display: flex;
          flex-direction: column;
          gap: var(--spacing-sm);
        }
        .credential-row {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          font-size: var(--font-size-sm);
        }
        .credential-row .label {
          color: var(--color-text-muted);
          min-width: 80px;
        }
        .credential-row code {
          background: rgba(0, 0, 0, 0.2);
          padding: 4px 12px;
          border-radius: var(--radius-sm);
          color: var(--color-text-main);
          font-family: 'Courier New', monospace;
          font-size: var(--font-size-sm);
        }

        @media (max-width: 480px) {
          .admin-login-page {
            padding: var(--spacing-md);
          }
          .admin-login-card {
            padding: var(--spacing-xl);
          }
          .admin-icon {
            font-size: 3rem;
          }
          .admin-login-card h1 {
            font-size: var(--font-size-2xl);
          }
        }
      `}</style>
    </div>
  );
}
