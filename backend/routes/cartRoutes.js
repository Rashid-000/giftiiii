const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware'); // Already assumed
const { addToCart, getCart, removeFromCart } = require('../controllers/cartController'); // Import removeFromCart

router.route('/').post(protect, addToCart).get(protect, getCart);
router.delete('/:id', protect, removeFromCart); // Corrected line

module.exports = router;