import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../../api';
import './Product.css';

const FeaturedProducts = ({ addToCart }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    API.get('/products')
      .then((response) => setProducts(response.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <section className="featured-products" id="product">
      <h2 className="featured-title">Featured Gifts</h2>
      <p className="featured-subtitle">
        Send heartfelt gifts to your loved ones with our premium products and same-day delivery.
      </p>
      <div className="products-grid">
        {products.map((product) => (
          <Link
            to={`/product/featured-gifts/${product._id}`} // Use backend _id
            key={product._id}
            className="product-card"
          >
            <div className="product-image">
              <img src={product.image || '/placeholder.png'} alt={product.name} />
            </div>
            <div className="product-details">
              <h3 className="product-name">{product.name}</h3>
              <p className="product-price">{product.price}</p>
              <button
                className="add-to-cart-btn"
                onClick={(e) => {
                  e.preventDefault();
                  addToCart(product);
                }}
              >
                Add to Cart
              </button>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default FeaturedProducts;