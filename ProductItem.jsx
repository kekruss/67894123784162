import React from 'react';

const ProductItem = ({ product, onIncrement, onDecrement, onDoubleClick }) => {
  return (
    <div 
      className="product-item" 
      onDoubleClick={() => onDoubleClick(product.id)}
      style={{
        border: '1px solid #ccc',
        padding: '15px',
        margin: '10px',
        borderRadius: '5px',
        backgroundColor: '#f9f9f9'
      }}
    >
      <h3>{product.name}</h3>
      <p>Price: {product.price}</p>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <button 
          onClick={() => onDecrement(product.id)}
          style={{
            padding: '5px 10px',
            backgroundColor: '#ff4444',
            color: 'white',
            border: 'none',
            borderRadius: '3px',
            cursor: 'pointer'
          }}
        >
          -
        </button>
        <span>count: {product.count}</span>
        <button 
          onClick={() => onIncrement(product.id)}
          disabled={product.count >= 25}
          style={{
            padding: '5px 10px',
            backgroundColor: product.count >= 25 ? '#ccc' : '#44ff44',
            color: 'white',
            border: 'none',
            borderRadius: '3px',
            cursor: product.count >= 25 ? 'not-allowed' : 'pointer'
          }}
        >
          +
        </button>
      </div>
    </div>
  );
};

export default ProductItem;