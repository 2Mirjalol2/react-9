import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../App.css';

function StorePage() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

  useEffect(() => {
    axios.get('https://fakestoreapi.com/products')
      .then(res => setProducts(res.data));
  }, []);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div id="store-page">
      <button className="cart-button" onClick={() => setShowCart(!showCart)}>
       shop ({cart.length})
      </button>

      {showCart && (
        <div className="cart-modal">
          <h3>Buy</h3>
          {!cart.length ? (
            <p className="empty-cart">Savat bo'sh</p>
          ) : (
            cart.map((item, i) => (
              <div className="cart-item" key={i}>
                <img src={item.image} alt={item.title} />
                <div className="cart-item-info">
                  <p className="cart-item-title">{item.title}</p>
                  <p className="cart-item-price">${item.price}</p>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      <div className="products-grid">
        {products.map(product => (
          <div className="product-card" key={product.id}>
            <img className="product-image" src={product.image} alt={product.title} />
            <h4 className="product-title">{product.title}</h4>
            <p className="product-price">${product.price}</p>
            <button 
              className="add-to-cart-btn"
              onClick={() => addToCart(product)}
            >
              Buy
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default StorePage;
