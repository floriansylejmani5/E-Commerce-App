const express = require('express');
const cors = require('cors');

const app = express();

// CORS
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));

// Body parsing middleware
app.use(express.json());

// Test route
app.get('/api/test', (req, res) => {
  res.json({ message: 'Backend is working!', timestamp: new Date().toISOString() });
});

// Products route
app.get('/api/products', (req, res) => {
  const products = [
    {
      _id: 'test1',
      name: 'Test Product 1',
      price: 99.99,
      category: 'test',
      images: [{ url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500' }],
      stock: 10,
      rating: { average: 4.5, count: 100 },
      description: 'This is a test product'
    },
    {
      _id: 'test2',
      name: 'Test Product 2',
      price: 149.99,
      category: 'test',
      images: [{ url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500' }],
      stock: 5,
      rating: { average: 4.8, count: 50 },
      description: 'This is another test product'
    }
  ];

  res.json({
    products,
    pagination: {
      currentPage: 1,
      totalPages: 1,
      totalProducts: 2,
      hasNext: false,
      hasPrev: false
    }
  });
});

const PORT = 5002;

app.listen(PORT, () => {
  console.log(`Test server running on port ${PORT}`);
  console.log(`Test endpoint: http://localhost:${PORT}/api/test`);
  console.log(`Products endpoint: http://localhost:${PORT}/api/products`);
});
