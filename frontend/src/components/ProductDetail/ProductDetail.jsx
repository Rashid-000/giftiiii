import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../../api';
import Navbar from '../Navbar/Navbar';
import './ProductDetail.css';

const ProductDetail = ({ addToCart }) => {
  const { categoryId, productId } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    API.get(`/products/${productId}`)
      .then((response) => setProduct(response.data))
      .catch((err) => console.error(err));
  }, [productId]);

  if (!product) return (
    <div className="product-detail-page">
      <Navbar />
      <section className="product-detail-section">
        <p>Loading...</p>
      </section>
    </div>
  );

  return (
    <div className="product-detail-page">
      <Navbar />
      <section className="product-detail-section">
        <Link
          to={categoryId === 'featured-gifts' ? '/#product' : categoryId.startsWith('collections') ? '/#collection' : `/category/${categoryId}`}
          className="back-button"
        >
          ← Back to {categoryId.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
        </Link>
        <div className="product-detail-content">
          <div className="product-image-container">
            <img src={product.image || '/placeholder.png'} alt={product.name} className="product-image rotate" />
          </div>
          <div className="product-info">
            <h2 className="product-name">{product.name}</h2>
            <p className="product-price">{product.price}</p>
            <p className="product-description">{product.description}</p>
            <button
              className="add-to-cart-button"
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;