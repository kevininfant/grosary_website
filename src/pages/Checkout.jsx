import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

export function Checkout() {
  const navigate = useNavigate();
  const { cart, cartTotal, placeOrder } = useShop();
  const [step, setStep] = useState(1); // 1: Details, 2: Payment
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zip: '',
    cardNumber: '',
    expiry: '',
    cvv: '',
    deliveryMethod: 'standard'
  });

  if (cart.length === 0) {
    return (
      <div className="container empty-checkout">
        <h2>Your cart is empty</h2>
        <button className="btn btn-primary" onClick={() => navigate('/')}>Start Shopping</button>
      </div>
    );
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmitDetails = (e) => {
    e.preventDefault();
    setStep(2);
  };

  const handlePayment = async (e) => {
    e.preventDefault();
    setFormData(prev => ({ ...prev, processing: true }));
    
    // Simulate payment processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const deliveryFee = formData.deliveryMethod === 'express' ? 2.99 : 0;
    const result = await placeOrder({
      customerName: `${formData.firstName} ${formData.lastName}`,
      email: formData.email,
      phone: formData.phone,
      address: `${formData.address}, ${formData.city}, ${formData.zip}`,
      items: cart.map(item => ({
        product: item._id,
        name: item.name,
        price: item.price,
        quantity: item.quantity
      })),
      total: cartTotal + deliveryFee,
      deliveryMethod: formData.deliveryMethod
    });
    
    setFormData(prev => ({ ...prev, processing: false }));
    
    if (result.success) {
      navigate('/order-success', { state: { deliveryMethod: formData.deliveryMethod } });
    }
  };

  return (
    <div className="container checkout-page">
      <div className="checkout-grid">
        <div className="checkout-form-container">
          <div className="steps-indicator">
            <div className={`step ${step >= 1 ? 'active' : ''}`}>1. Delivery</div>
            <div className="step-line"></div>
            <div className={`step ${step >= 2 ? 'active' : ''}`}>2. Payment</div>
          </div>

          {step === 1 ? (
            <form onSubmit={handleSubmitDetails} className="checkout-form animate-fade-in">
              <h2>Delivery Details</h2>
              
              <div className="delivery-options">
                <h3>Delivery Method</h3>
                <div className="option-card" onClick={() => setFormData({...formData, deliveryMethod: 'standard'})}>
                  <input 
                    type="radio" 
                    name="deliveryMethod" 
                    checked={formData.deliveryMethod === 'standard'}
                    onChange={() => setFormData({...formData, deliveryMethod: 'standard'})}
                  />
                  <div className="option-info">
                    <span className="option-title">Standard Delivery</span>
                    <span className="option-desc">Scheduled Slot</span>
                  </div>
                  <span className="option-price">Free</span>
                </div>
                <div className="option-card" onClick={() => setFormData({...formData, deliveryMethod: 'express'})}>
                  <input 
                    type="radio" 
                    name="deliveryMethod" 
                    checked={formData.deliveryMethod === 'express'}
                    onChange={() => setFormData({...formData, deliveryMethod: 'express'})}
                  />
                  <div className="option-info">
                    <span className="option-title">Express Delivery ⚡</span>
                    <span className="option-desc">15-30 Minutes</span>
                  </div>
                  <span className="option-price">$2.99</span>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>First Name</label>
                  <input 
                    required 
                    type="text" 
                    name="firstName" 
                    value={formData.firstName} 
                    onChange={handleInputChange} 
                  />
                </div>
                <div className="form-group">
                  <label>Last Name</label>
                  <input 
                    required 
                    type="text" 
                    name="lastName" 
                    value={formData.lastName} 
                    onChange={handleInputChange} 
                  />
                </div>
              </div>
              <div className="form-group">
                <label>Email</label>
                <input 
                  required 
                  type="email" 
                  name="email" 
                  value={formData.email} 
                  onChange={handleInputChange} 
                />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input 
                  required 
                  type="tel" 
                  name="phone" 
                  value={formData.phone} 
                  onChange={handleInputChange} 
                />
              </div>
              <div className="form-group">
                <label>Address</label>
                <input 
                  required 
                  type="text" 
                  name="address" 
                  value={formData.address} 
                  onChange={handleInputChange} 
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>City</label>
                  <input 
                    required 
                    type="text" 
                    name="city" 
                    value={formData.city} 
                    onChange={handleInputChange} 
                  />
                </div>
                <div className="form-group">
                  <label>ZIP Code</label>
                  <input 
                    required 
                    type="text" 
                    name="zip" 
                    value={formData.zip} 
                    onChange={handleInputChange} 
                  />
                </div>
              </div>
              <button type="submit" className="btn btn-primary btn-lg full-width">
                Continue to Payment
              </button>
            </form>
          ) : (
            <form onSubmit={handlePayment} className="checkout-form animate-fade-in">
              <h2>Payment Method</h2>
              <div className="card-preview">
                <div className="card-chip"></div>
                <div className="card-number">{formData.cardNumber || '•••• •••• •••• ••••'}</div>
                <div className="card-details">
                  <span>{formData.firstName} {formData.lastName}</span>
                  <span>{formData.expiry || 'MM/YY'}</span>
                </div>
              </div>
              
              <div className="form-group">
                <label>Card Number</label>
                <input 
                  required 
                  type="text" 
                  name="cardNumber" 
                  placeholder="0000 0000 0000 0000"
                  maxLength="19"
                  value={formData.cardNumber} 
                  onChange={handleInputChange} 
                />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Expiry Date</label>
                  <input 
                    required 
                    type="text" 
                    name="expiry" 
                    placeholder="MM/YY"
                    maxLength="5"
                    value={formData.expiry} 
                    onChange={handleInputChange} 
                  />
                </div>
                <div className="form-group">
                  <label>CVV</label>
                  <input 
                    required 
                    type="text" 
                    name="cvv" 
                    placeholder="123"
                    maxLength="3"
                    value={formData.cvv} 
                    onChange={handleInputChange} 
                  />
                </div>
              </div>
              <div className="button-group">
                <button type="button" className="btn btn-secondary" onClick={() => setStep(1)}>
                  Back
                </button>
                <button type="submit" className="btn btn-primary btn-lg full-width">
                  Pay ${cartTotal.toFixed(2)}
                </button>
              </div>
            </form>
          )}
        </div>

        <div className="order-summary">
          <h3>Order Summary</h3>
          <div className="summary-items">
            {cart.map(item => (
              <div key={item.id} className="summary-item">
                <span>{item.name} x {item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="summary-total">
            <span>Total</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
        </div>
      </div>

      <style>{`
        .checkout-page {
          padding-top: var(--spacing-xl);
          padding-bottom: var(--spacing-2xl);
        }
        .checkout-grid {
          display: grid;
          grid-template-columns: 1fr 350px;
          gap: var(--spacing-2xl);
        }
        .steps-indicator {
          display: flex;
          align-items: center;
          margin-bottom: var(--spacing-xl);
        }
        .step {
          font-weight: 600;
          color: var(--color-text-muted);
        }
        .step.active {
          color: var(--color-primary);
        }
        .step-line {
          flex: 1;
          height: 2px;
          background: var(--color-border);
          margin: 0 var(--spacing-md);
        }
        .checkout-form {
          background: white;
          padding: var(--spacing-xl);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
        }
        .checkout-form h2 {
          margin-bottom: var(--spacing-lg);
        }
        .form-group {
          margin-bottom: var(--spacing-md);
        }
        .delivery-options {
          margin-bottom: var(--spacing-lg);
        }
        .delivery-options h3 {
          font-size: var(--font-size-base);
          margin-bottom: var(--spacing-md);
        }
        .option-card {
          display: flex;
          align-items: center;
          padding: var(--spacing-md);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          margin-bottom: var(--spacing-sm);
          cursor: pointer;
          transition: var(--transition-base);
        }
        .option-card:hover {
          border-color: var(--color-primary);
          background: var(--color-background);
        }
        .option-card input {
          margin-right: var(--spacing-md);
        }
        .option-info {
          flex: 1;
          display: flex;
          flex-direction: column;
        }
        .option-title {
          font-weight: 600;
          color: var(--color-text-main);
        }
        .option-desc {
          font-size: var(--font-size-sm);
          color: var(--color-text-muted);
        }
        .option-price {
          font-weight: 600;
          color: var(--color-primary);
        }
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--spacing-md);
        }
        .form-group label {
          display: block;
          margin-bottom: var(--spacing-xs);
          font-size: var(--font-size-sm);
          font-weight: 500;
        }
        .form-group input {
          width: 100%;
          padding: var(--spacing-md);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          font-size: var(--font-size-base);
        }
        .form-group input:focus {
          outline: none;
          border-color: var(--color-primary);
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
        }
        .full-width {
          width: 100%;
          margin-top: var(--spacing-md);
        }
        .order-summary {
          background: var(--color-background);
          padding: var(--spacing-lg);
          border-radius: var(--radius-lg);
          height: fit-content;
          position: sticky;
          top: 100px;
        }
        .summary-items {
          margin: var(--spacing-lg) 0;
          border-top: 1px solid var(--color-border);
          border-bottom: 1px solid var(--color-border);
          padding: var(--spacing-md) 0;
        }
        .summary-item {
          display: flex;
          justify-content: space-between;
          margin-bottom: var(--spacing-sm);
          font-size: var(--font-size-sm);
        }
        .summary-total {
          display: flex;
          justify-content: space-between;
          font-weight: 800;
          font-size: var(--font-size-xl);
        }
        .card-preview {
          background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
          color: white;
          padding: var(--spacing-lg);
          border-radius: var(--radius-lg);
          margin-bottom: var(--spacing-lg);
          aspect-ratio: 1.586;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .card-chip {
          width: 40px;
          height: 30px;
          background: #fbbf24;
          border-radius: 4px;
        }
        .card-number {
          font-family: monospace;
          font-size: 1.25rem;
          letter-spacing: 2px;
        }
        .card-details {
          display: flex;
          justify-content: space-between;
          font-size: var(--font-size-sm);
          text-transform: uppercase;
        }
        .button-group {
          display: flex;
          gap: var(--spacing-md);
        }
        .btn-secondary {
          background: var(--color-border);
          color: var(--color-text-main);
          padding: var(--spacing-md) var(--spacing-lg);
          border-radius: var(--radius-md);
          font-weight: 600;
        }
        @media (max-width: 768px) {
          .checkout-grid {
            grid-template-columns: 1fr;
          }
          .order-summary {
            position: static;
            order: -1;
          }
        }
      `}</style>
    </div>
  );
}
