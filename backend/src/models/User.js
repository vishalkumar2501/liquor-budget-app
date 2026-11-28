const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      unique: true,
      trim: true
    },
    name: {
      type: String,
      trim: true,
      default: ''
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      default: ''
    },
    dob: {
      type: Date
    },
    state: {
      type: String,
      trim: true,
      default: ''
    },
    city: {
      type: String,
      trim: true,
      default: ''
    },
    isAgeVerified: {
      type: Boolean,
      default: false
    },
    isProfileComplete: {
      type: Boolean,
      default: false
    },
    budget: {
      minBottlePrice: {
        type: Number,
        default: 500,
        min: 0
      },
      maxBottlePrice: {
        type: Number,
        default: 5000,
        min: 0
      },
      monthlyLimit: {
        type: Number,
        default: 5000,
        min: 0
      },
      annualLimit: {
        type: Number,
        default: 60000,
        min: 0
      },
      alertAt80: {
        type: Boolean,
        default: true
      },
      hardStopAt100: {
        type: Boolean,
        default: false
      }
    },
    walletBalance: {
      type: Number,
      default: 0,
      min: 0
    },
    linkedAccount: {
      type: {
        type: String,
        enum: ['UPI', 'BANK', 'NONE'],
        default: 'NONE'
      },
      maskedIdentifier: {
        type: String,
        default: ''
      },
      bankName: {
        type: String,
        default: ''
      },
      isVerified: {
        type: Boolean,
        default: false
      }
    },
    subscription: {
      plan: {
        type: String,
        enum: ['FREE', 'PREMIUM', 'PRO'],
        default: 'FREE'
      },
      billingCycle: {
        type: String,
        enum: ['NONE', 'MONTHLY', 'ANNUAL'],
        default: 'NONE'
      },
      validTill: {
        type: Date
      }
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('User', userSchema);
