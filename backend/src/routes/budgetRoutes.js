const express = require('express');
const router = express.Router();
const {
  getDashboard,
  updateSettings,
  linkAccount
} = require('../controllers/budgetController');
const { protect } = require('../middleware/authMiddleware');

router.get('/dashboard', protect, getDashboard);
router.put('/settings', protect, updateSettings);
router.put('/link-account', protect, linkAccount);

module.exports = router;
