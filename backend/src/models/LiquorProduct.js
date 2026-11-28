const mongoose = require('mongoose');

const statePriceSchema = new mongoose.Schema(
  {
    state: {
      type: String,
      required: true,
      trim: true
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    taxPercentage: {
      type: Number,
      default: 18,
      min: 0
    }
  },
  { _id: false }
);

const shopPriceSchema = new mongoose.Schema(
  {
    shopId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Shop'
    },
    shopName: {
      type: String,
      trim: true
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    inStock: {
      type: Boolean,
      default: true
    }
  },
  { _id: false }
);

const liquorProductSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Liquor product name is required'],
      trim: true
    },
    brand: {
      type: String,
      required: [true, 'Brand is required'],
      trim: true
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ['Whisky', 'Beer', 'Vodka', 'Rum', 'Wine', 'Gin', 'Tequila']
    },
    bottleSizeMl: {
      type: Number,
      required: [true, 'Bottle size in ml is required'],
      min: 1
    },
    abvPercentage: {
      type: Number,
      required: [true, 'ABV percentage is required'],
      min: 0,
      max: 100
    },
    baseMrp: {
      type: Number,
      required: [true, 'Base MRP is required'],
      min: 0
    },
    statePrices: [statePriceSchema],
    shopPrices: [shopPriceSchema]
  },
  {
    timestamps: true
  }
);

liquorProductSchema.index({ name: 'text', brand: 'text', category: 'text' });

module.exports = mongoose.model('LiquorProduct', liquorProductSchema);
