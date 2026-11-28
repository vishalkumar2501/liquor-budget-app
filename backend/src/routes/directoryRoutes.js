const express = require('express');
const router = express.Router();
const {
  getProducts,
  getShops,
  calculateCost
} = require('../controllers/directoryController');

router.get('/products', getProducts);
router.get('/shops', getShops);
router.post('/calculate-cost', calculateCost);

module.exports = router;
