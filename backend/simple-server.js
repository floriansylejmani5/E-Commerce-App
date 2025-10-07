const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();

// CORS
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));

// Body parsing middleware
app.use(express.json());

// Load products from JSON file
let products = [];
try {
  const productsData = fs.readFileSync(path.join(__dirname, 'data', 'products.json'), 'utf8');
  products = JSON.parse(productsData);
  console.log(`Loaded ${products.length} products from JSON file`);
} catch (error) {
  console.log('Could not load products from JSON file, using sample data');
  products = [
    {
      _id: 'sample1',
      name: 'Sample Product 1',
      price: 99.99,
      category: 'electronics',
      images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
      stock: 10,
      rating: { average: 4.5, count: 100 },
      description: 'This is a sample product for testing'
    }
  ];
}

// Transform products to match expected structure
const transformProducts = (products) => {
  return products.map((product, index) => ({
    _id: product._id || product.id || `product_${index}`,
    name: product.name,
    description: product.description,
    price: product.price,
    category: product.category,
    images: product.image ? [{ url: product.image }] : (product.images || []),
    stock: product.stock || 0,
    rating: {
      average: product.rating || 0,
      count: product.numReviews || 0
    },
    isActive: true,
    isFeatured: product.isFeatured !== false,
    createdAt: new Date(),
    updatedAt: new Date()
  }));
};

// Routes
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Simple E-commerce API is running',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/products', (req, res) => {
  const { page = 1, limit = 12, category, search } = req.query;
  
  let filteredProducts = [...products];
  
  // Filter by category
  if (category) {
    filteredProducts = filteredProducts.filter(p => p.category === category);
  }
  
  // Filter by search
  if (search) {
    const searchTerm = search.toLowerCase();
    filteredProducts = filteredProducts.filter(p => 
      p.name.toLowerCase().includes(searchTerm) || 
      p.description.toLowerCase().includes(searchTerm)
    );
  }
  
  // Transform products
  const transformedProducts = transformProducts(filteredProducts);
  
  // Pagination
  const startIndex = (parseInt(page) - 1) * parseInt(limit);
  const endIndex = startIndex + parseInt(limit);
  const paginatedProducts = transformedProducts.slice(startIndex, endIndex);
  
  res.json({
    products: paginatedProducts,
    pagination: {
      currentPage: parseInt(page),
      totalPages: Math.ceil(transformedProducts.length / parseInt(limit)),
      totalProducts: transformedProducts.length,
      hasNext: endIndex < transformedProducts.length,
      hasPrev: parseInt(page) > 1
    }
  });
});

app.get('/api/products/categories', (req, res) => {
  const categories = [...new Set(products.map(p => p.category))];
  res.json({ categories });
});

app.get('/api/products/featured', (req, res) => {
  const featuredProducts = products.slice(0, 8);
  res.json({ products: transformProducts(featuredProducts) });
});

app.get('/api/products/search', (req, res) => {
  const { q, limit = 10 } = req.query;
  
  if (!q) {
    return res.status(400).json({ message: 'Search query is required' });
  }
  
  const searchTerm = q.toLowerCase();
  const searchResults = products
    .filter(p => 
      p.name.toLowerCase().includes(searchTerm) || 
      p.description.toLowerCase().includes(searchTerm)
    )
    .slice(0, parseInt(limit));
  
  res.json({ products: transformProducts(searchResults) });
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p._id === req.params.id || p.id === req.params.id);
  
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  
  res.json({ product: transformProducts([product])[0] });
});

const PORT = 5002;

app.listen(PORT, () => {
  console.log(`Simple server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
  console.log(`Products: http://localhost:${PORT}/api/products`);
  console.log(`Categories: http://localhost:${PORT}/api/products/categories`);
});
