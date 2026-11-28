const mongoose = require('mongoose');

const shopSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Shop name is required'],
      trim: true
    },
    licenseNumber: {
      type: String,
      required: [true, 'Excise license number is required'],
      unique: true,
      trim: true
    },
    address: {
      type: String,
      required: [true, 'Shop address is required'],
      trim: true
    },
    city: {
      type: String,
      required: [true, 'City is required'],
      trim: true
    },
    state: {
      type: String,
      required: [true, 'State is required'],
      trim: true
    },
    distanceKm: {
      type: Number,
      default: 0,
      min: 0
    },
    rating: {
      type: Number,
      default: 4.5,
      min: 0,
      max: 5
    },
    openHours: {
      type: String,
      default: '10:00 AM - 10:00 PM'
    },
    isAuthorizedForWalletPay: {
      type: Boolean,
      default: true
    },
    coordinates: {
      lat: {
        type: Number,
        default: 0
      },
      lng: {
        type: Number,
        default: 0
      }
    }
  },
  {
    timestamps: true
  }
);

shopSchema.index({ distanceKm: 1 });
shopSchema.index({ state: 1, city: 1 });

module.exports = mongoose.model('Shop', shopSchema);
