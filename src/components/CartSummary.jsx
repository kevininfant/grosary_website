import React from 'react';
import { useNavigate } from 'react-router-dom';

export function CartSummary({ cartItems, onClose, isOpen, onUpdateQuantity, onRemoveItem }) {
  const navigate = useNavigate();
  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = () => {
    onClose();
    navigate('/checkout');
  };

  return (
    <>
      <div className={`cart-overlay ${isOpen ? 'open' : ''}`} onClick={onClose} />
      <div className={`cart-panel ${isOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h2>Your Cart ({cartItems.length})</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>

        <div className="cart-items">
          {cartItems.length === 0 ? (
            <div className="empty-cart">
              <span className="empty-icon">🛒</span>
              <p>Your cart is empty</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-img" />
                <div className="cart-item-info">
                  <h4>{item.name}</h4>
                  <p>${item.price.toFixed(2)}</p>
                  <div className="quantity-controls">
                    <button 
                      className="qty-btn"
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                    >
                      -
                    </button>
                    <span className="qty-value">{item.quantity}</span>
                    <button 
                      className="qty-btn"
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <div className="cart-item-actions">
                  <span className="cart-item-total">${(item.price * item.quantity).toFixed(2)}</span>
                  <button 
                    className="remove-btn"
                    onClick={() => onRemoveItem(item.id)}
                    aria-label="Remove item"
                  >
                    &times;
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="cart-footer">
          <div className="cart-total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button 
            className="btn btn-primary checkout-btn" 
            disabled={cartItems.length === 0}
            onClick={handleCheckout}
          >
            Checkout
          </button>
        </div>
      </div>
      <style>{`
        .cart-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.3s;
          z-index: 190;
          backdrop-filter: blur(2px);
        }
        .cart-overlay.open {
          opacity: 1;
          pointer-events: auto;
        }
        .cart-panel {
          position: fixed;
          top: 0;
          right: 0;
          bottom: 0;
          width: 100%;
          max-width: 400px;
          background: var(--color-surface);
          box-shadow: var(--shadow-xl);
          z-index: 200;
          transform: translateX(100%);
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          display: flex;
          flex-direction: column;
        }
        .cart-panel.open {
          transform: translateX(0);
        }
        .cart-header {
          padding: var(--spacing-lg);
          border-bottom: 1px solid var(--color-border);
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .close-btn {
          font-size: 1.5rem;
          line-height: 1;
          padding: var(--spacing-xs);
        }
        .cart-items {
          flex: 1;
          overflow-y: auto;
          padding: var(--spacing-lg);
        }
        .cart-item {
          display: flex;
          align-items: center;
          gap: var(--spacing-md);
          margin-bottom: var(--spacing-lg);
          animation: fadeIn 0.3s ease;
          padding-bottom: var(--spacing-md);
          border-bottom: 1px solid var(--color-border);
        }
        .cart-item:last-child {
          border-bottom: none;
        }
        .cart-item-img {
          width: 70px;
          height: 70px;
          border-radius: var(--radius-md);
          object-fit: cover;
        }
        .cart-item-info {
          flex: 1;
        }
        .cart-item-info h4 {
          font-size: var(--font-size-base);
          margin-bottom: 4px;
        }
        .cart-item-info p {
          color: var(--color-text-muted);
          font-size: var(--font-size-sm);
          margin-bottom: var(--spacing-xs);
        }
        .quantity-controls {
          display: flex;
          align-items: center;
          gap: var(--spacing-xs);
          background: var(--color-background);
          width: fit-content;
          border-radius: var(--radius-md);
          padding: 2px;
        }
        .qty-btn {
          width: 24px;
          height: 24px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
          color: var(--color-text-main);
          border-radius: var(--radius-sm);
        }
        .qty-btn:hover:not(:disabled) {
          background: white;
          box-shadow: var(--shadow-sm);
        }
        .qty-btn:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }
        .qty-value {
          font-size: var(--font-size-sm);
          font-weight: 600;
          min-width: 20px;
          text-align: center;
        }
        .cart-item-actions {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: var(--spacing-sm);
        }
        .cart-item-total {
          font-weight: 600;
        }
        .remove-btn {
          color: var(--color-text-muted);
          font-size: 1.25rem;
          line-height: 1;
          padding: 4px;
        }
        .remove-btn:hover {
          color: var(--color-danger);
          background: rgba(239, 68, 68, 0.1);
          border-radius: var(--radius-full);
        }
        .empty-cart {
          text-align: center;
          color: var(--color-text-muted);
          margin-top: var(--spacing-2xl);
        }
        .empty-icon {
          font-size: 3rem;
          display: block;
          margin-bottom: var(--spacing-md);
          opacity: 0.5;
        }
        .cart-footer {
          padding: var(--spacing-lg);
          border-top: 1px solid var(--color-border);
          background: var(--color-background);
        }
        .cart-total {
          display: flex;
          justify-content: space-between;
          font-size: var(--font-size-xl);
          font-weight: 800;
          margin-bottom: var(--spacing-md);
        }
        .checkout-btn {
          width: 100%;
          padding: var(--spacing-md);
          font-size: var(--font-size-lg);
        }
        .checkout-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        @media (max-width: 480px) {
          .cart-panel {
            max-width: 100%;
          }
        }
      `}</style>
    </>
  );
}

