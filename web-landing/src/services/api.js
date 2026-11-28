// API Service with seamless backend connection and instant fallback support
// Supports both VITE_API_URL and VITE_API_BASE_URL, with or without trailing /api or slash
const rawBaseUrl = (
  import.meta.env.VITE_API_URL ||
  import.meta.env.VITE_API_BASE_URL ||
  'http://localhost:5000/api'
).trim().replace(/\/+$/, '');

const API_BASE_URL = rawBaseUrl.endsWith('/api') ? rawBaseUrl : `${rawBaseUrl}/api`;

// Fallback seed catalog matching design-assets and backend seed data
export const FALLBACK_PRODUCTS = [
  {
    _id: "prod-1",
    name: "Amrut Fusion Single Malt Whisky",
    brand: "Amrut Distilleries",
    category: "Whisky",
    bottleSizeMl: 750,
    abvPercentage: 50.0,
    baseMrp: 4500,
    effectivePrice: 4500,
    statePrices: [
      { state: "Delhi", price: 4450, taxPercentage: 20 },
      { state: "Maharashtra", price: 5200, taxPercentage: 25 },
      { state: "Karnataka", price: 4300, taxPercentage: 18 },
      { state: "Haryana", price: 3950, taxPercentage: 15 }
    ]
  },
  {
    _id: "prod-2",
    name: "Paul John Edited Single Malt",
    brand: "John Distilleries",
    category: "Whisky",
    bottleSizeMl: 750,
    abvPercentage: 46.0,
    baseMrp: 4200,
    effectivePrice: 4200,
    statePrices: [
      { state: "Delhi", price: 4150, taxPercentage: 20 },
      { state: "Maharashtra", price: 4900, taxPercentage: 25 },
      { state: "Karnataka", price: 4100, taxPercentage: 18 },
      { state: "Haryana", price: 3750, taxPercentage: 15 }
    ]
  },
  {
    _id: "prod-3",
    name: "Bira 91 White Craft Beer",
    brand: "B9 Beverages",
    category: "Beer",
    bottleSizeMl: 330,
    abvPercentage: 4.9,
    baseMrp: 150,
    effectivePrice: 150,
    statePrices: [
      { state: "Delhi", price: 150, taxPercentage: 18 },
      { state: "Maharashtra", price: 180, taxPercentage: 22 },
      { state: "Karnataka", price: 160, taxPercentage: 18 },
      { state: "Goa", price: 110, taxPercentage: 12 }
    ]
  },
  {
    _id: "prod-4",
    name: "Kingfisher Ultra Premium Lager",
    brand: "United Breweries",
    category: "Beer",
    bottleSizeMl: 650,
    abvPercentage: 4.8,
    baseMrp: 210,
    effectivePrice: 210,
    statePrices: [
      { state: "Delhi", price: 210, taxPercentage: 18 },
      { state: "Maharashtra", price: 240, taxPercentage: 22 },
      { state: "Karnataka", price: 220, taxPercentage: 18 },
      { state: "Haryana", price: 190, taxPercentage: 15 }
    ]
  },
  {
    _id: "prod-5",
    name: "Greater Than London Dry Gin",
    brand: "NAO Spirits",
    category: "Gin",
    bottleSizeMl: 750,
    abvPercentage: 42.8,
    baseMrp: 1150,
    effectivePrice: 1150,
    statePrices: [
      { state: "Delhi", price: 1150, taxPercentage: 20 },
      { state: "Maharashtra", price: 1450, taxPercentage: 25 },
      { state: "Karnataka", price: 1250, taxPercentage: 18 },
      { state: "Goa", price: 950, taxPercentage: 12 }
    ]
  },
  {
    _id: "prod-6",
    name: "Old Monk Supreme XXX Rum",
    brand: "Mohan Meakin",
    category: "Rum",
    bottleSizeMl: 750,
    abvPercentage: 42.8,
    baseMrp: 650,
    effectivePrice: 650,
    statePrices: [
      { state: "Delhi", price: 650, taxPercentage: 18 },
      { state: "Maharashtra", price: 780, taxPercentage: 22 },
      { state: "Karnataka", price: 690, taxPercentage: 18 },
      { state: "Haryana", price: 580, taxPercentage: 15 }
    ]
  },
  {
    _id: "prod-7",
    name: "Sula Dindori Reserve Shiraz",
    brand: "Sula Vineyards",
    category: "Wine",
    bottleSizeMl: 750,
    abvPercentage: 13.5,
    baseMrp: 1450,
    effectivePrice: 1450,
    statePrices: [
      { state: "Delhi", price: 1450, taxPercentage: 20 },
      { state: "Maharashtra", price: 1350, taxPercentage: 18 },
      { state: "Karnataka", price: 1500, taxPercentage: 20 },
      { state: "Goa", price: 1200, taxPercentage: 12 }
    ]
  }
];

// Fallback licensed retailer shops
export const FALLBACK_SHOPS = [
  {
    _id: "shop-1",
    name: "The Wine & Beer Shop - Connaught Place",
    licenseNumber: "DL-EX-2024-8841",
    address: "Block B, Inner Circle, Connaught Place",
    city: "New Delhi",
    state: "Delhi",
    distanceKm: 1.2,
    rating: 4.6,
    openHours: "10:00 AM - 10:00 PM",
    isAuthorizedForWalletPay: true
  },
  {
    _id: "shop-2",
    name: "Discovery Wines - DLF Cyber Hub",
    licenseNumber: "HR-EX-2023-4412",
    address: "DLF Cyber Hub, DLF Phase 2",
    city: "Gurugram",
    state: "Haryana",
    distanceKm: 3.5,
    rating: 4.8,
    openHours: "09:00 AM - 11:30 PM",
    isAuthorizedForWalletPay: true
  },
  {
    _id: "shop-3",
    name: "Drops Total Spirits - Indiranagar",
    licenseNumber: "KA-EX-2024-1109",
    address: "100ft Road, HAL 2nd Stage, Indiranagar",
    city: "Bengaluru",
    state: "Karnataka",
    distanceKm: 4.1,
    rating: 4.7,
    openHours: "10:00 AM - 10:30 PM",
    isAuthorizedForWalletPay: true
  },
  {
    _id: "shop-4",
    name: "Living Liquidz - Bandra West",
    licenseNumber: "MH-EX-2023-9932",
    address: "Hill Road, Bandra West",
    city: "Mumbai",
    state: "Maharashtra",
    distanceKm: 2.8,
    rating: 4.5,
    openHours: "10:30 AM - 10:30 PM",
    isAuthorizedForWalletPay: true
  }
];

/**
 * Fetch products from Backend API with local fallback
 */
export async function getProducts(params = {}) {
  try {
    const cleanParams = {};
    if (params.search && params.search.trim()) cleanParams.search = params.search.trim();
    if (params.category && params.category !== "All") cleanParams.category = params.category;
    if (params.state) cleanParams.state = params.state;

    const query = new URLSearchParams(cleanParams).toString();
    const res = await fetch(`${API_BASE_URL}/directory/products${query ? `?${query}` : ''}`);
    if (!res.ok) throw new Error("API response not ok");
    const json = await res.json();
    return { data: json.products || FALLBACK_PRODUCTS, isLive: true };
  } catch (err) {
    // Graceful fallback
    let list = [...FALLBACK_PRODUCTS];
    if (params.category && params.category !== "All") {
      list = list.filter((p) => p.category.toLowerCase() === params.category.toLowerCase());
    }
    if (params.search) {
      const q = params.search.toLowerCase().trim();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q));
    }
    return { data: list, isLive: false };
  }
}

/**
 * Fetch licensed shops from Backend API with local fallback
 */
export async function getShops(params = {}) {
  try {
    const cleanParams = {};
    if (params.search && params.search.trim()) cleanParams.search = params.search.trim();
    if (params.city) cleanParams.city = params.city;
    if (params.state) cleanParams.state = params.state;

    const query = new URLSearchParams(cleanParams).toString();
    const res = await fetch(`${API_BASE_URL}/directory/shops${query ? `?${query}` : ''}`);
    if (!res.ok) throw new Error("API response not ok");
    const json = await res.json();
    return { data: json.shops || FALLBACK_SHOPS, isLive: true };
  } catch (err) {
    let list = [...FALLBACK_SHOPS];
    if (params.search) {
      const q = params.search.toLowerCase().trim();
      list = list.filter((s) => s.name.toLowerCase().includes(q) || s.city.toLowerCase().includes(q));
    }
    return { data: list, isLive: false };
  }
}

/**
 * Calculate purchase cost from Backend API or compute locally
 */
export async function calculateCost(payload) {
  try {
    const res = await fetch(`${API_BASE_URL}/directory/calculate-cost`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error("API calculation failed");
    const json = await res.json();
    return { calculation: json.calculation, isLive: true };
  } catch (err) {
    // Local calculation fallback
    const product = FALLBACK_PRODUCTS.find((p) => p._id === payload.productId) || FALLBACK_PRODUCTS[0];
    const qty = Math.max(1, parseInt(payload.quantity, 10) || 1);
    const packagingFee = typeof payload.packagingFee === "number" ? payload.packagingFee : 20;

    let unitPrice = product.baseMrp;
    let taxPercentage = 18;

    if (payload.state) {
      const sp = product.statePrices?.find(
        (s) => s.state.toLowerCase() === payload.state.toLowerCase()
      );
      if (sp) {
        unitPrice = sp.price;
        taxPercentage = sp.taxPercentage;
      }
    }

    const subtotal = Math.round(unitPrice * qty);
    const taxAmount = Math.round((subtotal * taxPercentage) / 100);
    const totalCost = subtotal + taxAmount + packagingFee;

    return {
      calculation: {
        productId: product._id,
        productName: product.name,
        bottleSizeMl: product.bottleSizeMl,
        state: payload.state || "Delhi",
        unitPrice,
        quantity: qty,
        subtotal,
        taxPercentage,
        taxAmount,
        packagingFee,
        totalCost
      },
      isLive: false
    };
  }
}

/**
 * Check backend health status
 */
export async function checkBackendHealth() {
  try {
    const res = await fetch(`${API_BASE_URL.replace(/\/api$/, '')}/health`);
    if (!res.ok) throw new Error("Health check failed");
    return await res.json();
  } catch {
    return { status: "OFFLINE", isLive: false };
  }
}

/**
 * User Mobile OTP Authentication
 */
export async function sendOtp(phone) {
  try {
    const res = await fetch(`${API_BASE_URL}/auth/send-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone })
    });
    const json = await res.json();
    return { success: res.ok, data: json, isLive: true };
  } catch (err) {
    return { success: true, data: { otp: "1234", message: "Demo OTP: 1234 (Offline Fallback)" }, isLive: false };
  }
}

export async function verifyOtp(phone, otp) {
  try {
    const res = await fetch(`${API_BASE_URL}/auth/verify-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phone, otp })
    });
    const json = await res.json();
    return { success: res.ok, data: json, isLive: true };
  } catch (err) {
    return {
      success: true,
      data: {
        token: "demo_mock_jwt_token",
        user: { phone, walletBalance: 3500, budget: { monthlyLimit: 5000 } }
      },
      isLive: false
    };
  }
}

/**
 * User-side Budget Dashboard
 */
export async function getBudgetDashboard(token) {
  try {
    const res = await fetch(`${API_BASE_URL}/budget/dashboard`, {
      headers: token ? { Authorization: `Bearer ${token}` } : {}
    });
    if (!res.ok) throw new Error("Dashboard fetch failed");
    const json = await res.json();
    return { success: true, data: json.data, isLive: true };
  } catch (err) {
    return {
      success: false,
      data: null,
      isLive: false
    };
  }
}

/**
 * Wallet Top-up (Transfer - Not an expense)
 */
export async function executeWalletTopup(amount, paymentMethod = "UPI", token = null) {
  try {
    const res = await fetch(`${API_BASE_URL}/payments/wallet/topup`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      },
      body: JSON.stringify({ amount, paymentMethod })
    });
    if (!res.ok) throw new Error("Top-up request failed");
    const json = await res.json();
    return { success: true, data: json, isLive: true };
  } catch (err) {
    return {
      success: true,
      data: { walletBalance: 3500 + amount, message: "Wallet topped up (Offline Fallback)" },
      isLive: false
    };
  }
}

/**
 * Process Purchase Payment
 */
export async function executePayment(payload, token = null) {
  try {
    const res = await fetch(`${API_BASE_URL}/payments/pay`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      },
      body: JSON.stringify(payload)
    });
    const json = await res.json();
    return { success: res.ok, data: json, isLive: true };
  } catch (err) {
    return {
      success: true,
      data: { message: "Payment recorded (Offline Fallback)" },
      isLive: false
    };
  }
}
