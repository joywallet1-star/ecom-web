const express = require('express');
const router = express.Router();
const Product = require('../models/product');
const mongoose = require('mongoose');

// =======================================================
// 1. SPECIFIC ROUTES (Categories, Brands) - MUST BE FIRST
// =======================================================

// @desc    Get all categories
// @route   GET /api/products/categories
// @access  Public
router.get('/categories', async (req, res) => {
  try {
    const categories = await Product.distinct('category');
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Get all brands
// @route   GET /api/products/brands
// @access  Public
router.get('/brands', async (req, res) => {
  try {
    const brands = await Product.distinct('brand');
    res.json(brands);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// =======================================================
// 2. FETCH ALL PRODUCTS (Default Index Route)
// =======================================================

// @desc    Fetch all products with search and filters
// @route   GET /api/products
// @access  Public
router.get('/', async (req, res) => {
  try {
    const {
      keyword,
      category,
      brand,
      minPrice,
      maxPrice,
      rating,
      page = 1,
      limit = 12,
      sort = '-createdAt',
    } = req.query;

    let query = {};

    // Text search across multiple fields
    if (keyword) {
      query.$or = [
        { name: { $regex: keyword, $options: 'i' } },
        { description: { $regex: keyword, $options: 'i' } },
        { brand: { $regex: keyword, $options: 'i' } },
        { category: { $regex: keyword, $options: 'i' } }
      ];
    }

    // Filters
    if (category && category !== 'all') query.category = category;
    if (brand && brand !== 'all') query.brand = brand;
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    if (rating) query.rating = { $gte: Number(rating) };

    // Get unique categories and brands for filters
    const categories = await Product.distinct('category');
    const brands = await Product.distinct('brand');

    // Execute query with pagination and sorting
    const products = await Product.find(query)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .sort(sort);

    const total = await Product.countDocuments(query);

    res.json({
      products,
      totalPages: Math.ceil(total / limit),
      currentPage: Number(page),
      totalProducts: total,
      categories,
      brands,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// =======================================================
// 3. ADMIN/CRUD ROUTES (Using root path)
// =======================================================

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
router.post('/', async (req, res) => {
  // Authentication middleware will be needed here: router.post('/', protect, isAdmin, async (req, res) => {
  try {
    const product = new Product({
      name: req.body.name,
      description: req.body.description,
      price: req.body.price,
      category: req.body.category,
      brand: req.body.brand,
      countInStock: req.body.countInStock,
      images: req.body.images || ['https://via.placeholder.com/300'],
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// =======================================================
// 4. DYNAMIC ID ROUTES - MUST BE LAST
// =======================================================

// @desc    Fetch single product, Update a product, Delete a product
// @route   GET/PUT/DELETE /api/products/:id
// @access  Public (GET) / Private/Admin (PUT/DELETE)

router.route('/:id')
  .get(async (req, res) => {
    try {
      // Check if ID is provided and valid
      if (!req.params.id || req.params.id === 'undefined' || !mongoose.Types.ObjectId.isValid(req.params.id)) {
        return res.status(400).json({ message: 'Invalid product ID' });
      }

      const product = await Product.findById(req.params.id);

      if (product) {
        res.json(product);
      } else {
        res.status(404).json({ message: 'Product not found' });
      }
    } catch (error) {
      console.error('Error fetching product:', error);
      res.status(500).json({ message: 'Server error while fetching product' });
    }
  })
  .put(async (req, res) => {
    // Middleware for protect and isAdmin will be needed here
    try {
      const product = await Product.findById(req.params.id);

      if (product) {
        product.name = req.body.name || product.name;
        product.description = req.body.description || product.description;
        product.price = req.body.price || product.price;
        product.category = req.body.category || product.category;
        product.brand = req.body.brand || product.brand;
        product.countInStock = req.body.countInStock || product.countInStock;
        product.images = req.body.images || product.images;

        const updatedProduct = await product.save();
        res.json(updatedProduct);
      } else {
        res.status(404).json({ message: 'Product not found' });
      }
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  })
  .delete(async (req, res) => {
    // Middleware for protect and isAdmin will be needed here
    try {
      const product = await Product.findById(req.params.id);

      if (product) {
        await Product.deleteOne({ _id: req.params.id });
        res.json({ message: 'Product removed' });
      } else {
        res.status(404).json({ message: 'Product not found' });
      }
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  });


module.exports = router;