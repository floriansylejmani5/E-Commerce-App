import { useState, useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { Star, ShoppingCart, Heart, Eye, Filter, Search, Grid, List } from 'lucide-react'
import toast from 'react-hot-toast'

const Products = () => {
  const { addToCart } = useCart()
  const [searchParams, setSearchParams] = useSearchParams()
  const [viewMode, setViewMode] = useState('grid')
  const [showFilters, setShowFilters] = useState(false)

  // Get filters from URL
  const page = parseInt(searchParams.get('page')) || 1
  const category = searchParams.get('category') || ''
  const search = searchParams.get('search') || ''
  const minPrice = searchParams.get('minPrice') || ''
  const maxPrice = searchParams.get('maxPrice') || ''
  const sort = searchParams.get('sort') || 'createdAt'
  const order = searchParams.get('order') || 'desc'

  // Static products data (same as in Home.jsx)
  const allProducts = [
    // Electronics
    {
      _id: 'elec1',
      name: 'iPhone 15 Pro',
      price: 999,
      category: 'elektronika',
      images: [{ url: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500' }],
      stock: 10,
      rating: { average: 4.8, count: 120 },
      description: 'Latest iPhone with A17 Pro chip and titanium design',
      createdAt: new Date('2024-01-15')
    },
    {
      _id: 'elec2',
      name: 'MacBook Pro M3',
      price: 1999,
      category: 'elektronika',
      images: [{ url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500' }],
      stock: 8,
      rating: { average: 4.9, count: 85 },
      description: 'Powerful laptop with M3 chip for professionals',
      createdAt: new Date('2024-01-10')
    },
    {
      _id: 'elec3',
      name: 'Sony WH-1000XM5',
      price: 399,
      category: 'elektronika',
      images: [{ url: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500' }],
      stock: 15,
      rating: { average: 4.7, count: 200 },
      description: 'Premium noise-canceling headphones',
      createdAt: new Date('2024-01-05')
    },
    {
      _id: 'elec4',
      name: 'Samsung Galaxy S24',
      price: 899,
      category: 'elektronika',
      images: [{ url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500' }],
      stock: 12,
      rating: { average: 4.6, count: 150 },
      description: 'Advanced Android smartphone with AI features',
      createdAt: new Date('2024-01-12')
    },
    {
      _id: 'elec5',
      name: 'iPad Air M2',
      price: 599,
      category: 'elektronika',
      images: [{ url: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500' }],
      stock: 20,
      rating: { average: 4.8, count: 95 },
      description: 'Versatile tablet for work and creativity',
      createdAt: new Date('2024-01-08')
    },
    // Clothing
    {
      _id: 'cloth1',
      name: 'Classic Denim Jacket',
      price: 89,
      category: 'clothing',
      images: [{ url: 'https://images.unsplash.com/photo-1551028719-001c67a0d6e7?w=500' }],
      stock: 25,
      rating: { average: 4.5, count: 80 },
      description: 'Timeless denim jacket for any occasion',
      createdAt: new Date('2024-01-20')
    },
    {
      _id: 'cloth2',
      name: 'Cotton T-Shirt',
      price: 29,
      category: 'clothing',
      images: [{ url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500' }],
      stock: 50,
      rating: { average: 4.3, count: 120 },
      description: 'Comfortable cotton t-shirt in various colors',
      createdAt: new Date('2024-01-18')
    },
    {
      _id: 'cloth3',
      name: 'Wool Sweater',
      price: 79,
      category: 'clothing',
      images: [{ url: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500' }],
      stock: 30,
      rating: { average: 4.6, count: 65 },
      description: 'Warm and cozy wool sweater for winter',
      createdAt: new Date('2024-01-16')
    },
    {
      _id: 'cloth4',
      name: 'Leather Boots',
      price: 149,
      category: 'clothing',
      images: [{ url: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500' }],
      stock: 18,
      rating: { average: 4.7, count: 45 },
      description: 'Durable leather boots for all seasons',
      createdAt: new Date('2024-01-14')
    },
    {
      _id: 'cloth5',
      name: 'Summer Dress',
      price: 59,
      category: 'clothing',
      images: [{ url: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500' }],
      stock: 35,
      rating: { average: 4.4, count: 90 },
      description: 'Elegant summer dress for special occasions',
      createdAt: new Date('2024-01-22')
    },
    // Books
    {
      _id: 'book1',
      name: 'The Great Gatsby',
      price: 12,
      category: 'books',
      images: [{ url: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500' }],
      stock: 100,
      rating: { average: 4.8, count: 500 },
      description: 'Classic American novel by F. Scott Fitzgerald',
      createdAt: new Date('2024-01-25')
    },
    {
      _id: 'book2',
      name: 'To Kill a Mockingbird',
      price: 14,
      category: 'books',
      images: [{ url: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500' }],
      stock: 80,
      rating: { average: 4.9, count: 400 },
      description: 'Harper Lee\'s masterpiece about justice and morality',
      createdAt: new Date('2024-01-23')
    },
    {
      _id: 'book3',
      name: '1984',
      price: 13,
      category: 'books',
      images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
      stock: 90,
      rating: { average: 4.7, count: 350 },
      description: 'George Orwell\'s dystopian masterpiece',
      createdAt: new Date('2024-01-21')
    },
    {
      _id: 'book4',
      name: 'Pride and Prejudice',
      price: 11,
      category: 'books',
      images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
      stock: 70,
      rating: { average: 4.6, count: 280 },
      description: 'Jane Austen\'s romantic classic',
      createdAt: new Date('2024-01-19')
    },
    {
      _id: 'book5',
      name: 'The Catcher in the Rye',
      price: 15,
      category: 'books',
      images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
      stock: 60,
      rating: { average: 4.5, count: 200 },
      description: 'J.D. Salinger\'s coming-of-age novel',
      createdAt: new Date('2024-01-17')
    },
    // Home
    {
      _id: 'home1',
      name: 'Modern Coffee Table',
      price: 299,
      category: 'home',
      images: [{ url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500' }],
      stock: 15,
      rating: { average: 4.6, count: 45 },
      description: 'Sleek modern coffee table for your living room',
      createdAt: new Date('2024-01-30')
    },
    {
      _id: 'home2',
      name: 'LED Floor Lamp',
      price: 89,
      category: 'home',
      images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
      stock: 25,
      rating: { average: 4.4, count: 60 },
      description: 'Energy-efficient LED floor lamp with dimmer',
      createdAt: new Date('2024-01-28')
    },
    {
      _id: 'home3',
      name: 'Throw Pillow Set',
      price: 39,
      category: 'home',
      images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
      stock: 40,
      rating: { average: 4.3, count: 85 },
      description: 'Decorative throw pillows for your sofa',
      createdAt: new Date('2024-01-26')
    },
    {
      _id: 'home4',
      name: 'Wall Art Canvas',
      price: 79,
      category: 'home',
      images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
      stock: 20,
      rating: { average: 4.5, count: 30 },
      description: 'Beautiful canvas wall art for home decoration',
      createdAt: new Date('2024-01-24')
    },
    {
      _id: 'home5',
      name: 'Kitchen Knife Set',
      price: 129,
      category: 'home',
      images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
      stock: 18,
      rating: { average: 4.7, count: 55 },
      description: 'Professional kitchen knife set with block',
      createdAt: new Date('2024-01-22')
    },
    // Sports
    {
      _id: 'sport1',
      name: 'Yoga Mat',
      price: 49,
      category: 'sports',
      images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
      stock: 30,
      rating: { average: 4.5, count: 75 },
      description: 'Non-slip yoga mat for all fitness levels',
      createdAt: new Date('2024-02-01')
    },
    {
      _id: 'sport2',
      name: 'Running Shoes',
      price: 129,
      category: 'sports',
      images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
      stock: 25,
      rating: { average: 4.6, count: 90 },
      description: 'Comfortable running shoes for daily workouts',
      createdAt: new Date('2024-01-29')
    },
    {
      _id: 'sport3',
      name: 'Dumbbell Set',
      price: 89,
      category: 'sports',
      images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
      stock: 20,
      rating: { average: 4.4, count: 40 },
      description: 'Adjustable dumbbell set for home gym',
      createdAt: new Date('2024-01-27')
    },
    {
      _id: 'sport4',
      name: 'Basketball',
      price: 29,
      category: 'sports',
      images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
      stock: 35,
      rating: { average: 4.3, count: 65 },
      description: 'Official size basketball for outdoor play',
      createdAt: new Date('2024-01-25')
    },
    {
      _id: 'sport5',
      name: 'Fitness Tracker',
      price: 199,
      category: 'sports',
      images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
      stock: 15,
      rating: { average: 4.7, count: 120 },
      description: 'Smart fitness tracker with heart rate monitor',
      createdAt: new Date('2024-01-23')
    },
    // Beauty
    {
      _id: 'beauty1',
      name: 'Anti-Aging Serum',
      price: 79,
      category: 'beauty',
      images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
      stock: 40,
      rating: { average: 4.6, count: 150 },
      description: 'Premium anti-aging serum with vitamin C',
      createdAt: new Date('2024-02-05')
    },
    {
      _id: 'beauty2',
      name: 'Moisturizing Cream',
      price: 39,
      category: 'beauty',
      images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
      stock: 60,
      rating: { average: 4.4, count: 200 },
      description: 'Hydrating moisturizing cream for all skin types',
      createdAt: new Date('2024-02-03')
    },
    {
      _id: 'beauty3',
      name: 'Lipstick Set',
      price: 49,
      category: 'beauty',
      images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
      stock: 35,
      rating: { average: 4.5, count: 85 },
      description: 'Long-lasting lipstick set in 6 shades',
      createdAt: new Date('2024-02-01')
    },
    {
      _id: 'beauty4',
      name: 'Face Mask Pack',
      price: 29,
      category: 'beauty',
      images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
      stock: 50,
      rating: { average: 4.3, count: 95 },
      description: 'Hydrating face mask pack for weekly treatment',
      createdAt: new Date('2024-01-29')
    },
    {
      _id: 'beauty5',
      name: 'Perfume Collection',
      price: 89,
      category: 'beauty',
      images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
      stock: 25,
      rating: { average: 4.7, count: 110 },
      description: 'Luxury perfume collection with 3 fragrances',
      createdAt: new Date('2024-01-27')
    }
  ]

  // Get unique categories
  const categories = [...new Set(allProducts.map(p => p.category))]

  // Filter and sort products
  const { products, pagination } = useMemo(() => {
    let filteredProducts = [...allProducts]

    // Filter by category
    if (category) {
      filteredProducts = filteredProducts.filter(p => p.category === category)
    }

    // Filter by search
    if (search) {
      const searchTerm = search.toLowerCase()
      filteredProducts = filteredProducts.filter(p => 
        p.name.toLowerCase().includes(searchTerm) || 
        p.description.toLowerCase().includes(searchTerm)
      )
    }

    // Filter by price range
    if (minPrice) {
      filteredProducts = filteredProducts.filter(p => p.price >= parseFloat(minPrice))
    }
    if (maxPrice) {
      filteredProducts = filteredProducts.filter(p => p.price <= parseFloat(maxPrice))
    }

    // Sort products
    filteredProducts.sort((a, b) => {
      let aValue, bValue
      
      switch (sort) {
        case 'price':
          aValue = a.price
          bValue = b.price
          break
        case 'name':
          aValue = a.name
          bValue = b.name
          break
        case 'rating.average':
          aValue = a.rating?.average || 0
          bValue = b.rating?.average || 0
          break
        case 'createdAt':
        default:
          aValue = a.createdAt
          bValue = b.createdAt
          break
      }

      if (order === 'desc') {
        return bValue > aValue ? 1 : -1
      } else {
        return aValue > bValue ? 1 : -1
      }
    })

    // Pagination
    const itemsPerPage = 12
    const startIndex = (page - 1) * itemsPerPage
    const endIndex = startIndex + itemsPerPage
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex)

    return {
      products: paginatedProducts,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(filteredProducts.length / itemsPerPage),
        totalProducts: filteredProducts.length,
        hasNext: endIndex < filteredProducts.length,
        hasPrev: page > 1
      }
    }
  }, [allProducts, page, category, search, minPrice, maxPrice, sort, order])

  const handleFilterChange = (key, value) => {
    const newParams = new URLSearchParams(searchParams)
    if (value) {
      newParams.set(key, value)
    } else {
      newParams.delete(key)
    }
    newParams.set('page', '1') // Reset to first page
    setSearchParams(newParams)
  }

  const handleSearch = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const searchValue = formData.get('search')
    handleFilterChange('search', searchValue)
  }

  const handleAddToCart = (product) => {
    addToCart(product)
    toast.success(`${product.name} added to cart!`)
  }

  const sortOptions = [
    { value: 'createdAt', label: 'Newest First' },
    { value: 'price', label: 'Price: Low to High' },
    { value: '-price', label: 'Price: High to Low' },
    { value: 'name', label: 'Name: A to Z' },
    { value: '-name', label: 'Name: Z to A' },
    { value: 'rating.average', label: 'Highest Rated' }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Products
          </h1>
          <p className="text-gray-600">
            Discover our amazing collection of products
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className={`lg:w-64 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Filters</h3>
                <button
                  onClick={() => setShowFilters(false)}
                  className="lg:hidden"
                >
                  ✕
                </button>
              </div>

              {/* Search */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-2">Search</h4>
                <form onSubmit={handleSearch}>
                  <div className="relative">
                    <input
                      type="text"
                      name="search"
                      placeholder="Search products..."
                      defaultValue={search}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    />
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                  </div>
                </form>
              </div>

              {/* Category Filter */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-2">Category</h4>
                <select
                  value={category}
                  onChange={(e) => handleFilterChange('category', e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                >
                  <option value="">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-2">Price Range</h4>
                <div className="space-y-2">
                  <input
                    type="number"
                    placeholder="Min Price"
                    value={minPrice}
                    onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                  <input
                    type="number"
                    placeholder="Max Price"
                    value={maxPrice}
                    onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                  />
                </div>
              </div>

              {/* Clear Filters */}
              <button
                onClick={() => setSearchParams({})}
                className="w-full btn btn-outline btn-sm"
              >
                Clear All Filters
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="bg-white rounded-lg shadow-md p-4 mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setShowFilters(!showFilters)}
                    className="lg:hidden btn btn-outline btn-sm flex items-center"
                  >
                    <Filter className="h-4 w-4 mr-1" />
                    Filters
                  </button>
                  <p className="text-sm text-gray-600">
                    {pagination.totalProducts || 0} products found
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  {/* Sort */}
                  <select
                    value={`${order === 'desc' ? '-' : ''}${sort}`}
                    onChange={(e) => {
                      const value = e.target.value
                      const isDesc = value.startsWith('-')
                      const sortField = isDesc ? value.slice(1) : value
                      handleFilterChange('sort', sortField)
                      handleFilterChange('order', isDesc ? 'desc' : 'asc')
                    }}
                    className="p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    {sortOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>

                  {/* View Mode */}
                  <div className="flex border border-gray-300 rounded-md">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 ${viewMode === 'grid' ? 'bg-primary-600 text-white' : 'text-gray-600'}`}
                    >
                      <Grid className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 ${viewMode === 'list' ? 'bg-primary-600 text-white' : 'text-gray-600'}`}
                    >
                      <List className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Products Grid/List */}
            {products.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-600">No products found</p>
              </div>
            ) : (
              <>
                <div className={`grid gap-6 ${
                  viewMode === 'grid' 
                    ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
                    : 'grid-cols-1'
                }`}>
                  {products.map((product) => (
                    <div key={product._id} className={`group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 ${
                      viewMode === 'list' ? 'flex' : ''
                    }`}>
                      <div className={`relative ${viewMode === 'list' ? 'w-48 flex-shrink-0' : ''}`}>
                        <img
                          src={product.images[0]?.url || '/placeholder-product.jpg'}
                          alt={product.name}
                          className={`w-full object-cover group-hover:scale-105 transition-transform duration-300 ${
                            viewMode === 'list' ? 'h-48' : 'h-48'
                          }`}
                        />
                        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <button className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100">
                            <Heart className="h-4 w-4 text-gray-600" />
                          </button>
                        </div>
                        {product.discountPercentage > 0 && (
                          <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-semibold">
                            -{product.discountPercentage}%
                          </div>
                        )}
                      </div>
                      <div className={`p-4 ${viewMode === 'list' ? 'flex-1' : ''}`}>
                        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                          {product.name}
                        </h3>
                        <div className="flex items-center mb-2">
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`h-4 w-4 ${
                                  i < Math.floor(product.rating?.average || 0)
                                    ? 'text-yellow-400 fill-current'
                                    : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                          <span className="ml-2 text-sm text-gray-500">
                            ({product.rating?.count || 0})
                          </span>
                        </div>
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-2">
                            <span className="text-lg font-bold text-primary-600">
                              ${product.price}
                            </span>
                            {product.originalPrice && product.originalPrice > product.price && (
                              <span className="text-sm text-gray-500 line-through">
                                ${product.originalPrice}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className={`flex space-x-2 ${viewMode === 'list' ? 'w-64' : ''}`}>
                          <button
                            onClick={() => handleAddToCart(product)}
                            className="flex-1 btn btn-primary btn-sm flex items-center justify-center"
                          >
                            <ShoppingCart className="h-4 w-4 mr-1" />
                            Add to Cart
                          </button>
                          <Link
                            to={`/products/${product._id}`}
                            className="btn btn-outline btn-sm flex items-center justify-center"
                          >
                            <Eye className="h-4 w-4" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Pagination */}
                {pagination.totalPages > 1 && (
                  <div className="mt-8 flex justify-center">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleFilterChange('page', page - 1)}
                        disabled={!pagination.hasPrev}
                        className="btn btn-outline btn-sm disabled:opacity-50"
                      >
                        Previous
                      </button>
                      
                      {[...Array(pagination.totalPages)].map((_, i) => {
                        const pageNum = i + 1
                        const isCurrentPage = pageNum === page
                        
                        if (
                          pageNum === 1 ||
                          pageNum === pagination.totalPages ||
                          (pageNum >= page - 2 && pageNum <= page + 2)
                        ) {
                          return (
                            <button
                              key={pageNum}
                              onClick={() => handleFilterChange('page', pageNum)}
                              className={`btn btn-sm ${
                                isCurrentPage ? 'btn-primary' : 'btn-outline'
                              }`}
                            >
                              {pageNum}
                            </button>
                          )
                        } else if (
                          pageNum === page - 3 ||
                          pageNum === page + 3
                        ) {
                          return <span key={pageNum} className="px-2">...</span>
                        }
                        return null
                      })}
                      
                      <button
                        onClick={() => handleFilterChange('page', page + 1)}
                        disabled={!pagination.hasNext}
                        className="btn btn-outline btn-sm disabled:opacity-50"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Products

