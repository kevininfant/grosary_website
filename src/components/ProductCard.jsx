import React from 'react';
import { useNavigate } from 'react-router-dom';

export function ProductCard({ product, onAddToCart }) {
  const navigate = useNavigate();

  return (
    <div className="product-card card-3d animate-fade-in">
      <div className="product-image-container" onClick={() => navigate(`/product/${product.id}`)} style={{cursor: 'pointer'}}>
        <img src={product.image} alt={product.name} className="product-image" loading="lazy" />
        <div className="calorie-badge">
          {product.calories} cal
        </div>
        <button 
          className="add-btn-overlay"
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(product);
          }}
          aria-label={`Add ${product.name} to cart`}
        >
          +
        </button>
      </div>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name" onClick={() => navigate(`/product/${product.id}`)} style={{cursor: 'pointer'}}>{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <button 
            className="btn btn-primary btn-sm"
            onClick={() => onAddToCart(product)}
          >
            Add
          </button>
        </div>
      </div>
      <style>{`
        .product-card {
          background: var(--color-surface);
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          transition: var(--transition-base);
          border: 1px solid transparent;
        }
        .product-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
          border-color: var(--color-border);
        }
        .product-image-container {
          position: relative;
          aspect-ratio: 4/3;
          overflow: hidden;
        }
        .product-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .product-card:hover .product-image {
          transform: scale(1.05);
        }
        .calorie-badge {
          position: absolute;
          top: 10px;
          left: 10px;
          background: rgba(0, 0, 0, 0.6);
          color: white;
          padding: 4px 8px;
          border-radius: var(--radius-full);
          font-size: 0.75rem;
          font-weight: 600;
          backdrop-filter: blur(4px);
          z-index: 2;
        }
        .add-btn-overlay {
          position: absolute;
          bottom: 10px;
          right: 10px;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: white;
          color: var(--color-primary);
          font-size: 1.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--shadow-md);
          opacity: 0;
          transform: translateY(10px);
          transition: var(--transition-base);
        }
        .product-card:hover .add-btn-overlay {
          opacity: 1;
          transform: translateY(0);
        }
        .add-btn-overlay:hover {
          background: var(--color-primary);
          color: white;
        }
        .product-info {
          padding: var(--spacing-md);
        }
        .product-category {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--color-secondary);
          font-weight: 600;
        }
        .product-name {
          font-size: var(--font-size-lg);
          margin: var(--spacing-xs) 0;
          color: var(--color-text-main);
        }
        .product-description {
          font-size: var(--font-size-sm);
          color: var(--color-text-muted);
          margin-bottom: var(--spacing-md);
          line-height: 1.4;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .product-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: auto;
        }
        .product-price {
          font-size: var(--font-size-xl);
          font-weight: 700;
          color: var(--color-text-main);
        }
      `}</style>
    </div>
  );
}
