const LiquorProduct = require('../models/LiquorProduct');
const Shop = require('../models/Shop');
const { normalizeState } = require('../config/stateRules');

/**
 * @route   GET /api/directory/products
 * @desc    Search and list liquor products with optional category and state price filters
 * @access  Public
 */
const getProducts = async (req, res, next) => {
  try {
    const { search, category, state, minPrice, maxPrice, sortBy, page = 1, limit = 50 } = req.query;

    const query = {};

    if (search && search.trim()) {
      const searchRegex = new RegExp(search.trim(), 'i');
      query.$or = [{ name: searchRegex }, { brand: searchRegex }];
    }

    if (category && category.trim() && category.trim().toLowerCase() !== 'all') {
      query.category = new RegExp(`^${category.trim()}$`, 'i');
    }

    const products = await LiquorProduct.find(query).lean();

    // Process state-wise prices if state filter provided
    const normalizedTargetState = state ? normalizeState(state) : null;

    let enrichedProducts = products.map((prod) => {
      let effectivePrice = prod.baseMrp;
      let effectiveTax = 18;

      if (normalizedTargetState && prod.statePrices && prod.statePrices.length > 0) {
        const statePriceObj = prod.statePrices.find(
          (sp) => normalizeState(sp.state) === normalizedTargetState
        );
        if (statePriceObj) {
          effectivePrice = statePriceObj.price;
          effectiveTax = statePriceObj.taxPercentage || 18;
        }
      }

      return {
        ...prod,
        effectivePrice,
        effectiveTax
      };
    });

    if (minPrice !== undefined) {
      enrichedProducts = enrichedProducts.filter((p) => p.effectivePrice >= Number(minPrice));
    }
    if (maxPrice !== undefined) {
      enrichedProducts = enrichedProducts.filter((p) => p.effectivePrice <= Number(maxPrice));
    }

    if (sortBy === 'price_asc') {
      enrichedProducts.sort((a, b) => a.effectivePrice - b.effectivePrice);
    } else if (sortBy === 'price_desc') {
      enrichedProducts.sort((a, b) => b.effectivePrice - a.effectivePrice);
    } else if (sortBy === 'name') {
      enrichedProducts.sort((a, b) => a.name.localeCompare(b.name));
    }

    // Pagination
    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const total = enrichedProducts.length;
    const paginatedProducts = enrichedProducts.slice((pageNum - 1) * limitNum, pageNum * limitNum);

    return res.status(200).json({
      success: true,
      total,
      page: pageNum,
      totalPages: Math.ceil(total / limitNum),
      products: paginatedProducts
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/directory/shops
 * @desc    Get licensed retail shops, filtered by city/state, sorted by distanceKm
 * @access  Public
 */
const getShops = async (req, res, next) => {
  try {
    const { city, state, search } = req.query;

    const query = {};

    if (city && city.trim()) {
      query.city = new RegExp(city.trim(), 'i');
    }

    if (state && state.trim()) {
      query.state = new RegExp(state.trim(), 'i');
    }

    if (search && search.trim()) {
      const searchRegex = new RegExp(search.trim(), 'i');
      query.$or = [{ name: searchRegex }, { address: searchRegex }, { licenseNumber: searchRegex }];
    }

    // Sorted by distanceKm ascending
    const shops = await Shop.find(query).sort({ distanceKm: 1 }).lean();

    return res.status(200).json({
      success: true,
      count: shops.length,
      shops
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   POST /api/directory/calculate-cost
 * @desc    Calculate itemized cost: unitPrice * quantity + state excise tax + packaging fee
 * @access  Public
 */
const calculateCost = async (req, res, next) => {
  try {
    const { productId, quantity = 1, state, packagingFee = 20 } = req.body;

    if (!productId) {
      return res.status(400).json({
        success: false,
        error: 'productId is required'
      });
    }

    const product = await LiquorProduct.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        error: 'Product not found'
      });
    }

    const qty = Math.max(1, parseInt(quantity, 10) || 1);
    const pkgFee = Math.max(0, Number(packagingFee) || 0);

    let unitPrice = product.baseMrp;
    let taxPercentage = 18;

    if (state && product.statePrices && product.statePrices.length > 0) {
      const normalizedState = normalizeState(state);
      const statePriceObj = product.statePrices.find(
        (sp) => normalizeState(sp.state) === normalizedState
      );
      if (statePriceObj) {
        unitPrice = statePriceObj.price;
        taxPercentage = statePriceObj.taxPercentage || 18;
      }
    }

    const subtotal = Math.round(unitPrice * qty * 100) / 100;
    const taxAmount = Math.round(((subtotal * taxPercentage) / 100) * 100) / 100;
    const totalCost = Math.round((subtotal + taxAmount + pkgFee) * 100) / 100;

    return res.status(200).json({
      success: true,
      calculation: {
        product: {
          id: product._id,
          name: product.name,
          brand: product.brand,
          bottleSizeMl: product.bottleSizeMl
        },
        productId: product._id,
        productName: product.name,
        bottleSizeMl: product.bottleSizeMl,
        state: state || 'Default',
        unitPrice,
        quantity: qty,
        subtotal,
        taxPercentage,
        taxAmount,
        packagingFee: pkgFee,
        totalCost
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProducts,
  getShops,
  calculateCost
};
