import React, { useState } from 'react';
import ProductItem from './ProductItem';

const App = () => {
  const [data, setData] = useState([
    { id: 1, name: 'Велосипед', price: 1000, count: 1 },
    { id: 2, name: 'Самокат', price: 700, count: 1 },
    { id: 3, name: 'Ролики', price: 1300, count: 2 },
    { id: 4, name: 'Сноуборд', price: 19000, count: 4 }
  ]);

  const addProduct = () => {
    const input = prompt('Введите данные товара в формате: "Название Цена"\nНапример: "Велосипед 1000"');
    
    if (input) {
      const parts = input.trim().split(' ');
      if (parts.length >= 2) {
        const name = parts.slice(0, -1).join(' ');
        const price = parseInt(parts[parts.length - 1]);
        
        if (!isNaN(price)) {
          const newProduct = {
            id: Date.now(),
            name: name,
            price: price,
            count: 1
          };
          
          setData(prevData => [...prevData, newProduct]);
        } else {
          alert('Цена должна быть числом!');
        }
      } else {
        alert('Неверный формат ввода!');
      }
    }
  };

  const incrementCount = (id) => {
    setData(prevData => 
      prevData.map(item => 
        item.id === id && item.count < 25 
          ? { ...item, count: item.count + 1 }
          : item
      )
    );
  };

  const decrementCount = (id) => {
    setData(prevData => 
      prevData.map(item => {
        if (item.id === id) {
          const newCount = item.count - 1;
          if (newCount === 0) {
            return null;
          }
          return { ...item, count: newCount };
        }
        return item;
      }).filter(item => item !== null)
    );
  };

  const deleteProduct = (id) => {
    setData(prevData => prevData.filter(item => item.id !== id));
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Магазин товаров</h1>
      
      <button 
        onClick={addProduct}
        style={{
          padding: '10px 20px',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          marginBottom: '20px',
          fontSize: '16px'
        }}
      >
        Добавить товар
      </button>

      <div>
        {data.map(product => (
          <ProductItem
            key={product.id}
            product={product}
            onIncrement={incrementCount}
            onDecrement={decrementCount}
            onDoubleClick={deleteProduct}
          />
        ))}
      </div>
    </div>
  );
};

export default App;