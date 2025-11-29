import React from 'react';

const categories = [
  { name: 'Produce', icon: '🥦', color: '#dcfce7' },
  { name: 'Bakery', icon: '🥖', color: '#fef3c7' },
  { name: 'Dairy', icon: '🥛', color: '#dbeafe' },
  { name: 'Pantry', icon: '🍝', color: '#fee2e2' },
  { name: 'Meat', icon: '🥩', color: '#fae8ff' },
  { name: 'Beverages', icon: '🥤', color: '#e0f2fe' },
  { name: 'Snacks', icon: '🍿', color: '#ffedd5' },
];

export function CategorySlider({ activeCategory, onSelectCategory }) {
  return (
    <div className="category-slider-container">
      <h2 className="section-title">Shop by Category</h2>
      <div className="category-slider">
        <button 
          className={`category-card ${activeCategory === 'All' ? 'active' : ''}`}
          onClick={() => onSelectCategory('All')}
          style={{ '--bg-color': '#f3f4f6' }}
        >
          <span className="category-icon">🏪</span>
          <span className="category-name">All</span>
        </button>
        
        {categories.map((cat) => (
          <button 
            key={cat.name}
            className={`category-card ${activeCategory === cat.name ? 'active' : ''}`}
            onClick={() => onSelectCategory(cat.name)}
            style={{ '--bg-color': cat.color }}
          >
            <span className="category-icon">{cat.icon}</span>
            <span className="category-name">{cat.name}</span>
          </button>
        ))}
      </div>
      
      <style>{`
        .category-slider-container {
          margin-bottom: var(--spacing-2xl);
        }
        .section-title {
          font-size: var(--font-size-xl);
          margin-bottom: var(--spacing-lg);
          font-weight: 700;
        }
        .category-slider {
          display: flex;
          gap: var(--spacing-md);
          overflow-x: auto;
          padding-bottom: var(--spacing-md);
          scrollbar-width: none; /* Firefox */
          -ms-overflow-style: none;  /* IE 10+ */
        }
        .category-slider::-webkit-scrollbar {
          display: none; /* Chrome/Safari */
        }
        .category-card {
          flex: 0 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          width: 100px;
          height: 100px;
          background: white;
          border: 2px solid var(--color-border);
          border-radius: var(--radius-lg);
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .category-card:hover {
          transform: translateY(-5px);
          border-color: var(--color-primary);
          background: var(--bg-color);
        }
        .category-card.active {
          background: var(--bg-color);
          border-color: var(--color-primary);
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
        }
        .category-icon {
          font-size: 2rem;
          margin-bottom: var(--spacing-xs);
        }
        .category-name {
          font-size: var(--font-size-sm);
          font-weight: 600;
          color: var(--color-text-main);
        }
      `}</style>
    </div>
  );
}
