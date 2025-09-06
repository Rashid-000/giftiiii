const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/authMiddleware');
const { getProducts, getProductById, createProduct } = require('../controllers/productController');

router.get('/', protect, getProducts);
router.get('/:id', protect, getProductById);
router.post('/', [protect, admin], createProduct); // Line 9 - Updated

module.exports = router;