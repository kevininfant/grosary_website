import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

export function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart } = useShop();
  
  const product = products.find(p => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="container error-container">
        <h2>Product not found</h2>
        <button className="btn btn-primary" onClick={() => navigate('/')}>Back to Home</button>
      </div>
    );
  }

  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="container product-details-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        &larr; Back
      </button>

      <div className="product-main">
        <div className="product-image-large">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="product-info-large">
          <span className="category-tag">{product.category}</span>
          <h1>{product.name}</h1>
          <p className="price-large">${product.price.toFixed(2)}</p>
          <p className="description-large">{product.description}</p>
          
          <div className="nutrition-info">
            <h3>Nutrition Facts (per 100g)</h3>
            <div className="nutrition-grid">
              <div className="nutrition-item">
                <span>Calories</span>
                <strong>{product.calories}</strong>
              </div>
              <div className="nutrition-item">
                <span>Protein</span>
                <strong>2.5g</strong>
              </div>
              <div className="nutrition-item">
                <span>Carbs</span>
                <strong>15g</strong>
              </div>
              <div className="nutrition-item">
                <span>Fat</span>
                <strong>0.5g</strong>
              </div>
            </div>
          </div>

          <button 
            className="btn btn-primary btn-lg add-cart-large"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <div className="related-products">
          <h2>You might also like</h2>
          <div className="related-grid">
            {relatedProducts.map(p => (
              <div key={p.id} className="related-card" onClick={() => navigate(`/product/${p.id}`)}>
                <img src={p.image} alt={p.name} />
                <div className="related-info">
                  <h4>{p.name}</h4>
                  <p>${p.price.toFixed(2)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <style>{`
        .product-details-page {
          padding-top: var(--spacing-xl);
          padding-bottom: var(--spacing-2xl);
        }
        .back-btn {
          margin-bottom: var(--spacing-lg);
          color: var(--color-text-muted);
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: var(--spacing-xs);
        }
        .back-btn:hover {
          color: var(--color-primary);
        }
        .product-main {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--spacing-2xl);
          margin-bottom: var(--spacing-2xl);
        }
        .product-image-large {
          border-radius: var(--radius-lg);
          overflow: hidden;
          background: white;
          box-shadow: var(--shadow-md);
        }
        .product-image-large img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          max-height: 500px;
        }
        .product-info-large {
          display: flex;
          flex-direction: column;
          justify-content: center;
        }
        .category-tag {
          color: var(--color-secondary);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: var(--spacing-sm);
        }
        .product-info-large h1 {
          font-size: 2.5rem;
          margin-bottom: var(--spacing-sm);
          line-height: 1.2;
        }
        .price-large {
          font-size: 2rem;
          font-weight: 700;
          color: var(--color-primary);
          margin-bottom: var(--spacing-lg);
        }
        .description-large {
          font-size: var(--font-size-lg);
          color: var(--color-text-muted);
          margin-bottom: var(--spacing-xl);
          line-height: 1.6;
        }
        .nutrition-info {
          background: var(--color-background);
          padding: var(--spacing-lg);
          border-radius: var(--radius-md);
          margin-bottom: var(--spacing-xl);
        }
        .nutrition-info h3 {
          font-size: var(--font-size-base);
          margin-bottom: var(--spacing-md);
        }
        .nutrition-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: var(--spacing-md);
        }
        .nutrition-item {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }
        .nutrition-item span {
          font-size: var(--font-size-sm);
          color: var(--color-text-muted);
        }
        .nutrition-item strong {
          font-size: var(--font-size-lg);
        }
        .add-cart-large {
          width: 100%;
          padding: var(--spacing-lg);
          font-size: var(--font-size-lg);
        }
        .related-products {
          margin-top: var(--spacing-2xl);
          border-top: 1px solid var(--color-border);
          padding-top: var(--spacing-2xl);
        }
        .related-products h2 {
          margin-bottom: var(--spacing-lg);
        }
        .related-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: var(--spacing-lg);
        }
        .related-card {
          background: white;
          border-radius: var(--radius-md);
          overflow: hidden;
          cursor: pointer;
          transition: var(--transition-base);
          border: 1px solid transparent;
        }
        .related-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-md);
          border-color: var(--color-border);
        }
        .related-card img {
          width: 100%;
          aspect-ratio: 1;
          object-fit: cover;
        }
        .related-info {
          padding: var(--spacing-md);
        }
        @media (max-width: 768px) {
          .product-main {
            grid-template-columns: 1fr;
            gap: var(--spacing-lg);
          }
          .product-info-large h1 {
            font-size: 2rem;
          }
        }
      `}</style>
    </div>
  );
}
