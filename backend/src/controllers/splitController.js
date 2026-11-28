const { v4: uuidv4 } = require('uuid');
const GroupSplit = require('../models/GroupSplit');
const Transaction = require('../models/Transaction');
const Notification = require('../models/Notification');

/**
 * @route   POST /api/splits
 * @desc    Create a new group split (EQUAL or CUSTOM)
 * @access  Private
 */
const createSplit = async (req, res, next) => {
  try {
    const { title, totalAmount, splitType = 'EQUAL', linkedTransactionId, members } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Split title is required.'
      });
    }

    if (!totalAmount || typeof totalAmount !== 'number' || totalAmount <= 0) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a valid total amount greater than 0.'
      });
    }

    if (!members || !Array.isArray(members) || members.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Please provide at least one group member to split with.'
      });
    }

    const type = splitType.toUpperCase() === 'CUSTOM' ? 'CUSTOM' : 'EQUAL';
    let processedMembers = [];

    if (type === 'EQUAL') {
      const count = members.length;
      const perHeadShare = Math.round((totalAmount / count) * 100) / 100;

      processedMembers = members.map((m, idx) => ({
        name: m.name ? m.name.trim() : `Member ${idx + 1}`,
        phone: m.phone ? m.phone.trim() : '',
        shareAmount: perHeadShare,
        status: 'PENDING'
      }));
    } else {
      // CUSTOM split: check each member's share amount and verify total
      let sumShares = 0;
      processedMembers = members.map((m, idx) => {
        const share = typeof m.shareAmount === 'number' && m.shareAmount >= 0 ? m.shareAmount : 0;
        sumShares += share;
        return {
          name: m.name ? m.name.trim() : `Member ${idx + 1}`,
          phone: m.phone ? m.phone.trim() : '',
          shareAmount: share,
          status: 'PENDING'
        };
      });

      // Allow a small rounding tolerance of ₹1
      if (Math.abs(sumShares - totalAmount) > 1) {
        return res.status(400).json({
          success: false,
          error: `Sum of member shares (₹${sumShares}) does not match total amount (₹${totalAmount}).`
        });
      }
    }

    const split = await GroupSplit.create({
      createdBy: req.user._id,
      title: title.trim(),
      totalAmount,
      splitType: type,
      linkedTransactionId: linkedTransactionId || undefined,
      members: processedMembers
    });

    await Notification.create({
      userId: req.user._id,
      title: 'Group Split Created',
      message: `Group split "${split.title}" created for ₹${totalAmount} across ${split.members.length} members.`,
      type: 'SPLIT'
    });

    return res.status(201).json({
      success: true,
      message: 'Group split created successfully',
      split
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/splits
 * @desc    Get all group splits created by or including user
 * @access  Private
 */
const getSplits = async (req, res, next) => {
  try {
    const splits = await GroupSplit.find({
      $or: [{ createdBy: req.user._id }, { 'members.phone': req.user.phone }]
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: splits.length,
      splits
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PATCH /api/splits/:splitId/members/:memberId/mark-paid
 * @desc    Mark a split member as PAID and record REIMBURSEMENT_RECEIVED with negative expenseDelta
 * @access  Private
 */
const markMemberPaid = async (req, res, next) => {
  try {
    const { splitId, memberId } = req.params;

    const split = await GroupSplit.findOne({
      _id: splitId,
      createdBy: req.user._id
    });

    if (!split) {
      return res.status(404).json({
        success: false,
        error: 'Group split not found or you are not the creator.'
      });
    }

    const member = split.members.id(memberId);
    if (!member) {
      return res.status(404).json({
        success: false,
        error: 'Split member not found.'
      });
    }

    if (member.status === 'PAID') {
      return res.status(200).json({
        success: true,
        message: 'Member has already paid their share.',
        split
      });
    }

    // Mark member paid
    member.status = 'PAID';
    member.paidAt = new Date();
    await split.save();

    // Create REIMBURSEMENT_RECEIVED transaction with NEGATIVE expenseDelta
    // This adjusts the user's personal liquor expenditure so they aren't double counted for the group's share!
    const reimbursementTxId = uuidv4();
    const reimbursementTx = await Transaction.create({
      transactionId: reimbursementTxId,
      userId: req.user._id,
      type: 'REIMBURSEMENT_RECEIVED',
      paymentMethod: 'UPI',
      status: 'SUCCESS',
      amount: member.shareAmount,
      affectsBudgetExpense: true,
      expenseDelta: -member.shareAmount, // Negative delta reduces personal expenditure
      shopName: `Group Split: ${split.title}`,
      itemsSummary: `Reimbursement from ${member.name} for ${split.title}`,
      referenceTransactionId: split.linkedTransactionId || split._id.toString()
    });

    await Notification.create({
      userId: req.user._id,
      title: 'Reimbursement Received',
      message: `Received ₹${member.shareAmount} reimbursement from ${member.name} for "${split.title}".`,
      type: 'SPLIT'
    });

    return res.status(200).json({
      success: true,
      message: `Member ${member.name} marked as PAID. Reimbursement credited to budget expense.`,
      split,
      transaction: reimbursementTx
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createSplit,
  getSplits,
  markMemberPaid
};
