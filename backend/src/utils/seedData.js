require('dotenv').config();
const mongoose = require('mongoose');
const Shop = require('../models/Shop');
const LiquorProduct = require('../models/LiquorProduct');
const connectDB = require('../config/db');

const seedRetailers = [
  {
    name: 'The Wine & Beer Shop - Connaught Place',
    licenseNumber: 'DL-EX-2024-8841',
    address: 'Block C, Inner Circle, Connaught Place',
    city: 'New Delhi',
    state: 'Delhi',
    distanceKm: 1.2,
    rating: 4.6,
    openHours: '10:00 AM - 10:00 PM',
    isAuthorizedForWalletPay: true,
    coordinates: { lat: 28.6315, lng: 77.2167 }
  },
  {
    name: 'Discovery Wines - Cyber Hub',
    licenseNumber: 'HR-EX-2023-4412',
    address: 'DLF Cyber Hub, DLF Phase 2, Sector 24',
    city: 'Gurugram',
    state: 'Haryana',
    distanceKm: 3.5,
    rating: 4.8,
    openHours: '09:00 AM - 11:30 PM',
    isAuthorizedForWalletPay: true,
    coordinates: { lat: 28.4952, lng: 77.0892 }
  },
  {
    name: 'Drops Total Spirits - Indiranagar',
    licenseNumber: 'KA-EX-2024-1109',
    address: '100 Feet Road, HAL 2nd Stage, Indiranagar',
    city: 'Bengaluru',
    state: 'Karnataka',
    distanceKm: 4.1,
    rating: 4.7,
    openHours: '10:30 AM - 10:30 PM',
    isAuthorizedForWalletPay: true,
    coordinates: { lat: 12.9719, lng: 77.6412 }
  },
  {
    name: 'Living Liquidz - Bandra West',
    licenseNumber: 'MH-EX-2023-9932',
    address: 'Hill Road, Near Mehboob Studio, Bandra West',
    city: 'Mumbai',
    state: 'Maharashtra',
    distanceKm: 2.8,
    rating: 4.5,
    openHours: '10:00 AM - 10:30 PM',
    isAuthorizedForWalletPay: true,
    coordinates: { lat: 19.0544, lng: 72.8402 }
  }
];

const seedProducts = [
  {
    name: 'Amrut Fusion Single Malt Whisky',
    brand: 'Amrut',
    category: 'Whisky',
    bottleSizeMl: 750,
    abvPercentage: 50.0,
    baseMrp: 4500,
    statePrices: [
      { state: 'Delhi', price: 4200, taxPercentage: 20 },
      { state: 'Maharashtra', price: 5400, taxPercentage: 25 },
      { state: 'Karnataka', price: 4600, taxPercentage: 18 },
      { state: 'Haryana', price: 3950, taxPercentage: 15 }
    ]
  },
  {
    name: 'Paul John Edited Single Malt',
    brand: 'Paul John',
    category: 'Whisky',
    bottleSizeMl: 750,
    abvPercentage: 46.0,
    baseMrp: 4200,
    statePrices: [
      { state: 'Delhi', price: 4000, taxPercentage: 20 },
      { state: 'Maharashtra', price: 5100, taxPercentage: 25 },
      { state: 'Karnataka', price: 4300, taxPercentage: 18 },
      { state: 'Haryana', price: 3800, taxPercentage: 15 }
    ]
  },
  {
    name: 'Bira 91 White Craft Beer',
    brand: 'Bira 91',
    category: 'Beer',
    bottleSizeMl: 330,
    abvPercentage: 4.9,
    baseMrp: 150,
    statePrices: [
      { state: 'Delhi', price: 140, taxPercentage: 18 },
      { state: 'Maharashtra', price: 180, taxPercentage: 22 },
      { state: 'Karnataka', price: 165, taxPercentage: 18 },
      { state: 'Haryana', price: 130, taxPercentage: 15 }
    ]
  },
  {
    name: 'Kingfisher Ultra Premium Lager',
    brand: 'Kingfisher',
    category: 'Beer',
    bottleSizeMl: 650,
    abvPercentage: 4.8,
    baseMrp: 210,
    statePrices: [
      { state: 'Delhi', price: 200, taxPercentage: 18 },
      { state: 'Maharashtra', price: 260, taxPercentage: 22 },
      { state: 'Karnataka', price: 220, taxPercentage: 18 },
      { state: 'Haryana', price: 185, taxPercentage: 15 }
    ]
  },
  {
    name: 'Greater Than London Dry Gin',
    brand: 'Greater Than',
    category: 'Gin',
    bottleSizeMl: 750,
    abvPercentage: 42.8,
    baseMrp: 1150,
    statePrices: [
      { state: 'Delhi', price: 1050, taxPercentage: 20 },
      { state: 'Maharashtra', price: 1450, taxPercentage: 25 },
      { state: 'Karnataka', price: 1200, taxPercentage: 18 },
      { state: 'Haryana', price: 950, taxPercentage: 15 }
    ]
  },
  {
    name: 'Old Monk Supreme XXX Rum',
    brand: 'Old Monk',
    category: 'Rum',
    bottleSizeMl: 750,
    abvPercentage: 42.8,
    baseMrp: 650,
    statePrices: [
      { state: 'Delhi', price: 580, taxPercentage: 18 },
      { state: 'Maharashtra', price: 780, taxPercentage: 24 },
      { state: 'Karnataka', price: 680, taxPercentage: 18 },
      { state: 'Haryana', price: 520, taxPercentage: 15 }
    ]
  },
  {
    name: 'Sula Dindori Reserve Shiraz',
    brand: 'Sula Vineyards',
    category: 'Wine',
    bottleSizeMl: 750,
    abvPercentage: 13.5,
    baseMrp: 1450,
    statePrices: [
      { state: 'Delhi', price: 1350, taxPercentage: 18 },
      { state: 'Maharashtra', price: 1450, taxPercentage: 20 },
      { state: 'Karnataka', price: 1550, taxPercentage: 18 },
      { state: 'Haryana', price: 1280, taxPercentage: 15 }
    ]
  }
];

const seedDB = async () => {
  try {
    console.log('[Seed] Connecting to MongoDB...');
    await connectDB();

    console.log('[Seed] Clearing existing shops and products...');
    await Shop.deleteMany({});
    await LiquorProduct.deleteMany({});

    console.log('[Seed] Inserting 4 licensed retailers...');
    const insertedShops = await Shop.insertMany(seedRetailers);
    console.log(`[Seed] Inserted ${insertedShops.length} shops:`);
    insertedShops.forEach((s) => console.log(`   - ${s.name} (${s.city}, ${s.state})`));

    // Map shop prices to products
    const enrichedProducts = seedProducts.map((p, idx) => {
      const assignedShop = insertedShops[idx % insertedShops.length];
      return {
        ...p,
        shopPrices: [
          {
            shopId: assignedShop._id,
            shopName: assignedShop.name,
            price: p.baseMrp,
            inStock: true
          }
        ]
      };
    });

    console.log('[Seed] Inserting 7 Indian liquor products...');
    const insertedProducts = await LiquorProduct.insertMany(enrichedProducts);
    console.log(`[Seed] Inserted ${insertedProducts.length} products:`);
    insertedProducts.forEach((p) => console.log(`   - ${p.name} [${p.category}] - Base MRP: ₹${p.baseMrp}`));

    console.log('\n[Seed] Database successfully seeded with licensed retailers and liquor catalog!');
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error(`[Seed Error] Failed to seed database: ${error.message}`);
    process.exit(1);
  }
};

if (require.main === module) {
  seedDB();
}

module.exports = { seedDB, seedRetailers, seedProducts };
