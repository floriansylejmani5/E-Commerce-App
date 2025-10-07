import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { Star, ShoppingCart, Heart, Eye } from 'lucide-react'
import toast from 'react-hot-toast'

const Home = () => {
  const { addToCart } = useCart()

  const handleAddToCart = (product) => {
    addToCart(product)
    toast.success(`${product.name} added to cart!`)
  }

  // Static data for categories and products
  const categories = [
    { name: 'Electronics', icon: '📱', count: 5, category: 'elektronika' },
    { name: 'Clothing', icon: '👕', count: 5, category: 'clothing' },
    { name: 'Books', icon: '📚', count: 5, category: 'books' },
    { name: 'Home', icon: '🏠', count: 5, category: 'home' },
    { name: 'Sports', icon: '⚽', count: 5, category: 'sports' },
    { name: 'Beauty', icon: '💄', count: 5, category: 'beauty' }
  ]

  // Static products for each category
  const productsByCategory = {
    elektronika: [
      {
        _id: 'elec1',
        name: 'iPhone 15 Pro',
        price: 999,
        category: 'elektronika',
        images: [{ url: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500' }],
        stock: 10,
        rating: { average: 4.8, count: 120 },
        description: 'Latest iPhone with A17 Pro chip and titanium design'
      },
      {
        _id: 'elec2',
        name: 'MacBook Pro M3',
        price: 1999,
        category: 'elektronika',
        images: [{ url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500' }],
        stock: 8,
        rating: { average: 4.9, count: 85 },
        description: 'Powerful laptop with M3 chip for professionals'
      },
      {
        _id: 'elec3',
        name: 'Sony WH-1000XM5',
        price: 399,
        category: 'elektronika',
        images: [{ url: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500' }],
        stock: 15,
        rating: { average: 4.7, count: 200 },
        description: 'Premium noise-canceling headphones'
      },
      {
        _id: 'elec4',
        name: 'Samsung Galaxy S24',
        price: 899,
        category: 'elektronika',
        images: [{ url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500' }],
        stock: 12,
        rating: { average: 4.6, count: 150 },
        description: 'Advanced Android smartphone with AI features'
      },
      {
        _id: 'elec5',
        name: 'iPad Air M2',
        price: 599,
        category: 'elektronika',
        images: [{ url: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500' }],
        stock: 20,
        rating: { average: 4.8, count: 95 },
        description: 'Versatile tablet for work and creativity'
      }
    ],
    clothing: [
      {
        _id: 'cloth1',
        name: 'Classic Denim Jacket',
        price: 89,
        category: 'clothing',
        images: [{ url: 'https://images.unsplash.com/photo-1551028719-001c67a0d6e7?w=500' }],
        stock: 25,
        rating: { average: 4.5, count: 80 },
        description: 'Timeless denim jacket for any occasion'
      },
      {
        _id: 'cloth2',
        name: 'Cotton T-Shirt',
        price: 29,
        category: 'clothing',
        images: [{ url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500' }],
        stock: 50,
        rating: { average: 4.3, count: 120 },
        description: 'Comfortable cotton t-shirt in various colors'
      },
      {
        _id: 'cloth3',
        name: 'Wool Sweater',
        price: 79,
        category: 'clothing',
        images: [{ url: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500' }],
        stock: 30,
        rating: { average: 4.6, count: 65 },
        description: 'Warm and cozy wool sweater for winter'
      },
      {
        _id: 'cloth4',
        name: 'Leather Boots',
        price: 149,
        category: 'clothing',
        images: [{ url: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500' }],
        stock: 18,
        rating: { average: 4.7, count: 45 },
        description: 'Durable leather boots for all seasons'
      },
      {
        _id: 'cloth5',
        name: 'Summer Dress',
        price: 59,
        category: 'clothing',
        images: [{ url: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500' }],
        stock: 35,
        rating: { average: 4.4, count: 90 },
        description: 'Elegant summer dress for special occasions'
      }
    ],
    books: [
      {
        _id: 'book1',
        name: 'The Great Gatsby',
        price: 12,
        category: 'books',
        images: [{ url: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500' }],
        stock: 100,
        rating: { average: 4.8, count: 500 },
        description: 'Classic American novel by F. Scott Fitzgerald'
      },
      {
        _id: 'book2',
        name: 'To Kill a Mockingbird',
        price: 14,
        category: 'books',
        images: [{ url: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500' }],
        stock: 80,
        rating: { average: 4.9, count: 400 },
        description: 'Harper Lee\'s masterpiece about justice and morality'
      },
      {
        _id: 'book3',
        name: '1984',
        price: 13,
        category: 'books',
        images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
        stock: 90,
        rating: { average: 4.7, count: 350 },
        description: 'George Orwell\'s dystopian masterpiece'
      },
      {
        _id: 'book4',
        name: 'Pride and Prejudice',
        price: 11,
        category: 'books',
        images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
        stock: 70,
        rating: { average: 4.6, count: 280 },
        description: 'Jane Austen\'s romantic classic'
      },
      {
        _id: 'book5',
        name: 'The Catcher in the Rye',
        price: 15,
        category: 'books',
        images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
        stock: 60,
        rating: { average: 4.5, count: 200 },
        description: 'J.D. Salinger\'s coming-of-age novel'
      }
    ],
    home: [
      {
        _id: 'home1',
        name: 'Modern Coffee Table',
        price: 299,
        category: 'home',
        images: [{ url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500' }],
        stock: 15,
        rating: { average: 4.6, count: 45 },
        description: 'Sleek modern coffee table for your living room'
      },
      {
        _id: 'home2',
        name: 'LED Floor Lamp',
        price: 89,
        category: 'home',
        images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
        stock: 25,
        rating: { average: 4.4, count: 60 },
        description: 'Energy-efficient LED floor lamp with dimmer'
      },
      {
        _id: 'home3',
        name: 'Throw Pillow Set',
        price: 39,
        category: 'home',
        images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
        stock: 40,
        rating: { average: 4.3, count: 85 },
        description: 'Decorative throw pillows for your sofa'
      },
      {
        _id: 'home4',
        name: 'Wall Art Canvas',
        price: 79,
        category: 'home',
        images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
        stock: 20,
        rating: { average: 4.5, count: 30 },
        description: 'Beautiful canvas wall art for home decoration'
      },
      {
        _id: 'home5',
        name: 'Kitchen Knife Set',
        price: 129,
        category: 'home',
        images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
        stock: 18,
        rating: { average: 4.7, count: 55 },
        description: 'Professional kitchen knife set with block'
      }
    ],
    sports: [
      {
        _id: 'sport1',
        name: 'Yoga Mat',
        price: 49,
        category: 'sports',
        images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
        stock: 30,
        rating: { average: 4.5, count: 75 },
        description: 'Non-slip yoga mat for all fitness levels'
      },
      {
        _id: 'sport2',
        name: 'Running Shoes',
        price: 129,
        category: 'sports',
        images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
        stock: 25,
        rating: { average: 4.6, count: 90 },
        description: 'Comfortable running shoes for daily workouts'
      },
      {
        _id: 'sport3',
        name: 'Dumbbell Set',
        price: 89,
        category: 'sports',
        images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
        stock: 20,
        rating: { average: 4.4, count: 40 },
        description: 'Adjustable dumbbell set for home gym'
      },
      {
        _id: 'sport4',
        name: 'Basketball',
        price: 29,
        category: 'sports',
        images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
        stock: 35,
        rating: { average: 4.3, count: 65 },
        description: 'Official size basketball for outdoor play'
      },
      {
        _id: 'sport5',
        name: 'Fitness Tracker',
        price: 199,
        category: 'sports',
        images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
        stock: 15,
        rating: { average: 4.7, count: 120 },
        description: 'Smart fitness tracker with heart rate monitor'
      }
    ],
    beauty: [
      {
        _id: 'beauty1',
        name: 'Anti-Aging Serum',
        price: 79,
        category: 'beauty',
        images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
        stock: 40,
        rating: { average: 4.6, count: 150 },
        description: 'Premium anti-aging serum with vitamin C'
      },
      {
        _id: 'beauty2',
        name: 'Moisturizing Cream',
        price: 39,
        category: 'beauty',
        images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
        stock: 60,
        rating: { average: 4.4, count: 200 },
        description: 'Hydrating moisturizing cream for all skin types'
      },
      {
        _id: 'beauty3',
        name: 'Lipstick Set',
        price: 49,
        category: 'beauty',
        images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
        stock: 35,
        rating: { average: 4.5, count: 85 },
        description: 'Long-lasting lipstick set in 6 shades'
      },
      {
        _id: 'beauty4',
        name: 'Face Mask Pack',
        price: 29,
        category: 'beauty',
        images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
        stock: 50,
        rating: { average: 4.3, count: 95 },
        description: 'Hydrating face mask pack for weekly treatment'
      },
      {
        _id: 'beauty5',
        name: 'Perfume Collection',
        price: 89,
        category: 'beauty',
        images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
        stock: 25,
        rating: { average: 4.7, count: 110 },
        description: 'Luxury perfume collection with 3 fragrances'
      }
    ]
  }

  // Get featured products (mix from all categories)
  const featuredProducts = [
    ...productsByCategory.elektronika.slice(0, 2),
    ...productsByCategory.clothing.slice(0, 2),
    ...productsByCategory.books.slice(0, 2),
    ...productsByCategory.home.slice(0, 2)
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Welcome to Florian's Store
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Discover amazing products at unbeatable prices
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/products"
                className="btn btn-lg bg-white text-primary-600 hover:bg-gray-100"
              >
                Shop Now
              </Link>
              <Link
                to="/about"
                className="btn btn-lg btn-outline border-white text-white hover:bg-white hover:text-primary-600"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Shop by Category
            </h2>
            <p className="text-lg text-gray-600">
              Find exactly what you're looking for
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category, index) => (
              <Link
                key={index}
                to={`/products?category=${category.category}`}
                className="group bg-white rounded-lg p-6 text-center hover:shadow-lg transition-shadow duration-300"
              >
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  {category.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  {category.name}
                </h3>
                <p className="text-sm text-gray-500">
                  {category.count} items
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Products by Category Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Products by Category
            </h2>
            <p className="text-lg text-gray-600">
              Explore our curated selection from each category
            </p>
          </div>

          {categories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="mb-16">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center space-x-3">
                  <span className="text-3xl">{category.icon}</span>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {category.name}
                  </h3>
                </div>
                <Link
                  to={`/products?category=${category.category}`}
                  className="text-primary-600 hover:text-primary-700 font-medium"
                >
                  View All →
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                {productsByCategory[category.category]?.slice(0, 5).map((product) => (
                  <div key={product._id} className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                    <div className="relative">
                      <img
                        src={product.images[0]?.url || '/placeholder-product.jpg'}
                        alt={product.name}
                        className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100">
                          <Heart className="h-4 w-4 text-gray-600" />
                        </button>
                      </div>
                    </div>
                    <div className="p-4">
                      <h4 className="font-semibold text-gray-900 mb-2 line-clamp-2 text-sm">
                        {product.name}
                      </h4>
                      <div className="flex items-center mb-2">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`h-3 w-3 ${
                                i < Math.floor(product.rating?.average || 0)
                                  ? 'text-yellow-400 fill-current'
                                  : 'text-gray-300'
                              }`}
                            />
                          ))}
                        </div>
                        <span className="ml-1 text-xs text-gray-500">
                          ({product.rating?.count || 0})
                        </span>
                      </div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-lg font-bold text-primary-600">
                          ${product.price}
                        </span>
                      </div>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => handleAddToCart(product)}
                          className="flex-1 btn btn-primary btn-sm flex items-center justify-center text-xs"
                        >
                          <ShoppingCart className="h-3 w-3 mr-1" />
                          Add
                        </button>
                        <Link
                          to={`/products/${product._id}`}
                          className="btn btn-outline btn-sm flex items-center justify-center"
                        >
                          <Eye className="h-3 w-3" />
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Featured Products
            </h2>
            <p className="text-lg text-gray-600">
              Handpicked items just for you
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <div key={product._id} className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
                <div className="relative">
                  <img
                    src={product.images[0]?.url || '/placeholder-product.jpg'}
                    alt={product.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="p-2 bg-white rounded-full shadow-md hover:bg-gray-100">
                      <Heart className="h-4 w-4 text-gray-600" />
                    </button>
                  </div>
                </div>
                <div className="p-4">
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
                    </div>
                  </div>
                  <div className="flex space-x-2">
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

          <div className="text-center mt-12">
            <Link
              to="/products"
              className="btn btn-primary btn-lg"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🚚</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Free Shipping
              </h3>
              <p className="text-gray-600">
                Free shipping on orders over $50
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">↩️</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Easy Returns
              </h3>
              <p className="text-gray-600">
                30-day return policy
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔒</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Secure Payment
              </h3>
              <p className="text-gray-600">
                Safe and secure checkout
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home

