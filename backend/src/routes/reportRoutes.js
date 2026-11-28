const express = require('express');
const router = express.Router();
const {
  getSummary,
  upgradeSubscription,
  getNotifications,
  createSupport,
  getSupportTickets
} = require('../controllers/reportController');
const { protect } = require('../middleware/authMiddleware');

router.get('/summary', protect, getSummary);
router.post('/subscriptions/upgrade', protect, upgradeSubscription);
router.get('/notifications', protect, getNotifications);
router.post('/support', protect, createSupport);
router.get('/support', protect, getSupportTickets);

module.exports = router;
