const express = require('express');
const router = express.Router();
const {
  walletTopup,
  processPayment,
  processRefund,
  getTransactions
} = require('../controllers/paymentController');
const { protect } = require('../middleware/authMiddleware');

router.post('/wallet/topup', protect, walletTopup);
router.post('/pay', protect, processPayment);
router.post('/refund', protect, processRefund);
router.get('/transactions', protect, getTransactions);

module.exports = router;
