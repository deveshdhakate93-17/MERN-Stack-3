const express = require('express');
const router = express.Router();
const {
  getAllProducts,
  getProductStats,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');
const authenticateToken = require('../middleware/authenticateToken');

// All product routes require authentication
router.use(authenticateToken);

// Stats route must come before /:id to avoid route conflict
router.get('/stats', getProductStats);

router.route('/').get(getAllProducts).post(createProduct);

router.route('/:id').get(getProductById).put(updateProduct).delete(deleteProduct);

module.exports = router;
