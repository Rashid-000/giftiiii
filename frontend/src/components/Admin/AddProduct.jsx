import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../../api';

const AddProduct = () => {
  const [product, setProduct] = useState({ name: '', price: '', description: '', image: '', category: '' });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await API.post('/products', product);
      setMessage('Product added successfully!');
      setTimeout(() => navigate('/'), 2000); // Redirect after 2 seconds
    } catch (err) {
      setMessage('Failed to add product: ' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div>
      <h2>Add Product</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="name" value={product.name} onChange={handleChange} placeholder="Name" required />
        <input type="number" name="price" value={product.price} onChange={handleChange} placeholder="Price" required />
        <input type="text" name="description" value={product.description} onChange={handleChange} placeholder="Description" required />
        <input type="text" name="image" value={product.image} onChange={handleChange} placeholder="Image URL" />
        <input type="text" name="category" value={product.category} onChange={handleChange} placeholder="Category" required />
        <button type="submit">Add Product</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default AddProduct;