const mongoose = require('mongoose');

const itemSummarySchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'LiquorProduct'
    },
    productName: {
      type: String,
      required: true
    },
    quantity: {
      type: Number,
      default: 1,
      min: 1
    },
    unitPrice: {
      type: Number,
      required: true
    },
    subtotal: {
      type: Number,
      required: true
    }
  },
  { _id: false }
);

const transactionSchema = new mongoose.Schema(
  {
    transactionId: {
      type: String,
      required: true,
      unique: true,
      index: true
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    type: {
      type: String,
      enum: ['WALLET_TOPUP', 'LIQUOR_PURCHASE', 'REFUND', 'REIMBURSEMENT_RECEIVED'],
      required: true
    },
    paymentMethod: {
      type: String,
      enum: ['WALLET', 'UPI', 'BANK', 'CASH_MANUAL'],
      required: true
    },
    status: {
      type: String,
      enum: ['SUCCESS', 'PENDING', 'FAILED'],
      default: 'PENDING'
    },
    amount: {
      type: Number,
      required: true,
      min: 0
    },
    affectsBudgetExpense: {
      type: Boolean,
      default: false
    },
    expenseDelta: {
      type: Number,
      default: 0
    },
    shopId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Shop'
    },
    shopName: {
      type: String,
      trim: true
    },
    itemsSummary: [itemSummarySchema],
    referenceTransactionId: {
      type: String,
      index: true
    }
  },
  {
    timestamps: true
  }
);

transactionSchema.index({ userId: 1, createdAt: -1 });
transactionSchema.index({ userId: 1, affectsBudgetExpense: 1, status: 1 });

module.exports = mongoose.model('Transaction', transactionSchema);
