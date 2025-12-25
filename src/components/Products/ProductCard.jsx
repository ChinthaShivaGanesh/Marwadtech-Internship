import React from 'react';
import './Products.css';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <div className="product-header">
        <h3 className="product-name">{product.name}</h3>
        <span className={`product-status ${product.status.toLowerCase()}`}>
          {product.status}
        </span>
      </div>
      
      <div className="product-info">
        <div className="info-row">
          <span className="label">Category:</span>
          <span className="value">{product.category}</span>
        </div>
        
        <div className="info-row">
          <span className="label">Price:</span>
          <span className="value price">${product.price.toFixed(2)}</span>
        </div>
        
        <div className="info-row">
          <span className="label">Stock:</span>
          <span className={`value ${product.stock < 10 ? 'low-stock' : ''}`}>
            {product.stock} units
          </span>
        </div>
      </div>
      
      <div className="product-footer">
        <span className="product-id">ID: {product.id}</span>
        <span className="product-description">{product.description}</span>
      </div>
    </div>
  );
};

export default ProductCard;