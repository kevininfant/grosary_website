import React, { useState, useMemo } from 'react';
import { ProductGrid } from '../components/ProductGrid';
import { Banner } from '../components/Banner';
import { CategorySlider } from '../components/CategorySlider';
import { useShop } from '../context/ShopContext';
import { products } from '../data/products';

export function Home() {
  const { addToCart } = useShop();
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Extract unique categories
  const categories = useMemo(() => {
    return [...new Set(products.map(p => p.category))];
  }, []);

  // Filter products based on category and search
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            product.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="container home-page">
      <Banner />
      
      <CategorySlider 
        activeCategory={activeCategory} 
        onSelectCategory={setActiveCategory} 
      />

      <div className="products-section" id="products">
        <div className="section-header">
          <h2 className="section-title">Popular Products</h2>
          <div className="search-wrapper">
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <ProductGrid products={filteredProducts} onAddToCart={addToCart} />
        ) : (
          <div className="no-results">
            <p>No products found matching your criteria.</p>
            <button className="btn btn-primary" onClick={() => {setActiveCategory('All'); setSearchQuery('');}}>
              Clear Filters
            </button>
          </div>
        )}
      </div>

      <style>{`
        .home-page {
          padding-bottom: var(--spacing-2xl);
        }
        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--spacing-lg);
          flex-wrap: wrap;
          gap: var(--spacing-md);
        }
        .section-title {
          font-size: var(--font-size-xl);
          font-weight: 700;
          margin: 0;
        }
        .search-wrapper {
          flex: 1;
          max-width: 300px;
        }
        .search-input {
          width: 100%;
          padding: var(--spacing-sm) var(--spacing-md);
          border: 1px solid var(--color-border);
          border-radius: var(--radius-full);
          font-size: var(--font-size-sm);
        }
        .search-input:focus {
          outline: none;
          border-color: var(--color-primary);
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
        }
        .no-results {
          text-align: center;
          padding: var(--spacing-2xl);
          color: var(--color-text-muted);
          background: var(--color-background);
          border-radius: var(--radius-lg);
        }
        .no-results p {
          margin-bottom: var(--spacing-md);
          font-size: var(--font-size-lg);
        }
        
        @media (max-width: 600px) {
          .section-header {
            flex-direction: column;
            align-items: stretch;
          }
          .search-wrapper {
            max-width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
