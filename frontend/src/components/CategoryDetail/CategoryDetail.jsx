import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../../api';
import Navbar from '../Navbar/Navbar';
import './CategoryDetail.css';

const CategoryDetail = ({ addToCart }) => {
  const { categoryId } = useParams();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    API.get('/products', { params: { category: categoryId } }) // Assume backend supports query param for category
      .then((response) => setProducts(response.data))
      .catch((err) => console.error(err));
  }, [categoryId]);

  const categoryName = categoryId
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');

  return (
    <div className="category-detail-page">
      <Navbar />
      <section className="category-detail-section">
        <Link to="/" className="back-button">← Back to Home</Link>
        <h2 className="category-detail-heading">{categoryName}</h2>
        <div className="product-grid">
          {products.length > 0 ? (
            products.map(product => (
              <div key={product._id} className="product-card">
                <img src={product.image || '/placeholder.png'} alt={product.name} className="product-image" />
                <h3 className="product-name">{product.name}</h3>
                <p className="product-price">{product.price}</p>
                <p className="product-description">{product.description}</p>
                <div className="product-buttons">
                  <button className="add-to-cart-button" onClick={() => addToCart(product)}>
                    Add to Cart
                  </button>
                  <Link to={`/product/${categoryId}/${product._id}`} className="view-more-button">
                    View More
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <p>No products found for this category.</p>
          )}
        </div>
      </section>
    </div>
  );
};

export default CategoryDetail;