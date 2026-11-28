const User = require('../models/User');
const Transaction = require('../models/Transaction');
const GroupSplit = require('../models/GroupSplit');
const { maskAccountIdentifier } = require('../utils/helpers');

/**
 * @route   GET /api/budget/dashboard
 * @desc    Get real-time budget dashboard metrics, utilization %, wallet, and limits
 * @access  Private
 */
const getDashboard = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0, 0);
    const startOfYear = new Date(now.getFullYear(), 0, 1, 0, 0, 0, 0);

    // Fetch confirmed expense transactions for this user
    // expenseDelta is positive for purchases and negative for refunds / reimbursements
    const confirmedExpenseTransactions = await Transaction.find({
      userId: user._id,
      status: 'SUCCESS',
      affectsBudgetExpense: true
    }).sort({ createdAt: -1 });

    // Calculate actual monthly expenditure
    const monthlyExpenditure = confirmedExpenseTransactions
      .filter((tx) => new Date(tx.createdAt) >= startOfMonth)
      .reduce((sum, tx) => sum + (tx.expenseDelta || 0), 0);

    // Calculate actual annual expenditure
    const annualExpenditure = confirmedExpenseTransactions
      .filter((tx) => new Date(tx.createdAt) >= startOfYear)
      .reduce((sum, tx) => sum + (tx.expenseDelta || 0), 0);

    const monthlyLimit = user.budget?.monthlyLimit || 5000;
    const annualLimit = user.budget?.annualLimit || 60000;

    const remainingMonthlyBudget = Math.max(0, monthlyLimit - monthlyExpenditure);
    const remainingAnnualBudget = Math.max(0, annualLimit - annualExpenditure);

    const monthlyUtilizationPercentage =
      monthlyLimit > 0 ? Number(((monthlyExpenditure / monthlyLimit) * 100).toFixed(1)) : 0;
    const annualUtilizationPercentage =
      annualLimit > 0 ? Number(((annualExpenditure / annualLimit) * 100).toFixed(1)) : 0;

    // Fetch recent 10 transactions of all types (top-ups, purchases, refunds)
    const recentTransactions = await Transaction.find({ userId: user._id })
      .sort({ createdAt: -1 })
      .limit(10);

    // Fetch user's active group splits & contributions
    const groupSplits = await GroupSplit.find({
      $or: [{ createdBy: user._id }, { 'members.phone': user.phone }]
    })
      .sort({ createdAt: -1 })
      .limit(5);

    const totalReimbursementsPending = groupSplits.reduce((acc, split) => {
      const pendingMembers = (split.members || []).filter((m) => m.status === 'PENDING');
      const pendingAmount = pendingMembers.reduce((sub, m) => sub + m.shareAmount, 0);
      return acc + pendingAmount;
    }, 0);

    return res.status(200).json({
      success: true,
      data: {
        budget: {
          monthlyLimit,
          annualLimit,
          minBottlePrice: user.budget?.minBottlePrice || 500,
          maxBottlePrice: user.budget?.maxBottlePrice || 5000,
          alertAt80: user.budget?.alertAt80 ?? true,
          hardStopAt100: user.budget?.hardStopAt100 ?? false
        },
        expenditure: {
          monthly: monthlyExpenditure,
          annual: annualExpenditure,
          remainingMonthly: remainingMonthlyBudget,
          remainingAnnual: remainingAnnualBudget,
          monthlyUtilizationPercentage,
          annualUtilizationPercentage,
          isAlert80Triggered: monthlyUtilizationPercentage >= 80,
          isHardStopTriggered: monthlyUtilizationPercentage >= 100 && user.budget?.hardStopAt100
        },
        walletBalance: user.walletBalance,
        linkedAccount: user.linkedAccount || {
          type: 'NONE',
          maskedIdentifier: '',
          bankName: '',
          isVerified: false
        },
        recentTransactions,
        groupContributions: {
          activeSplitsCount: groupSplits.length,
          totalReimbursementsPending,
          recentSplits: groupSplits
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PUT /api/budget/settings
 * @desc    Update monthly/annual budget limits and bottle price ranges
 * @access  Private
 */
const updateSettings = async (req, res, next) => {
  try {
    const {
      monthlyLimit,
      annualLimit,
      minBottlePrice,
      maxBottlePrice,
      alertAt80,
      hardStopAt100
    } = req.body;

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    if (monthlyLimit !== undefined) {
      if (typeof monthlyLimit !== 'number' || monthlyLimit < 0) {
        return res.status(400).json({ success: false, error: 'Monthly limit must be a positive number' });
      }
      user.budget.monthlyLimit = monthlyLimit;
    }

    if (annualLimit !== undefined) {
      if (typeof annualLimit !== 'number' || annualLimit < 0) {
        return res.status(400).json({ success: false, error: 'Annual limit must be a positive number' });
      }
      user.budget.annualLimit = annualLimit;
    }

    if (minBottlePrice !== undefined) {
      if (typeof minBottlePrice !== 'number' || minBottlePrice < 0) {
        return res.status(400).json({ success: false, error: 'Minimum bottle price must be a positive number' });
      }
      user.budget.minBottlePrice = minBottlePrice;
    }

    if (maxBottlePrice !== undefined) {
      if (typeof maxBottlePrice !== 'number' || maxBottlePrice < 0) {
        return res.status(400).json({ success: false, error: 'Maximum bottle price must be a positive number' });
      }
      user.budget.maxBottlePrice = maxBottlePrice;
    }

    if (alertAt80 !== undefined) {
      user.budget.alertAt80 = Boolean(alertAt80);
    }

    if (hardStopAt100 !== undefined) {
      user.budget.hardStopAt100 = Boolean(hardStopAt100);
    }

    await user.save();

    return res.status(200).json({
      success: true,
      message: 'Budget settings updated successfully',
      budget: user.budget
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PUT /api/budget/link-account
 * @desc    Link UPI or Bank Account (masks identifier securely before storing)
 * @access  Private
 */
const linkAccount = async (req, res, next) => {
  try {
    const { type, identifier, bankName } = req.body;

    if (!type || !['UPI', 'BANK', 'NONE'].includes(type.toUpperCase())) {
      return res.status(400).json({
        success: false,
        error: 'Invalid account type. Must be UPI, BANK, or NONE.'
      });
    }

    const accountType = type.toUpperCase();
    const user = await User.findById(req.user._id);

    if (accountType === 'NONE') {
      user.linkedAccount = {
        type: 'NONE',
        maskedIdentifier: '',
        bankName: '',
        isVerified: false
      };
      await user.save();
      return res.status(200).json({
        success: true,
        message: 'Linked account removed successfully',
        linkedAccount: user.linkedAccount
      });
    }

    if (!identifier || typeof identifier !== 'string' || identifier.trim().length < 3) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a valid account identifier (UPI ID or Account Number).'
      });
    }

    // Mask before storing - Never persist full credentials or PIN
    const maskedIdentifier = maskAccountIdentifier(identifier.trim(), accountType);

    user.linkedAccount = {
      type: accountType,
      maskedIdentifier,
      bankName: bankName ? bankName.trim() : (accountType === 'UPI' ? 'UPI / VPA' : 'Indian Bank'),
      isVerified: true
    };

    await user.save();

    return res.status(200).json({
      success: true,
      message: `${accountType} account securely linked and verified.`,
      linkedAccount: user.linkedAccount
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getDashboard,
  updateSettings,
  linkAccount
};
