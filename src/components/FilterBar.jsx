import React from 'react';

export function FilterBar({ categories, activeCategory, onCategoryChange, searchQuery, onSearchChange }) {
  return (
    <div className="filter-bar">
      <div className="categories">
        <button 
          className={`category-chip ${activeCategory === 'All' ? 'active' : ''}`}
          onClick={() => onCategoryChange('All')}
        >
          All
        </button>
        {categories.map(category => (
          <button 
            key={category}
            className={`category-chip ${activeCategory === category ? 'active' : ''}`}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>
      
      <div className="search-container">
        <input 
          type="text" 
          placeholder="Search products..." 
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="search-input"
        />
        <svg className="search-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
      </div>

      <style>{`
        .filter-bar {
          display: flex;
          flex-wrap: wrap;
          gap: var(--spacing-lg);
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--spacing-xl);
          padding: var(--spacing-md);
          background: var(--color-surface);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
        }
        .categories {
          display: flex;
          gap: var(--spacing-sm);
          overflow-x: auto;
          padding-bottom: 4px; /* For scrollbar if needed */
        }
        .category-chip {
          padding: var(--spacing-sm) var(--spacing-md);
          border-radius: var(--radius-full);
          background: var(--color-background);
          color: var(--color-text-muted);
          font-size: var(--font-size-sm);
          font-weight: 600;
          white-space: nowrap;
          transition: var(--transition-base);
        }
        .category-chip:hover {
          background: var(--color-border);
          color: var(--color-text-main);
        }
        .category-chip.active {
          background: var(--color-primary);
          color: white;
        }
        .search-container {
          position: relative;
          flex: 1;
          min-width: 200px;
          max-width: 400px;
        }
        .search-input {
          width: 100%;
          padding: var(--spacing-sm) var(--spacing-md);
          padding-right: 40px;
          border: 1px solid var(--color-border);
          border-radius: var(--radius-md);
          font-family: inherit;
          font-size: var(--font-size-base);
          transition: var(--transition-base);
        }
        .search-input:focus {
          outline: none;
          border-color: var(--color-primary);
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
        }
        .search-icon {
          position: absolute;
          right: 10px;
          top: 50%;
          transform: translateY(-50%);
          color: var(--color-text-muted);
          pointer-events: none;
        }
        @media (max-width: 768px) {
          .filter-bar {
            flex-direction: column;
            align-items: stretch;
          }
          .search-container {
            max-width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
