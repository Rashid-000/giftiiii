import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../../api';
import './Collection.css';

const GiftCollections = ({ addToCart }) => {
  const [collections, setCollections] = useState([]);

  useEffect(() => {
    API.get('/products?category=collections') // Assume query for collections
      .then((response) => setCollections(response.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <section className="gift-collections" id="collection">
      <h2 className="collections-title">Gift Collections</h2>
      <p className="collections-subtitle">
        Explore our curated gift collections for every occasion, crafted to make moments unforgettable.
      </p>
      <div className="collections-grid">
        {collections.map((collection) => (
          <Link
            to={`/product/collections/${collection._id}`}
            key={collection._id}
            className="collection-card"
          >
            <div className="collection-image">
              <img src={collection.image || '/placeholder.png'} alt={collection.name} />
            </div>
            <div className="collection-details">
              <h3 className="collection-name">{collection.name}</h3>
              <p className="collection-description">{collection.description}</p>
              <button
                className="add-to-cart-btn"
                onClick={(e) => {
                  e.preventDefault();
                  addToCart(collection);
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

export default GiftCollections;