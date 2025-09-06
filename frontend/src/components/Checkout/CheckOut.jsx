import React, { useState } from 'react';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import CheckoutForm from './CheckoutForm';
import API from '../../api';

const stripePromise = loadStripe('pk_test_your_publishable_key'); // Replace with your Stripe publishable key

function Checkout({ cart }) {
  const [shippingAddress, setShippingAddress] = useState('');
  const total = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const createOrder = async () => {
    try {
      const response = await API.post('/orders', {
        shippingAddress: { address: shippingAddress },
        paymentMethod: 'stripe',
      });
      return response.data._id;
    } catch (err) {
      console.error(err);
      return null;
    }
  };

  return (
    <div>
      <h2>Checkout</h2>
      <input type="text" value={shippingAddress} onChange={(e) => setShippingAddress(e.target.value)} placeholder="Shipping Address" required />
      <p>Total: ${total}</p>
      <Elements stripe={stripePromise}>
        <CheckoutForm createOrder={createOrder} total={total} />
      </Elements>
    </div>
  );
}

export default Checkout;