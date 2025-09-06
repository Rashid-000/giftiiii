const asyncHandler = require('express-async-handler');
const Cart = require('../models/cartModel');
const User = require('../models/userModel');

const addToCart = asyncHandler(async (req, res) => {
  const { productId, quantity } = req.body;
  const userId = req.user._id;

  let cart = await Cart.findOne({ user: userId });
  if (!cart) {
    cart = await Cart.create({ user: userId, items: [] });
  }

  const itemIndex = cart.items.findIndex((item) => item.product.toString() === productId);
  if (itemIndex > -1) {
    cart.items[itemIndex].quantity += quantity;
  } else {
    cart.items.push({ product: productId, quantity });
  }

  await cart.save();
  res.json(cart);
});

const getCart = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id }).populate('items.product', 'name price image');
  if (cart) {
    res.json(cart);
  } else {
    res.json({ items: [] });
  }
});

const removeFromCart = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const productId = req.params.id;

  const cart = await Cart.findOne({ user: userId });
  if (cart) {
    cart.items = cart.items.filter((item) => item.product.toString() !== productId);
    await cart.save();
    res.json(cart);
  } else {
    res.status(404).json({ message: 'Cart not found' });
  }
});

module.exports = { addToCart, getCart, removeFromCart };