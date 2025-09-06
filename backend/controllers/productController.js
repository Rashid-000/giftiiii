const asyncHandler = require('express-async-handler');
const Product = require('../models/productmodel');

const getProducts = asyncHandler(async (req, res) => {
  const products = await Product.find({});
  res.json(products);
});

const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

const createProduct = asyncHandler(async (req, res) => {
  if (!req.user || !req.user.isAdmin) {
    res.status(403).json({ message: 'Not authorized as admin' });
    return;
  }

  const { name, price, description, image, category } = req.body;
  if (!name || !price || !description || !category) {
    res.status(400).json({ message: 'All fields (name, price, description, category) are required' });
    return;
  }

  const product = await Product.create({
    name,
    price,
    description,
    image: image || '/placeholder.png',
    category,
  });

  if (product) {
    res.status(201).json(product);
  } else {
    res.status(400).json({ message: 'Invalid product data' });
  }
});

module.exports = { getProducts, getProductById, createProduct };