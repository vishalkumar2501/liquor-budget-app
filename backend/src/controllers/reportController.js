const Transaction = require('../models/Transaction');
const User = require('../models/User');
const Notification = require('../models/Notification');
const SupportTicket = require('../models/SupportTicket');

/**
 * @route   GET /api/reports/summary
 * @desc    Expenditure analytics (Daily, Weekly, Monthly, Annual)
 * @access  Private
 */
const getSummary = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const now = new Date();

    // Time boundaries
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0);
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - 7);
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1, 0, 0, 0, 0);
    const startOfYear = new Date(now.getFullYear(), 0, 1, 0, 0, 0, 0);

    // Fetch all confirmed expense transactions for this user
    const transactions = await Transaction.find({
      userId,
      status: 'SUCCESS',
      affectsBudgetExpense: true
    }).sort({ createdAt: -1 });

    let dailyExp = 0;
    let weeklyExp = 0;
    let monthlyExp = 0;
    let annualExp = 0;

    transactions.forEach((tx) => {
      const txDate = new Date(tx.createdAt);
      const delta = tx.expenseDelta || 0;

      if (txDate >= startOfToday) {
        dailyExp += delta;
      }
      if (txDate >= startOfWeek) {
        weeklyExp += delta;
      }
      if (txDate >= startOfMonth) {
        monthlyExp += delta;
      }
      if (txDate >= startOfYear) {
        annualExp += delta;
      }
    });

    const user = await User.findById(userId);
    const monthlyLimit = user?.budget?.monthlyLimit || 5000;
    const annualLimit = user?.budget?.annualLimit || 60000;

    return res.status(200).json({
      success: true,
      summary: {
        daily: Math.round(dailyExp * 100) / 100,
        weekly: Math.round(weeklyExp * 100) / 100,
        monthly: Math.round(monthlyExp * 100) / 100,
        annual: Math.round(annualExp * 100) / 100,
        monthlyLimit,
        annualLimit,
        monthlyUtilizationPercentage:
          monthlyLimit > 0 ? Number(((monthlyExp / monthlyLimit) * 100).toFixed(1)) : 0,
        annualUtilizationPercentage:
          annualLimit > 0 ? Number(((annualExp / annualLimit) * 100).toFixed(1)) : 0,
        totalConfirmedTransactions: transactions.length
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/reports/subscriptions/upgrade
 * @desc    Upgrade subscription tier (FREE ₹0, PREMIUM ₹99/999, PRO ₹199/1999)
 * @access  Private
 */
const upgradeSubscription = async (req, res, next) => {
  try {
    const { plan, billingCycle = 'MONTHLY' } = req.body;

    if (!plan || !['FREE', 'PREMIUM', 'PRO'].includes(plan.toUpperCase())) {
      return res.status(400).json({
        success: false,
        error: 'Invalid plan. Allowed plans: FREE, PREMIUM, PRO.'
      });
    }

    const cleanPlan = plan.toUpperCase();
    const cleanCycle = billingCycle.toUpperCase() === 'ANNUAL' ? 'ANNUAL' : 'MONTHLY';

    const pricing = {
      FREE: { MONTHLY: 0, ANNUAL: 0 },
      PREMIUM: { MONTHLY: 99, ANNUAL: 999 },
      PRO: { MONTHLY: 199, ANNUAL: 1999 }
    };

    const cost = pricing[cleanPlan][cleanCycle];

    const now = new Date();
    let validTill = null;

    if (cleanPlan !== 'FREE') {
      validTill = new Date(now);
      if (cleanCycle === 'ANNUAL') {
        validTill.setFullYear(validTill.getFullYear() + 1);
      } else {
        validTill.setMonth(validTill.getMonth() + 1);
      }
    }

    const user = await User.findById(req.user._id);
    user.subscription = {
      plan: cleanPlan,
      billingCycle: cleanPlan === 'FREE' ? 'NONE' : cleanCycle,
      validTill
    };

    await user.save();

    await Notification.create({
      userId: user._id,
      title: 'Subscription Updated',
      message: `Your account is now on the ${cleanPlan} plan (${cleanCycle}). Fee: ₹${cost}.`,
      type: 'SYSTEM'
    });

    return res.status(200).json({
      success: true,
      message: `Subscription successfully updated to ${cleanPlan}`,
      subscription: user.subscription,
      cost
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/reports/notifications
 * @desc    Get all notifications for user
 * @access  Private
 */
const getNotifications = async (req, res, next) => {
  try {
    const { markAsRead } = req.query;

    const notifications = await Notification.find({ userId: req.user._id }).sort({
      createdAt: -1
    });

    if (markAsRead === 'true') {
      await Notification.updateMany({ userId: req.user._id, isRead: false }, { isRead: true });
    }

    return res.status(200).json({
      success: true,
      count: notifications.length,
      notifications
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/reports/support
 * @desc    Create a new support ticket
 * @access  Private
 */
const createSupport = async (req, res, next) => {
  try {
    const { subject, message, priority = 'MEDIUM' } = req.body;

    if (!subject || !subject.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Support ticket subject is required.'
      });
    }

    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Support ticket message is required.'
      });
    }

    const validPriorities = ['LOW', 'MEDIUM', 'HIGH'];
    const ticketPriority = validPriorities.includes(priority.toUpperCase())
      ? priority.toUpperCase()
      : 'MEDIUM';

    const ticket = await SupportTicket.create({
      userId: req.user._id,
      subject: subject.trim(),
      message: message.trim(),
      priority: ticketPriority,
      status: 'OPEN'
    });

    await Notification.create({
      userId: req.user._id,
      title: 'Support Ticket Raised',
      message: `Your ticket regarding "${ticket.subject}" has been received. Our team will respond shortly.`,
      type: 'SYSTEM'
    });

    return res.status(201).json({
      success: true,
      message: 'Support ticket raised successfully.',
      ticket
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/reports/support
 * @desc    Get support tickets for user
 * @access  Private
 */
const getSupportTickets = async (req, res, next) => {
  try {
    const tickets = await SupportTicket.find({ userId: req.user._id }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: tickets.length,
      tickets
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getSummary,
  upgradeSubscription,
  getNotifications,
  createSupport,
  getSupportTickets
};
