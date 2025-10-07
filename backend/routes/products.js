const express = require('express')
const Product = require('../models/Product')
const { auth, admin, optionalAuth } = require('../middleware/auth')
const { validateProduct, validateObjectId, validatePagination } = require('../middleware/validation')

const router = express.Router()

// @route   GET /api/products
// @desc    Get all products with filtering and pagination
// @access  Public
router.get('/', optionalAuth, validatePagination, async (req, res) => {
  try {
    const {
      page = 1,
      limit = 12,
      category,
      minPrice,
      maxPrice,
      search,
      sort = 'createdAt',
      order = 'desc',
      featured
    } = req.query

    // Build filter object
    const filter = { isActive: true }

    if (category) {
      filter.category = category
    }

    if (minPrice || maxPrice) {
      filter.price = {}
      if (minPrice) filter.price.$gte = parseFloat(minPrice)
      if (maxPrice) filter.price.$lte = parseFloat(maxPrice)
    }

    if (featured === 'true') {
      filter.isFeatured = true
    }

    // Build search query
    if (search) {
      filter.$text = { $search: search }
    }

    // Build sort object
    const sortObj = {}
    sortObj[sort] = order === 'desc' ? -1 : 1

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit)

    // Execute query
    const products = await Product.find(filter)
      .sort(sortObj)
      .skip(skip)
      .limit(parseInt(limit))
      .populate('createdBy', 'name')

    const total = await Product.countDocuments(filter)

    res.json({
      products,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        totalProducts: total,
        hasNext: skip + products.length < total,
        hasPrev: parseInt(page) > 1
      }
    })
  } catch (error) {
    console.error('Get products error:', error)
    res.status(500).json({ message: 'Server error' })
  }
})

// @route   GET /api/products/search
// @desc    Search products
// @access  Public
router.get('/search', optionalAuth, async (req, res) => {
  try {
    const { q, limit = 10 } = req.query

    if (!q) {
      return res.status(400).json({ message: 'Search query is required' })
    }

    const products = await Product.find({
      $text: { $search: q },
      isActive: true
    })
    .limit(parseInt(limit))
    .select('name price images category brand rating')

    res.json({ products })
  } catch (error) {
    console.error('Search products error:', error)
    res.status(500).json({ message: 'Server error' })
  }
})

// @route   GET /api/products/categories
// @desc    Get all categories
// @access  Public
router.get('/categories', async (req, res) => {
  try {
    const categories = await Product.distinct('category', { isActive: true })
    res.json({ categories })
  } catch (error) {
    console.error('Get categories error:', error)
    res.status(500).json({ message: 'Server error' })
  }
})

// @route   GET /api/products/featured
// @desc    Get featured products
// @access  Public
router.get('/featured', async (req, res) => {
  try {
    const products = await Product.find({
      isFeatured: true,
      isActive: true
    })
    .limit(8)
    .sort({ createdAt: -1 })

    res.json({ products })
  } catch (error) {
    console.error('Get featured products error:', error)
    res.status(500).json({ message: 'Server error' })
  }
})

// @route   GET /api/products/:id
// @desc    Get single product
// @access  Public
router.get('/:id', optionalAuth, validateObjectId('id'), async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('createdBy', 'name')
      .populate('reviews.user', 'name avatar')

    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }

    res.json({ product })
  } catch (error) {
    console.error('Get product error:', error)
    res.status(500).json({ message: 'Server error' })
  }
})

// @route   POST /api/products
// @desc    Create new product
// @access  Private/Admin
router.post('/', auth, admin, validateProduct, async (req, res) => {
  try {
    const productData = {
      ...req.body,
      createdBy: req.user._id
    }

    const product = new Product(productData)
    await product.save()

    res.status(201).json({
      message: 'Product created successfully',
      product
    })
  } catch (error) {
    console.error('Create product error:', error)
    res.status(500).json({ message: 'Server error' })
  }
})

// @route   PUT /api/products/:id
// @desc    Update product
// @access  Private/Admin
router.put('/:id', auth, admin, validateObjectId('id'), async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )

    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }

    res.json({
      message: 'Product updated successfully',
      product
    })
  } catch (error) {
    console.error('Update product error:', error)
    res.status(500).json({ message: 'Server error' })
  }
})

// @route   DELETE /api/products/:id
// @desc    Delete product
// @access  Private/Admin
router.delete('/:id', auth, admin, validateObjectId('id'), async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id)

    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }

    res.json({ message: 'Product deleted successfully' })
  } catch (error) {
    console.error('Delete product error:', error)
    res.status(500).json({ message: 'Server error' })
  }
})

// @route   POST /api/products/:id/reviews
// @desc    Add product review
// @access  Private
router.post('/:id/reviews', auth, validateObjectId('id'), async (req, res) => {
  try {
    const { rating, comment } = req.body

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: 'Rating must be between 1 and 5' })
    }

    const product = await Product.findById(req.params.id)
    if (!product) {
      return res.status(404).json({ message: 'Product not found' })
    }

    // Check if user already reviewed this product
    const existingReview = product.reviews.find(
      review => review.user.toString() === req.user._id.toString()
    )

    if (existingReview) {
      return res.status(400).json({ message: 'You have already reviewed this product' })
    }

    // Add review
    product.reviews.push({
      user: req.user._id,
      rating,
      comment: comment || ''
    })

    await product.save()

    res.status(201).json({
      message: 'Review added successfully',
      product
    })
  } catch (error) {
    console.error('Add review error:', error)
    res.status(500).json({ message: 'Server error' })
  }
})

module.exports = router

