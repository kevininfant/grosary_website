import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { DeliveryMap } from '../components/DeliveryMap';

export function OrderSuccess() {
  const navigate = useNavigate();
  const location = useLocation();
  const deliveryMethod = location.state?.deliveryMethod || 'standard';
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (deliveryMethod === 'express') {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 0.5; // Simulate movement
        });
      }, 100);
      return () => clearInterval(interval);
    }
  }, [deliveryMethod]);

  return (
    <div className="container success-page">
      <div className="success-card animate-fade-in">
        <div className="success-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
          </svg>
        </div>
        <h1>Order Placed Successfully!</h1>
        <p>Thank you for shopping with Grosary. Your order is being processed.</p>
        
        {deliveryMethod === 'express' ? (
          <div className="map-tracker-container">
            <h3>⚡ Express Delivery Tracker</h3>
            <DeliveryMap progress={progress} />
            <div className="delivery-status">
              <p>Arriving in <strong>15-30 minutes</strong></p>
              <p className="status-text">
                {progress < 20 ? 'Order Packed' : 
                 progress < 50 ? 'Rider Picked Up' : 
                 progress < 90 ? 'On the Way' : 'Arriving Soon!'}
              </p>
            </div>
          </div>
        ) : (
          <div className="tracking-container">
            <h3>Order Tracking</h3>
            <div className="tracking-steps">
              <div className="track-step completed">
                <div className="dot"></div>
                <span>Order Placed</span>
              </div>
              <div className="track-line completed"></div>
              <div className="track-step active">
                <div className="dot"></div>
                <span>Processing</span>
              </div>
              <div className="track-line"></div>
              <div className="track-step">
                <div className="dot"></div>
                <span>Out for Delivery</span>
              </div>
              <div className="track-line"></div>
              <div className="track-step">
                <div className="dot"></div>
                <span>Delivered</span>
              </div>
            </div>
          </div>
        )}

        <button className="btn btn-primary btn-lg" onClick={() => navigate('/')}>
          Continue Shopping
        </button>
      </div>

      <style>{`
        .success-page {
          min-height: 80vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: var(--spacing-2xl) 0;
        }
        .success-card {
          background: white;
          padding: var(--spacing-2xl);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
          text-align: center;
          max-width: 600px;
          width: 100%;
          position: relative;
          z-index: 1;
        }
        .success-icon {
          color: var(--color-secondary);
          margin-bottom: var(--spacing-lg);
        }
        .success-card h1 {
          margin-bottom: var(--spacing-md);
          color: var(--color-text-main);
        }
        .success-card p {
          color: var(--color-text-muted);
          margin-bottom: var(--spacing-2xl);
        }
        .tracking-container, .map-tracker-container {
          margin-bottom: var(--spacing-2xl);
          text-align: left;
          background: var(--color-background);
          padding: var(--spacing-lg);
          border-radius: var(--radius-md);
        }
        .tracking-container h3, .map-tracker-container h3 {
          margin-bottom: var(--spacing-lg);
          text-align: center;
          font-size: var(--font-size-lg);
        }
        .tracking-steps {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .track-step {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: var(--spacing-xs);
          font-size: var(--font-size-sm);
          color: var(--color-text-muted);
          position: relative;
          z-index: 1;
        }
        .track-step.completed, .track-step.active {
          color: var(--color-primary);
          font-weight: 600;
        }
        .dot {
          width: 16px;
          height: 16px;
          background: var(--color-border);
          border-radius: 50%;
          border: 2px solid white;
        }
        .track-step.completed .dot {
          background: var(--color-primary);
        }
        .track-step.active .dot {
          background: white;
          border-color: var(--color-primary);
          box-shadow: 0 0 0 2px var(--color-primary);
        }
        .track-line {
          flex: 1;
          height: 2px;
          background: var(--color-border);
          margin: 0 -10px;
          margin-bottom: 20px;
        }
        .track-line.completed {
          background: var(--color-primary);
        }
        .delivery-status {
          text-align: center;
          margin-top: var(--spacing-md);
        }
        .status-text {
          color: var(--color-primary);
          font-weight: 600;
          margin-top: var(--spacing-xs);
        }
      `}</style>
    </div>
  );
}
