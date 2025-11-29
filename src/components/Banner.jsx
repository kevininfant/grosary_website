import React from 'react';

export function Banner() {
  return (
    <div className="banner-container animate-fade-in">
      <div className="banner-content">
        <span className="banner-badge">Free Delivery on First Order</span>
        <h1 className="banner-title">Fresh & Organic <br/>Groceries Delivered</h1>
        <p className="banner-subtitle">Shop the best quality produce, bakery items, and pantry essentials from the comfort of your home.</p>
        <button className="btn btn-primary btn-lg">Shop Now</button>
      </div>
      <div className="banner-image-wrapper">
        <img 
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80" 
          alt="Fresh Vegetables" 
          className="banner-image"
        />
        <div className="floating-card card-1">
          <span>🥬</span>
          <div>
            <strong>100% Organic</strong>
            <small>Certified products</small>
          </div>
        </div>
        <div className="floating-card card-2">
          <span>🚚</span>
          <div>
            <strong>Fast Delivery</strong>
            <small>Within 2 hours</small>
          </div>
        </div>
      </div>
      
      <style>{`
        .banner-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--spacing-2xl);
          align-items: center;
          padding: var(--spacing-2xl) 0;
          margin-bottom: var(--spacing-2xl);
          min-height: 500px;
        }
        .banner-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }
        .banner-badge {
          background: rgba(37, 99, 235, 0.1);
          color: var(--color-primary);
          padding: var(--spacing-xs) var(--spacing-md);
          border-radius: var(--radius-full);
          font-weight: 600;
          font-size: var(--font-size-sm);
          margin-bottom: var(--spacing-md);
        }
        .banner-title {
          font-size: 3.5rem;
          line-height: 1.1;
          margin-bottom: var(--spacing-md);
          background: linear-gradient(135deg, var(--color-text-main) 0%, #1e293b 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          letter-spacing: -0.02em;
        }
        .banner-subtitle {
          font-size: var(--font-size-lg);
          color: var(--color-text-muted);
          margin-bottom: var(--spacing-xl);
          line-height: 1.6;
          max-width: 90%;
        }
        .banner-image-wrapper {
          position: relative;
          display: flex;
          justify-content: center;
        }
        .banner-image {
          width: 100%;
          max-width: 500px;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-xl);
          transform: rotate(2deg);
          transition: transform 0.3s ease;
        }
        .banner-image:hover {
          transform: rotate(0deg) scale(1.02);
        }
        .floating-card {
          position: absolute;
          background: white;
          padding: var(--spacing-md);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-lg);
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
          animation: float 3s ease-in-out infinite;
          z-index: 10;
        }
        .card-1 {
          top: 10%;
          left: 0;
          animation-delay: 0s;
        }
        .card-2 {
          bottom: 10%;
          right: 0;
          animation-delay: 1.5s;
        }
        .floating-card span {
          font-size: 1.5rem;
          background: var(--color-background);
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
        }
        .floating-card div {
          display: flex;
          flex-direction: column;
        }
        .floating-card strong {
          font-size: var(--font-size-sm);
        }
        .floating-card small {
          font-size: var(--font-size-xs);
          color: var(--color-text-muted);
        }
        
        @keyframes float {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
        
        @media (max-width: 900px) {
          .banner-container {
            grid-template-columns: 1fr;
            text-align: center;
            gap: var(--spacing-xl);
          }
          .banner-content {
            align-items: center;
          }
          .banner-subtitle {
            max-width: 100%;
          }
          .banner-title {
            font-size: 2.5rem;
          }
          .banner-image-wrapper {
            order: -1;
          }
          .banner-image {
            max-width: 80%;
          }
        }
        @media (max-width: 480px) {
          .banner-title {
            font-size: 2rem;
          }
          .floating-card {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}
