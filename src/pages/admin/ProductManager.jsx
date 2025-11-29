import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import toast from 'react-hot-toast';

export function ProductManager() {
  const { products, addProduct, updateProduct, deleteProduct } = useShop();
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: '',
    image: '',
    calories: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const productData = {
      ...formData,
      price: parseFloat(formData.price),
      calories: parseInt(formData.calories)
    };

    if (editingId) {
      updateProduct(editingId, productData);
      setEditingId(null);
    } else {
      addProduct(productData);
    }

    setFormData({ name: '', price: '', category: '', image: '', calories: '' });
    setIsAdding(false);
  };

  const handleEdit = (product) => {
    setFormData({
      name: product.name,
      price: product.price.toString(),
      category: product.category,
      image: product.image,
      calories: product.calories.toString()
    });
    setEditingId(product.id);
    setIsAdding(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      deleteProduct(id);
    }
  };

  return (
    <div className="product-manager">
      <div className="manager-header">
        <h1>Product Management</h1>
        <button 
          className="btn btn-primary" 
          onClick={() => {
            setIsAdding(!isAdding);
            setEditingId(null);
            setFormData({ name: '', price: '', category: '', image: '', calories: '' });
          }}
        >
          {isAdding ? 'Cancel' : '+ Add Product'}
        </button>
      </div>

      {isAdding && (
        <div className="product-form-card">
          <h2>{editingId ? 'Edit Product' : 'Add New Product'}</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Product Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div className="form-group">
                <label>Price ($)</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  required
                >
                  <option value="">Select Category</option>
                  <option value="Fruits">Fruits</option>
                  <option value="Vegetables">Vegetables</option>
                  <option value="Dairy">Dairy</option>
                  <option value="Bakery">Bakery</option>
                  <option value="Meat">Meat</option>
                </select>
              </div>
              <div className="form-group">
                <label>Calories</label>
                <input
                  type="number"
                  value={formData.calories}
                  onChange={(e) => setFormData({ ...formData, calories: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>Image URL</label>
              <input
                type="url"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                placeholder="https://example.com/image.jpg"
                required
              />
            </div>

            <button type="submit" className="btn btn-primary btn-lg">
              {editingId ? 'Update Product' : 'Add Product'}
            </button>
          </form>
        </div>
      )}

      <div className="products-table">
        <table>
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Calories</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product.id}>
                <td>
                  <img src={product.image} alt={product.name} className="product-thumb" />
                </td>
                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>${product.price.toFixed(2)}</td>
                <td>{product.calories} cal</td>
                <td>
                  <div className="action-buttons">
                    <button 
                      className="btn-edit" 
                      onClick={() => handleEdit(product)}
                    >
                      Edit
                    </button>
                    <button 
                      className="btn-delete" 
                      onClick={() => handleDelete(product.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <style>{`
        .product-manager {
          max-width: 1200px;
        }
        .manager-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: var(--spacing-xl);
          flex-wrap: wrap;
          gap: var(--spacing-md);
        }
        .manager-header h1 {
          color: var(--color-text-main);
          font-size: var(--font-size-2xl);
        }
        .product-form-card {
          background: var(--glass-bg);
          backdrop-filter: blur(var(--glass-blur));
          -webkit-backdrop-filter: blur(var(--glass-blur));
          padding: var(--spacing-2xl);
          border-radius: var(--radius-xl);
          margin-bottom: var(--spacing-xl);
          box-shadow: var(--shadow-3d);
          border: 1px solid var(--glass-border);
          animation: fadeIn 0.3s ease-out;
        }
        .product-form-card h2 {
          margin-bottom: var(--spacing-xl);
          color: var(--color-text-main);
          font-size: var(--font-size-xl);
          display: flex;
          align-items: center;
          gap: var(--spacing-sm);
        }
        .product-form-card h2::before {
          content: '✏️';
          font-size: 1.5rem;
        }
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: var(--spacing-lg);
          margin-bottom: var(--spacing-lg);
        }
        .form-group {
          display: flex;
          flex-direction: column;
        }
        .form-group label {
          margin-bottom: var(--spacing-sm);
          font-weight: 600;
          color: var(--color-text-main);
          font-size: var(--font-size-sm);
        }
        .form-group input,
        .form-group select {
          padding: var(--spacing-md);
          border: 1px solid var(--glass-border);
          border-radius: var(--radius-md);
          background: var(--glass-bg);
          backdrop-filter: blur(8px);
          color: var(--color-text-main);
          font-size: var(--font-size-base);
          transition: var(--transition-3d);
        }
        .form-group input:focus,
        .form-group select:focus {
          outline: none;
          border-color: var(--color-primary);
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
          transform: translateY(-2px);
        }
        .form-group input::placeholder {
          color: var(--color-text-muted);
        }
        .btn-primary.btn-lg {
          width: 100%;
          margin-top: var(--spacing-md);
          padding: var(--spacing-md) var(--spacing-xl);
          font-weight: 700;
          box-shadow: var(--shadow-3d);
          transition: var(--transition-3d);
        }
        .btn-primary.btn-lg:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-3d-hover);
        }
        .products-table {
          background: var(--color-surface);
          border-radius: var(--radius-xl);
          overflow: hidden;
          box-shadow: var(--shadow-3d);
          border: 1px solid var(--color-border);
        }
        table {
          width: 100%;
          border-collapse: collapse;
        }
        th {
          background: var(--color-background);
          padding: var(--spacing-md);
          text-align: left;
          font-weight: 600;
          color: var(--color-text-main);
          font-size: var(--font-size-sm);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        td {
          padding: var(--spacing-md);
          border-top: 1px solid var(--color-border);
          color: var(--color-text-main);
        }
        .product-thumb {
          width: 60px;
          height: 60px;
          object-fit: cover;
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-sm);
          transition: var(--transition-3d);
        }
        .product-thumb:hover {
          transform: scale(1.1);
          box-shadow: var(--shadow-md);
        }
        .action-buttons {
          display: flex;
          gap: var(--spacing-sm);
        }
        .btn-edit, .btn-delete {
          padding: 8px 16px;
          border: none;
          border-radius: var(--radius-md);
          cursor: pointer;
          font-size: var(--font-size-sm);
          font-weight: 600;
          transition: var(--transition-3d);
          box-shadow: var(--shadow-sm);
        }
        .btn-edit {
          background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%);
          color: white;
        }
        .btn-edit:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }
        .btn-delete {
          background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
          color: white;
        }
        .btn-delete:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }

        /* Responsive Design */
        @media (max-width: 768px) {
          .form-row {
            grid-template-columns: 1fr;
            gap: var(--spacing-md);
          }
          .products-table {
            overflow-x: auto;
          }
          table {
            min-width: 600px;
          }
          .manager-header h1 {
            font-size: var(--font-size-xl);
          }
        }

        @media (max-width: 480px) {
          .product-form-card {
            padding: var(--spacing-lg);
          }
          .manager-header {
            flex-direction: column;
            align-items: stretch;
          }
          .manager-header button {
            width: 100%;
          }
          .action-buttons {
            flex-direction: column;
          }
          .btn-edit, .btn-delete {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
}
