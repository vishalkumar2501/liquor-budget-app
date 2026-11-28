const express = require('express');
const router = express.Router();
const {
  createSplit,
  getSplits,
  markMemberPaid
} = require('../controllers/splitController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, createSplit);
router.get('/', protect, getSplits);
router.patch('/:splitId/members/:memberId/mark-paid', protect, markMemberPaid);

module.exports = router;
