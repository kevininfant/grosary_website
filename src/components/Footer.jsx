import React from 'react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="logo-icon">🥬</span>
              <span className="logo-text">Grosary</span>
            </Link>
            <p>Fresh groceries delivered to your doorstep. Quality you can trust, prices you'll love.</p>
            <div className="social-links">
              <a href="#" aria-label="Facebook">FB</a>
              <a href="#" aria-label="Twitter">TW</a>
              <a href="#" aria-label="Instagram">IG</a>
            </div>
          </div>
          
          <div className="footer-links">
            <h3>Shop</h3>
            <ul>
              <li><Link to="/">All Products</Link></li>
              <li><Link to="/?category=Produce">Produce</Link></li>
              <li><Link to="/?category=Bakery">Bakery</Link></li>
              <li><Link to="/?category=Pantry">Pantry</Link></li>
            </ul>
          </div>
          
          <div className="footer-links">
            <h3>Company</h3>
            <ul>
              <li><Link to="#">About Us</Link></li>
              <li><Link to="#">Careers</Link></li>
              <li><Link to="#">Privacy Policy</Link></li>
              <li><Link to="#">Terms of Service</Link></li>
            </ul>
          </div>
          
          <div className="footer-newsletter">
            <h3>Stay Updated</h3>
            <p>Subscribe to our newsletter for fresh deals.</p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Enter your email" />
              <button type="submit" className="btn btn-primary">Subscribe</button>
            </form>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Grosary Inc. All rights reserved.</p>
        </div>
      </div>
      
      <style>{`
        .footer {
          background: var(--glass-bg);
          backdrop-filter: blur(var(--glass-blur));
          -webkit-backdrop-filter: blur(var(--glass-blur));
          border-top: 1px solid var(--glass-border);
          padding: var(--spacing-2xl) 0 var(--spacing-lg);
          margin-top: auto;
          box-shadow: 0 -10px 30px rgba(67, 56, 202, 0.05);
        }
        .footer-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1.5fr;
          gap: var(--spacing-2xl);
          margin-bottom: var(--spacing-2xl);
        }
        .footer-brand p {
          color: var(--color-text-muted);
          margin: var(--spacing-md) 0;
          line-height: 1.6;
        }
        .footer-logo {
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          font-size: var(--font-size-xl);
          font-weight: 800;
          color: var(--color-primary);
          text-decoration: none;
          transition: var(--transition-3d);
        }
        .footer-logo:hover {
          transform: scale(1.05);
          filter: drop-shadow(0 0 10px rgba(67, 56, 202, 0.3));
        }
        .social-links {
          display: flex;
          gap: var(--spacing-md);
        }
        .social-links a {
          width: 36px;
          height: 36px;
          border-radius: 50%;
          background: var(--glass-bg);
          backdrop-filter: blur(8px);
          border: 1px solid var(--glass-border);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--color-text-main);
          text-decoration: none;
          font-weight: bold;
          font-size: var(--font-size-xs);
          transition: var(--transition-3d);
          box-shadow: var(--shadow-md);
        }
        .social-links a:hover {
          background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%);
          color: white;
          transform: translateY(-4px) scale(1.1);
          box-shadow: var(--shadow-lg);
        }
        .footer-links h3, .footer-newsletter h3 {
          font-size: var(--font-size-lg);
          font-weight: 700;
          margin-bottom: var(--spacing-lg);
          color: var(--color-text-main);
        }
        .footer-links ul {
          list-style: none;
          padding: 0;
        }
        .footer-links li {
          margin-bottom: var(--spacing-sm);
        }
        .footer-links a {
          color: var(--color-text-muted);
          text-decoration: none;
          transition: var(--transition-3d);
          display: inline-block;
        }
        .footer-links a:hover {
          color: var(--color-primary);
          transform: translateX(4px);
        }
        .newsletter-form {
          display: flex;
          gap: var(--spacing-sm);
        }
        .newsletter-form input {
          flex: 1;
          padding: var(--spacing-sm) var(--spacing-md);
          border: 1px solid var(--glass-border);
          border-radius: var(--radius-md);
          background: var(--glass-bg);
          backdrop-filter: blur(8px);
          transition: var(--transition-3d);
        }
        .newsletter-form input:focus {
          outline: none;
          border-color: var(--color-primary);
          box-shadow: 0 0 0 3px rgba(67, 56, 202, 0.1);
        }
        .newsletter-form button {
          box-shadow: var(--shadow-md);
          transition: var(--transition-3d);
        }
        .newsletter-form button:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-lg);
        }
        .footer-bottom {
          border-top: 1px solid var(--color-border);
          padding-top: var(--spacing-lg);
          text-align: center;
          color: var(--color-text-muted);
          font-size: var(--font-size-sm);
        }
        
        @media (max-width: 900px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: var(--spacing-xl);
          }
        }
        
        @media (max-width: 600px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: var(--spacing-xl);
            text-align: center;
          }
          .footer-brand {
            align-items: center;
            display: flex;
            flex-direction: column;
          }
          .footer-logo {
            justify-content: center;
          }
          .newsletter-form {
            flex-direction: column;
          }
        }
      `}</style>
    </footer>
  );
}
