const mongoose = require('mongoose');

const splitMemberSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Member name is required'],
      trim: true
    },
    phone: {
      type: String,
      trim: true,
      default: ''
    },
    shareAmount: {
      type: Number,
      required: [true, 'Share amount is required'],
      min: 0
    },
    status: {
      type: String,
      enum: ['PAID', 'PENDING'],
      default: 'PENDING'
    },
    paidAt: {
      type: Date
    }
  },
  { _id: true }
);

const groupSplitSchema = new mongoose.Schema(
  {
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    title: {
      type: String,
      required: [true, 'Split title is required'],
      trim: true
    },
    totalAmount: {
      type: Number,
      required: [true, 'Total amount is required'],
      min: 0
    },
    splitType: {
      type: String,
      enum: ['EQUAL', 'CUSTOM'],
      default: 'EQUAL'
    },
    linkedTransactionId: {
      type: String
    },
    members: [splitMemberSchema]
  },
  {
    timestamps: true
  }
);

groupSplitSchema.index({ createdBy: 1, createdAt: -1 });

module.exports = mongoose.model('GroupSplit', groupSplitSchema);
