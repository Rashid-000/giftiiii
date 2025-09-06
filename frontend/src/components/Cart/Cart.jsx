import React from 'react';
import { Link } from 'react-router-dom';

function Cart({ cartItems, removeFromCart }) {
  const total = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  return (
    <div>
      <h2>Cart</h2>
      <ul>
        {cartItems.map((item, index) => (
          <li key={index}>
            {item.product.name} - Quantity: {item.quantity} - Price: ${item.product.price}
            <button onClick={() => removeFromCart(item.product._id)}>Remove</button>
          </li>
        ))}
      </ul>
      <p>Total: ${total}</p>
      <Link to="/checkout">Checkout</Link>
    </div>
  );
}

export default Cart;