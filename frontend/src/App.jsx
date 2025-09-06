import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Navbar from './components/Navbar/Navbar';
import Home from './components/Home/Home';
import Category from './components/category/Category';
import FeaturedProducts from './components/Product/Product';
import GiftCollections from './components/Collections/Collection';
import Contact from './components/Contact/Contact';
import CategoryDetail from './components/CategoryDetail/CategoryDetail';
import ProductDetail from './components/ProductDetail/ProductDetail';
import Footer from './components/Footer/Footer';
import Login from './components/Auth/login.jsx';
import Register from './components/Auth/Register';
import Cart from './components/Cart/Cart';
import Checkout from './components/Checkout/CheckOut.jsx';
import AddProduct from './components/Admin/AddProduct.jsx';
import './App.css';
import API from './api';

function App() {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    API.get('/cart')
      .then((response) => setCart(response.data.items || []))
      .catch((err) => console.error(err));

    const token = localStorage.getItem('token');
    if (token) {
      API.get('/auth/me')
        .then((response) => setUser(response.data))
        .catch((err) => console.error(err));
    }
  }, []);

  const addToCart = async (product) => {
    try {
      await API.post('/cart', { productId: product._id, quantity: 1 });
      const response = await API.get('/cart');
      setCart(response.data.items);
      alert(`${product.name} added to cart!`);
    } catch (err) {
      console.error(err);
    }
  };

  const removeFromCart = async (productId) => {
    try {
      await API.delete(`/cart/${productId}`); // Adjust endpoint as per backend
      const response = await API.get('/cart');
      setCart(response.data.items);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Router>
      <div className="app">
        <Header />
        <Navbar cartItems={cart.length} />
        <main className="main-content">
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Home />
                  <Category />
                  <FeaturedProducts addToCart={addToCart} />
                  <GiftCollections addToCart={addToCart} />
                  <Contact />
                </>
              }
            />
            <Route path="/category/:categoryId" element={<CategoryDetail addToCart={addToCart} />} />
            <Route path="/product/:categoryId/:productId" element={<ProductDetail addToCart={addToCart} />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/cart"
              element={<Cart cartItems={cart} removeFromCart={removeFromCart} />} // Line 71 - Updated
            />
            <Route path="/checkout" element={<Checkout cart={cart} />} />
            <Route
              path="/admin/add-product"
              element={user && user.isAdmin ? <AddProduct /> : <div>Unauthorized</div>}
            />
            <Route path="/account" element={<div>My Account Page</div>} />
            <Route path="/orders" element={<div>Orders Page</div>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;