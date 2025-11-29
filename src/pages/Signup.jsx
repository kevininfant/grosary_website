import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export function Signup() {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    
    signup({ email: formData.email, name: formData.name });
    toast.success('Account created successfully!');
    navigate('/');
  };

  return (
    <div className="container auth-page">
      <div className="auth-card animate-fade-in">
        <div className="auth-header">
          <div className="auth-icon">✨</div>
          <h2>Create Account</h2>
          <p className="auth-subtitle">Join Grosary for fresh food delivery</p>
        </div>
        
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Full Name</label>
            <input 
              type="text" 
              name="name"
              value={formData.name} 
              onChange={handleChange}
              placeholder="John Doe"
              required
            />
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              name="email"
              value={formData.email} 
              onChange={handleChange}
              placeholder="john@example.com"
              required
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input 
              type="password" 
              name="password"
              value={formData.password} 
              onChange={handleChange}
              placeholder="Create a password"
              required
            />
          </div>
          <div className="form-group">
            <label>Confirm Password</label>
            <input 
              type="password" 
              name="confirmPassword"
              value={formData.confirmPassword} 
              onChange={handleChange}
              placeholder="Confirm your password"
              required
            />
          </div>
          <button type="submit" className="btn btn-primary full-width">Sign Up</button>
        </form>
        
        <p className="auth-footer">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
      <style>{`
        .auth-page {
          min-height: 80vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: var(--spacing-xl) var(--spacing-md);
        }
        .auth-card {
          background: var(--color-surface);
          padding: var(--spacing-2xl);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-xl);
          width: 100%;
          max-width: 450px;
          text-align: center;
          border: 1px solid var(--color-border);
          backdrop-filter: blur(10px);
        }
        .auth-header {
          margin-bottom: var(--spacing-xl);
        }
        .auth-icon {
          font-size: 3rem;
          margin-bottom: var(--spacing-md);
          background: var(--color-background);
          width: 80px;
          height: 80px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          margin-left: auto;
          margin-right: auto;
        }
        .auth-card h2 {
          margin-bottom: var(--spacing-xs);
          color: var(--color-text-main);
          font-weight: 800;
        }
        .auth-subtitle {
          color: var(--color-text-muted);
        }
        .auth-form {
          text-align: left;
          margin-bottom: var(--spacing-lg);
        }
        .form-group {
          margin-bottom: var(--spacing-md);
        }
        .form-group label {
          display: block;
          margin-bottom: var(--spacing-xs);
          font-size: var(--font-size-sm);
          font-weight: 600;
          color: var(--color-text-main);
        }
        .form-group input {
          width: 100%;
          padding: var(--spacing-md);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          font-size: var(--font-size-base);
          background-color: var(--color-input-bg);
          color: var(--color-text-main);
          transition: all 0.2s;
        }
        .form-group input:focus {
          outline: none;
          border-color: var(--color-primary);
          box-shadow: 0 0 0 3px rgba(67, 56, 202, 0.1);
        }
        .full-width {
          width: 100%;
          padding: var(--spacing-md);
          font-size: var(--font-size-lg);
          margin-top: var(--spacing-md);
        }
        .auth-footer {
          font-size: var(--font-size-sm);
          color: var(--color-text-muted);
        }
        .auth-footer a {
          color: var(--color-primary);
          text-decoration: none;
          font-weight: 600;
        }
        .auth-footer a:hover {
          text-decoration: underline;
        }
        
        @media (max-width: 480px) {
          .auth-card {
            padding: var(--spacing-xl) var(--spacing-lg);
            box-shadow: none;
            background: transparent;
            border: none;
          }
          .auth-page {
            align-items: flex-start;
            padding-top: var(--spacing-2xl);
          }
        }
      `}</style>
    </div>
  );
}
