import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { 
  Star, 
  ShoppingCart, 
  Heart, 
  ArrowLeft, 
  Minus, 
  Plus, 
  Check, 
  Share2, 
  ZoomIn, 
  Truck, 
  Shield, 
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Package,
  Award,
  Clock,
  X
} from 'lucide-react'
import toast from 'react-hot-toast'

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { addToCart } = useCart()
  const { isAuthenticated } = useAuth()
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [review, setReview] = useState({ rating: 5, comment: '' })
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [showImageModal, setShowImageModal] = useState(false)
  const [activeTab, setActiveTab] = useState('description')

  // Static products data (same as in Products.jsx)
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

  // Find product by ID
  const product = allProducts.find(p => p._id === id)

  const handleAddToCart = () => {
    if (product) {
      addToCart({ ...product, quantity })
      toast.success(`${product.name} added to cart!`)
    }
  }

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change
    if (newQuantity >= 1 && newQuantity <= (product?.stock || 0)) {
      setQuantity(newQuantity)
    }
  }

  const handleReviewSubmit = async (e) => {
    e.preventDefault()
    if (!isAuthenticated) {
      toast.error('Please login to submit a review')
      return
    }
    // TODO: Implement review submission
    toast.success('Review submitted successfully!')
    setReview({ rating: 5, comment: '' })
  }

  const handleWishlistToggle = () => {
    setIsWishlisted(!isWishlisted)
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist')
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: product.description,
          url: window.location.href,
        })
      } catch (err) {
        console.log('Error sharing:', err)
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href)
      toast.success('Link copied to clipboard!')
    }
  }

  const nextImage = () => {
    if (product.images.length > 1) {
      setSelectedImage((prev) => (prev + 1) % product.images.length)
    }
  }

  const prevImage = () => {
    if (product.images.length > 1) {
      setSelectedImage((prev) => (prev - 1 + product.images.length) % product.images.length)
    }
  }

  // Generate additional images for demo (since our JSON only has one image per product)
  const generateAdditionalImages = (product) => {
    if (!product.images || product.images.length === 0) return []
    
    const baseImage = product.images[0]
    const additionalImages = []
    
    // Generate 3-4 additional images with different angles/sizes
    for (let i = 1; i <= 4; i++) {
      additionalImages.push({
        url: baseImage.url,
        alt: `${product.name} - View ${i + 1}`
      })
    }
    
    return [baseImage, ...additionalImages]
  }

  const allImages = product ? generateAdditionalImages(product) : []

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Product not found</h2>
          <button
            onClick={() => navigate('/products')}
            className="btn btn-primary"
          >
            Back to Products
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-500 mb-8">
          <button
            onClick={() => navigate('/products')}
            className="hover:text-primary-600 flex items-center"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Products
          </button>
          <span>/</span>
          <span className="text-gray-900">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Product Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative aspect-square bg-white rounded-lg overflow-hidden group">
              <img
                src={allImages[selectedImage]?.url || '/placeholder-product.jpg'}
                alt={product.name}
                className="w-full h-full object-cover cursor-pointer"
                onClick={() => setShowImageModal(true)}
              />
              
              {/* Image Navigation Arrows */}
              {allImages.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
              
              {/* Zoom Button */}
              <button
                onClick={() => setShowImageModal(true)}
                className="absolute top-2 right-2 bg-black bg-opacity-50 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <ZoomIn className="h-5 w-5" />
              </button>
              
              {/* Image Counter */}
              {allImages.length > 1 && (
                <div className="absolute bottom-2 right-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-sm">
                  {selectedImage + 1} / {allImages.length}
                </div>
              )}
            </div>

            {/* Thumbnail Images */}
            {allImages.length > 1 && (
              <div className="grid grid-cols-5 gap-2">
                {allImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`aspect-square bg-white rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === index 
                        ? 'border-primary-600 ring-2 ring-primary-200' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <img
                      src={image.url}
                      alt={image.alt || `${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-start justify-between mb-2">
                <h1 className="text-3xl font-bold text-gray-900">
                  {product.name}
                </h1>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleShare}
                    className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                    title="Share product"
                  >
                    <Share2 className="h-5 w-5" />
                  </button>
                  <button
                    onClick={handleWishlistToggle}
                    className={`p-2 transition-colors ${
                      isWishlisted 
                        ? 'text-red-500 hover:text-red-600' 
                        : 'text-gray-400 hover:text-red-500'
                    }`}
                    title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                  >
                    <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </div>
              
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < Math.floor(product.rating?.average || 0)
                          ? 'text-yellow-400 fill-current'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-500">
                  ({product.rating?.count || 0} reviews)
                </span>
                <span className="text-sm text-gray-500">
                  • {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
                </span>
                {product.discountPercentage > 0 && (
                  <span className="bg-red-100 text-red-800 text-sm font-medium px-2 py-1 rounded">
                    -{product.discountPercentage}% OFF
                  </span>
                )}
              </div>
            </div>

            {/* Price */}
            <div className="flex items-center space-x-4">
              <span className="text-3xl font-bold text-primary-600">
                ${product.price}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-xl text-gray-500 line-through">
                  ${product.originalPrice}
                </span>
              )}
            </div>

            {/* Key Features */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Key Features</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Truck className="h-5 w-5 text-green-600" />
                  <span className="text-sm text-gray-600">Free Shipping</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Shield className="h-5 w-5 text-blue-600" />
                  <span className="text-sm text-gray-600">2 Year Warranty</span>
                </div>
                <div className="flex items-center space-x-2">
                  <RotateCcw className="h-5 w-5 text-purple-600" />
                  <span className="text-sm text-gray-600">30 Day Returns</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Award className="h-5 w-5 text-yellow-600" />
                  <span className="text-sm text-gray-600">Premium Quality</span>
                </div>
              </div>
            </div>

            {/* Tabs for Description and Specifications */}
            <div>
              <div className="border-b border-gray-200">
                <nav className="-mb-px flex space-x-8">
                  {[
                    { id: 'description', label: 'Description' },
                    { id: 'specifications', label: 'Specifications' },
                    { id: 'shipping', label: 'Shipping & Returns' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`py-2 px-1 border-b-2 font-medium text-sm ${
                        activeTab === tab.id
                          ? 'border-primary-500 text-primary-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="mt-4">
                {activeTab === 'description' && (
                  <div>
                    <p className="text-gray-600 leading-relaxed mb-4">
                      {product.description}
                    </p>
                    <div className="space-y-3">
                      <h4 className="font-semibold text-gray-900">What's Included:</h4>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li className="flex items-center">
                          <Check className="h-4 w-4 text-green-500 mr-2" />
                          {product.name}
                        </li>
                        <li className="flex items-center">
                          <Check className="h-4 w-4 text-green-500 mr-2" />
                          User Manual
                        </li>
                        <li className="flex items-center">
                          <Check className="h-4 w-4 text-green-500 mr-2" />
                          Warranty Card
                        </li>
                        <li className="flex items-center">
                          <Check className="h-4 w-4 text-green-500 mr-2" />
                          Original Packaging
                        </li>
                      </ul>
                    </div>
                  </div>
                )}

                {activeTab === 'specifications' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">General</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Brand:</span>
                            <span className="text-gray-900">Florian's Store</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Category:</span>
                            <span className="text-gray-900 capitalize">{product.category}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">SKU:</span>
                            <span className="text-gray-900">FS-{product._id?.slice(-6) || '000000'}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Weight:</span>
                            <span className="text-gray-900">1.2 lbs</span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-2">Dimensions</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Length:</span>
                            <span className="text-gray-900">10.5 in</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Width:</span>
                            <span className="text-gray-900">7.8 in</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Height:</span>
                            <span className="text-gray-900">2.1 in</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600">Material:</span>
                            <span className="text-gray-900">Premium Materials</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'shipping' && (
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                        <Truck className="h-5 w-5 mr-2 text-blue-600" />
                        Shipping Information
                      </h4>
                      <div className="space-y-3 text-sm">
                        <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 text-green-600 mr-2" />
                            <span className="font-medium">Standard Shipping</span>
                          </div>
                          <span className="text-green-600 font-medium">FREE</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                          <div className="flex items-center">
                            <Package className="h-4 w-4 text-blue-600 mr-2" />
                            <span className="font-medium">Express Shipping</span>
                          </div>
                          <span className="text-blue-600 font-medium">$9.99</span>
                        </div>
                        <p className="text-gray-600">
                          Orders typically ship within 1-2 business days. 
                          Delivery time varies by location (3-7 business days).
                        </p>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                        <RotateCcw className="h-5 w-5 mr-2 text-purple-600" />
                        Returns & Exchanges
                      </h4>
                      <div className="space-y-2 text-sm text-gray-600">
                        <p>• 30-day return policy for unused items</p>
                        <p>• Free return shipping on all orders</p>
                        <p>• Items must be in original condition with tags</p>
                        <p>• Refunds processed within 5-7 business days</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Stock Status */}
            <div className="flex items-center space-x-2">
              {product.stock > 0 ? (
                <>
                  <Check className="h-5 w-5 text-green-500" />
                  <span className="text-green-600 font-medium">
                    In Stock ({product.stock} available)
                  </span>
                </>
              ) : (
                <>
                  <span className="h-5 w-5 bg-red-500 rounded-full"></span>
                  <span className="text-red-600 font-medium">Out of Stock</span>
                </>
              )}
            </div>

            {/* Quantity and Add to Cart */}
            {product.stock > 0 && (
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <span className="text-sm font-medium text-gray-900">Quantity:</span>
                  <div className="flex items-center border border-gray-300 rounded-md">
                    <button
                      onClick={() => handleQuantityChange(-1)}
                      disabled={quantity <= 1}
                      className="p-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="px-4 py-2 border-x border-gray-300 min-w-[60px] text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() => handleQuantityChange(1)}
                      disabled={quantity >= product.stock}
                      className="p-2 hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="flex space-x-4">
                  <button
                    onClick={handleAddToCart}
                    className="flex-1 btn btn-primary btn-lg flex items-center justify-center"
                  >
                    <ShoppingCart className="h-5 w-5 mr-2" />
                    Add to Cart
                  </button>
                  <button className="btn btn-outline btn-lg">
                    <Heart className="h-5 w-5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Review Form */}
            <div className="lg:col-span-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Write a Review</h3>
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Rating
                  </label>
                  <div className="flex space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setReview({ ...review, rating: i + 1 })}
                        className={`h-8 w-8 ${
                          i < review.rating
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      >
                        <Star className="h-full w-full" />
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Comment
                  </label>
                  <textarea
                    value={review.comment}
                    onChange={(e) => setReview({ ...review, comment: e.target.value })}
                    rows={4}
                    className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
                    placeholder="Share your thoughts about this product..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full btn btn-primary"
                  disabled={!isAuthenticated}
                >
                  {isAuthenticated ? 'Submit Review' : 'Login to Review'}
                </button>
              </form>
            </div>

            {/* Reviews List */}
            <div className="lg:col-span-2">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Customer Reviews ({product.reviews?.length || 0})
              </h3>
              <div className="space-y-4">
                {product.reviews?.length > 0 ? (
                  product.reviews.map((review, index) => (
                    <div key={index} className="bg-white p-4 rounded-lg shadow-sm">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                            <span className="text-sm font-medium text-primary-600">
                              {review.user?.name?.charAt(0) || 'U'}
                            </span>
                          </div>
                          <span className="font-medium text-gray-900">
                            {review.user?.name || 'Anonymous'}
                          </span>
                        </div>
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-4 w-4 ${
                                i < review.rating
                                  ? 'text-yellow-400 fill-current'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      {review.comment && (
                        <p className="text-gray-600 text-sm">{review.comment}</p>
                      )}
                      <p className="text-xs text-gray-500 mt-2">
                        {new Date(review.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-center py-8">
                    No reviews yet. Be the first to review this product!
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {showImageModal && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
          <div className="relative max-w-4xl max-h-full">
            <button
              onClick={() => setShowImageModal(false)}
              className="absolute top-4 right-4 text-white hover:text-gray-300 z-10"
            >
              <X className="h-8 w-8" />
            </button>
            
            <div className="relative">
              <img
                src={allImages[selectedImage]?.url || '/placeholder-product.jpg'}
                alt={product.name}
                className="max-w-full max-h-[80vh] object-contain rounded-lg"
              />
              
              {allImages.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75"
                  >
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75"
                  >
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}
            </div>
            
            <div className="text-center mt-4">
              <p className="text-white text-sm">
                {selectedImage + 1} of {allImages.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ProductDetail
