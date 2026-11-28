const { v4: uuidv4 } = require('uuid');
const User = require('../models/User');
const Transaction = require('../models/Transaction');
const Notification = require('../models/Notification');
const Shop = require('../models/Shop');

/**
 * Helper to compute current month's confirmed expenditure for a user
 */
const getCurrentMonthExpenditure = async (userId) => {
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0, 0);

  const transactions = await Transaction.find({
    userId,
    status: 'SUCCESS',
    affectsBudgetExpense: true,
    createdAt: { $gte: startOfMonth }
  });

  return transactions.reduce((sum, tx) => sum + (tx.expenseDelta || 0), 0);
};

/**
 * @route   POST /api/payments/wallet/topup
 * @desc    Top-up user wallet balance (Idempotent via idempotencyKey)
 * @access  Private
 */
const walletTopup = async (req, res, next) => {
  try {
    const { amount, paymentMethod = 'UPI', idempotencyKey } = req.body;

    if (!amount || typeof amount !== 'number' || amount <= 0) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a valid top-up amount greater than 0.'
      });
    }

    const txId = idempotencyKey || req.headers['x-idempotency-key'] || uuidv4();

    // Idempotency check: if transaction exists with this transactionId, return it directly
    const existingTx = await Transaction.findOne({ transactionId: txId });
    if (existingTx) {
      const user = await User.findById(req.user._id);
      return res.status(200).json({
        success: true,
        message: 'Transaction already processed (Idempotent response)',
        transaction: existingTx,
        walletBalance: user ? user.walletBalance : 0
      });
    }

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    // Top-up wallet: increases walletBalance, does NOT affect budget expenditure (wallet balance != expense)
    user.walletBalance = Math.round((user.walletBalance + amount) * 100) / 100;
    await user.save();

    const transaction = await Transaction.create({
      transactionId: txId,
      userId: user._id,
      type: 'WALLET_TOPUP',
      paymentMethod,
      status: 'SUCCESS',
      amount,
      affectsBudgetExpense: false,
      expenseDelta: 0,
      itemsSummary: `Wallet Top-up of ₹${amount} via ${paymentMethod}`
    });

    await Notification.create({
      userId: user._id,
      title: 'Wallet Top-up Successful',
      message: `₹${amount} has been added to your Liquor Budget wallet via ${paymentMethod}.`,
      type: 'PAYMENT'
    });

    return res.status(201).json({
      success: true,
      message: 'Wallet topped up successfully',
      transaction,
      walletBalance: user.walletBalance
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/payments/pay
 * @desc    Execute payment for liquor purchase (WALLET, UPI, BANK, CASH_MANUAL) with budget hard-stop & 80% alert
 * @access  Private
 */
const processPayment = async (req, res, next) => {
  try {
    const {
      amount,
      paymentMethod,
      shopId,
      shopName,
      itemsSummary,
      idempotencyKey,
      simulatedStatus = 'SUCCESS'
    } = req.body;

    if (!amount || typeof amount !== 'number' || amount <= 0) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a valid payment amount greater than 0.'
      });
    }

    const validMethods = ['WALLET', 'UPI', 'BANK', 'CASH_MANUAL'];
    if (!paymentMethod || !validMethods.includes(paymentMethod.toUpperCase())) {
      return res.status(400).json({
        success: false,
        error: `Invalid payment method. Allowed methods: ${validMethods.join(', ')}`
      });
    }

    const cleanPaymentMethod = paymentMethod.toUpperCase();
    const txId = idempotencyKey || req.headers['x-idempotency-key'] || uuidv4();

    // Idempotency check: if transaction exists with this transactionId, return it directly
    const existingTx = await Transaction.findOne({ transactionId: txId });
    if (existingTx) {
      const user = await User.findById(req.user._id);
      return res.status(200).json({
        success: true,
        message: 'Transaction already processed (Idempotent response)',
        transaction: existingTx,
        walletBalance: user ? user.walletBalance : 0
      });
    }

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    // Retrieve current month expenditure before applying new transaction
    const currentMonthExp = await getCurrentMonthExpenditure(user._id);
    const monthlyLimit = user.budget?.monthlyLimit || 5000;

    // Hard Stop Rule: if hardStopAt100 is true and monthly expenditure + amount > monthlyLimit, block payment with 403
    if (user.budget?.hardStopAt100 && currentMonthExp + amount > monthlyLimit) {
      return res.status(403).json({
        success: false,
        error: `Monthly budget hard-stop reached! Your monthly limit is ₹${monthlyLimit}. Current expenditure: ₹${currentMonthExp}. This transaction of ₹${amount} was blocked.`,
        details: {
          currentMonthExpenditure: currentMonthExp,
          monthlyLimit,
          attemptedAmount: amount
        }
      });
    }

    // If simulated status is failure (e.g. FAILED)
    if (simulatedStatus !== 'SUCCESS') {
      const failedTx = await Transaction.create({
        transactionId: txId,
        userId: user._id,
        type: 'LIQUOR_PURCHASE',
        paymentMethod: cleanPaymentMethod,
        status: 'FAILED',
        amount,
        affectsBudgetExpense: false,
        expenseDelta: 0,
        shopId: shopId || undefined,
        shopName: shopName || 'Authorized Liquor Retailer',
        itemsSummary: itemsSummary || `Purchase of ₹${amount} (Payment Failed)`
      });

      return res.status(400).json({
        success: false,
        error: 'Payment failed or declined by gateway',
        transaction: failedTx
      });
    }

    // Handle payment method specific logic
    if (cleanPaymentMethod === 'WALLET') {
      if (user.walletBalance < amount) {
        return res.status(400).json({
          success: false,
          error: `Insufficient wallet balance. Available: ₹${user.walletBalance}, Required: ₹${amount}.`
        });
      }
      // Deduct from wallet AND add to expenditure
      user.walletBalance = Math.round((user.walletBalance - amount) * 100) / 100;
      await user.save();
    } else {
      // UPI, BANK, or CASH_MANUAL: add to expenditure WITHOUT reducing walletBalance
      // walletBalance remains unchanged
    }

    // Fetch shop name if shopId is provided and shopName is not passed
    let effectiveShopName = shopName;
    if (!effectiveShopName && shopId) {
      const shopObj = await Shop.findById(shopId);
      if (shopObj) effectiveShopName = shopObj.name;
    }
    if (!effectiveShopName) effectiveShopName = 'Licensed Excise Retailer';

    // Create confirmed purchase transaction
    const transaction = await Transaction.create({
      transactionId: txId,
      userId: user._id,
      type: 'LIQUOR_PURCHASE',
      paymentMethod: cleanPaymentMethod,
      status: 'SUCCESS',
      amount,
      affectsBudgetExpense: true,
      expenseDelta: amount,
      shopId: shopId || undefined,
      shopName: effectiveShopName,
      itemsSummary: itemsSummary || `Purchase of ₹${amount}`
    });

    // Create payment notification
    await Notification.create({
      userId: user._id,
      title: 'Payment Successful',
      message: `Paid ₹${amount} to ${effectiveShopName} via ${cleanPaymentMethod}.`,
      type: 'PAYMENT'
    });

    // Check 80% budget threshold alert
    const updatedMonthlyExp = currentMonthExp + amount;
    const utilizationRatio = monthlyLimit > 0 ? updatedMonthlyExp / monthlyLimit : 0;

    if (user.budget?.alertAt80 && utilizationRatio >= 0.8) {
      const percentStr = (utilizationRatio * 100).toFixed(1);
      await Notification.create({
        userId: user._id,
        title: 'Budget Alert (80% Reached)',
        message: `Caution: You have utilized ${percentStr}% of your monthly liquor budget (₹${updatedMonthlyExp} / ₹${monthlyLimit}).`,
        type: 'BUDGET_ALERT'
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Payment completed successfully',
      transaction,
      walletBalance: user.walletBalance,
      monthlyExpenditure: updatedMonthlyExp,
      monthlyLimit
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/payments/refund
 * @desc    Reverse an original confirmed purchase (expenseDelta: -amount) and restore wallet balance if paid via WALLET
 * @access  Private
 */
const processRefund = async (req, res, next) => {
  try {
    const { transactionId, reason } = req.body;

    if (!transactionId) {
      return res.status(400).json({
        success: false,
        error: 'Original transactionId is required to process refund.'
      });
    }

    const originalTx = await Transaction.findOne({
      transactionId,
      userId: req.user._id
    });

    if (!originalTx) {
      return res.status(404).json({
        success: false,
        error: 'Original transaction not found or does not belong to you.'
      });
    }

    if (originalTx.type !== 'LIQUOR_PURCHASE') {
      return res.status(400).json({
        success: false,
        error: 'Only liquor purchases can be refunded.'
      });
    }

    if (originalTx.status !== 'SUCCESS') {
      return res.status(400).json({
        success: false,
        error: 'Cannot refund a failed or unconfirmed transaction.'
      });
    }

    // Check if already refunded
    const existingRefund = await Transaction.findOne({
      referenceTransactionId: originalTx.transactionId,
      type: 'REFUND'
    });

    if (existingRefund) {
      return res.status(400).json({
        success: false,
        error: 'This transaction has already been refunded.',
        refundTransaction: existingRefund
      });
    }

    const user = await User.findById(req.user._id);

    // If original payment was made via WALLET, refund money back into user's wallet
    if (originalTx.paymentMethod === 'WALLET') {
      user.walletBalance = Math.round((user.walletBalance + originalTx.amount) * 100) / 100;
      await user.save();
    }

    // Create refund transaction: expenseDelta is NEGATIVE (-amount) to reverse expenditure
    const refundTxId = uuidv4();
    const refundTransaction = await Transaction.create({
      transactionId: refundTxId,
      userId: user._id,
      type: 'REFUND',
      paymentMethod: originalTx.paymentMethod,
      status: 'SUCCESS',
      amount: originalTx.amount,
      affectsBudgetExpense: true,
      expenseDelta: -originalTx.amount, // Reverses original purchase expenditure
      shopId: originalTx.shopId,
      shopName: originalTx.shopName,
      itemsSummary: `Refund for TX ${originalTx.transactionId}: ${reason || 'Return / Cancellation'}`,
      referenceTransactionId: originalTx.transactionId
    });

    await Notification.create({
      userId: user._id,
      title: 'Refund Processed',
      message: `₹${originalTx.amount} refund processed for purchase at ${originalTx.shopName || 'Retailer'}.`,
      type: 'PAYMENT'
    });

    return res.status(200).json({
      success: true,
      message: 'Refund processed successfully and personal expenditure adjusted.',
      refundTransaction,
      walletBalance: user.walletBalance
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/payments/transactions
 * @desc    Get transaction history with filtering & pagination
 * @access  Private
 */
const getTransactions = async (req, res, next) => {
  try {
    const { type, status, page = 1, limit = 20 } = req.query;

    const query = { userId: req.user._id };

    if (type) {
      query.type = type.toUpperCase();
    }

    if (status) {
      query.status = status.toUpperCase();
    }

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.max(1, Math.min(100, parseInt(limit, 10) || 20));
    const skip = (pageNum - 1) * limitNum;

    const total = await Transaction.countDocuments(query);
    const transactions = await Transaction.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    return res.status(200).json({
      success: true,
      total,
      page: pageNum,
      totalPages: Math.ceil(total / limitNum),
      transactions
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  walletTopup,
  processPayment,
  processRefund,
  getTransactions
};
