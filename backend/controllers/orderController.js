const asyncHandler = require('express-async-handler');
const Order = require('../models/orderModel');

const createOrder = asyncHandler(async (req, res) => {
  const { shippingAddress, paymentMethod, items, totalPrice } = req.body;
  if (!shippingAddress || !paymentMethod || !items || !totalPrice) {
    res.status(400).json({ message: 'All fields are required' });
    return;
  }

  const order = await Order.create({
    user: req.user._id,
    shippingAddress,
    paymentMethod,
    items,
    totalPrice,
  });

  if (order) {
    res.status(201).json(order);
  } else {
    res.status(400).json({ message: 'Invalid order data' });
  }
});

module.exports = { createOrder };