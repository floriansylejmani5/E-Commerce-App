const express = require('express')
const Product = require('../models/Product')
const { auth, admin, optionalAuth } = require('../middleware/auth')
const { validateProduct, validateObjectId, validatePagination } = require('../middleware/validation')
const fs = require('fs')
const path = require('path')

const router = express.Router()

// Helper function to get products from JSON file
const getProductsFromFile = () => {
  try {
    const productsFile = path.join(__dirname, '../data/products.json')
    if (fs.existsSync(productsFile)) {
      const data = fs.readFileSync(productsFile, 'utf8')
      return JSON.parse(data)
    }
    return []
  } catch (error) {
    console.error('Error reading products file:', error)
    return []
  }
}

// Helper function to filter products
const filterProducts = (products, filter) => {
  return products.filter(product => {
    if (filter.category && product.category !== filter.category) return false
    if (filter.minPrice && product.price < filter.minPrice) return false
    if (filter.maxPrice && product.price > filter.maxPrice) return false
    if (filter.search) {
      const searchTerm = filter.search.toLowerCase()
      const searchableText = `${product.name} ${product.description} ${product.category}`.toLowerCase()
      if (!searchableText.includes(searchTerm)) return false
    }
    if (filter.featured && !product.isFeatured) return false
    return true
  })
}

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

    if (search) {
      filter.search = search
    }

    let products = []
    let total = 0

    try {
      // Try to get from MongoDB first
      const sortObj = {}
      sortObj[sort] = order === 'desc' ? -1 : 1
      const skip = (parseInt(page) - 1) * parseInt(limit)

      products = await Product.find(filter)
        .sort(sortObj)
        .skip(skip)
        .limit(parseInt(limit))
        .populate('createdBy', 'name')

      total = await Product.countDocuments(filter)
    } catch (dbError) {
      console.log('MongoDB not available, using JSON file fallback')
      
      // Fallback to JSON file
      const allProducts = getProductsFromFile()
      const filteredProducts = filterProducts(allProducts, filter)
      
      // Transform products to match MongoDB structure
      const transformedProducts = filteredProducts.map((product, index) => ({
        _id: product._id || product.id || `product_${index}`,
        name: product.name,
        description: product.description,
        price: product.price,
        category: product.category,
        images: product.image ? [{ url: product.image }] : [],
        stock: product.stock || 0,
        rating: {
          average: product.rating || 0,
          count: product.numReviews || 0
        },
        isActive: true,
        isFeatured: product.isFeatured !== false,
        createdAt: new Date(),
        updatedAt: new Date()
      }))
      
      // Sort products
      transformedProducts.sort((a, b) => {
        let aVal = a[sort] || a.createdAt || new Date()
        let bVal = b[sort] || b.createdAt || new Date()
        
        if (sort === 'price' || sort === 'rating') {
          aVal = parseFloat(aVal) || 0
          bVal = parseFloat(bVal) || 0
        }
        
        if (order === 'desc') {
          return bVal > aVal ? 1 : -1
        } else {
          return aVal > bVal ? 1 : -1
        }
      })
      
      // Pagination
      const skip = (parseInt(page) - 1) * parseInt(limit)
      products = transformedProducts.slice(skip, skip + parseInt(limit))
      total = transformedProducts.length
    }

    res.json({
      products,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(total / parseInt(limit)),
        totalProducts: total,
        hasNext: (parseInt(page) - 1) * parseInt(limit) + products.length < total,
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

    let products = []

    try {
      // Try MongoDB first
      products = await Product.find({
        $text: { $search: q },
        isActive: true
      })
      .limit(parseInt(limit))
      .select('name price images category brand rating')
    } catch (dbError) {
      console.log('MongoDB not available, using JSON file fallback')
      
      // Fallback to JSON file
      const allProducts = getProductsFromFile()
      const searchTerm = q.toLowerCase()
      
      products = allProducts
        .filter(product => {
          const searchableText = `${product.name} ${product.description} ${product.category}`.toLowerCase()
          return searchableText.includes(searchTerm)
        })
        .slice(0, parseInt(limit))
        .map((product, index) => ({
          _id: product._id || product.id || `product_${index}`,
          name: product.name,
          price: product.price,
          images: product.image ? [{ url: product.image }] : [],
          category: product.category,
          brand: product.brand || '',
          rating: {
            average: product.rating || 0,
            count: product.numReviews || 0
          }
        }))
    }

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
    let categories = []

    try {
      // Try MongoDB first
      categories = await Product.distinct('category', { isActive: true })
    } catch (dbError) {
      console.log('MongoDB not available, using JSON file fallback')
      
      // Fallback to JSON file
      const allProducts = getProductsFromFile()
      categories = [...new Set(allProducts.map(product => product.category))]
    }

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
    let products = []

    try {
      // Try MongoDB first
      products = await Product.find({
        isFeatured: true,
        isActive: true
      })
      .limit(8)
      .sort({ createdAt: -1 })
    } catch (dbError) {
      console.log('MongoDB not available, using JSON file fallback')
      
      // Fallback to JSON file
      const allProducts = getProductsFromFile()
      products = allProducts
        .filter(product => product.isFeatured !== false) // Default to featured if not specified
        .slice(0, 8)
        .map((product, index) => ({
          _id: product._id || product.id || `product_${index}`,
          name: product.name,
          description: product.description,
          price: product.price,
          category: product.category,
          images: product.image ? [{ url: product.image }] : [],
          stock: product.stock || 0,
          rating: {
            average: product.rating || 0,
            count: product.numReviews || 0
          },
          isActive: true,
          isFeatured: product.isFeatured !== false,
          createdAt: new Date(),
          updatedAt: new Date()
        }))
    }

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
    let product = null

    try {
      // Try MongoDB first
      product = await Product.findById(req.params.id)
        .populate('createdBy', 'name')
        .populate('reviews.user', 'name avatar')
    } catch (dbError) {
      console.log('MongoDB not available, using JSON file fallback')
      
      // Fallback to JSON file
      const allProducts = getProductsFromFile()
      const foundProduct = allProducts.find(p => p._id === req.params.id || p.id === req.params.id)
      
      if (foundProduct) {
        product = {
          _id: foundProduct._id || foundProduct.id || req.params.id,
          name: foundProduct.name,
          description: foundProduct.description,
          price: foundProduct.price,
          category: foundProduct.category,
          images: foundProduct.image ? [{ url: foundProduct.image }] : [],
          stock: foundProduct.stock || 0,
          rating: {
            average: foundProduct.rating || 0,
            count: foundProduct.numReviews || 0
          },
          isActive: true,
          isFeatured: foundProduct.isFeatured !== false,
          createdAt: new Date(),
          updatedAt: new Date()
        }
      }
    }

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
