const axios = require('axios');

const API_BASE = 'http://localhost:5000/api';

async function testProducts() {
  try {
    console.log('🧪 Testing Products API...\n');

    // Test 1: Get all products
    console.log('1️⃣ Testing GET /api/products');
    const allProducts = await axios.get(`${API_BASE}/products`);
    console.log(`✅ Found ${allProducts.data.products.length} products`);
    console.log(`📊 Total products: ${allProducts.data.pagination.totalProducts}`);
    console.log(`📄 Current page: ${allProducts.data.pagination.currentPage}`);
    console.log(`📄 Total pages: ${allProducts.data.pagination.totalPages}\n`);

    // Test 2: Get products by category
    console.log('2️⃣ Testing GET /api/products?category=elektronika');
    const elektronikaProducts = await axios.get(`${API_BASE}/products?category=elektronika`);
    console.log(`✅ Found ${elektronikaProducts.data.products.length} elektronika products\n`);

    // Test 3: Get categories
    console.log('3️⃣ Testing GET /api/products/categories');
    const categories = await axios.get(`${API_BASE}/products/categories`);
    console.log(`✅ Available categories: ${categories.data.categories.join(', ')}\n`);

    // Test 4: Search products
    console.log('4️⃣ Testing GET /api/products/search?q=iPhone');
    const searchResults = await axios.get(`${API_BASE}/products/search?q=iPhone`);
    console.log(`✅ Found ${searchResults.data.products.length} products matching "iPhone"\n`);

    // Test 5: Get featured products
    console.log('5️⃣ Testing GET /api/products/featured');
    const featuredProducts = await axios.get(`${API_BASE}/products/featured`);
    console.log(`✅ Found ${featuredProducts.data.products.length} featured products\n`);

    // Test 6: Get single product (if any exist)
    if (allProducts.data.products.length > 0) {
      const firstProduct = allProducts.data.products[0];
      console.log(`6️⃣ Testing GET /api/products/${firstProduct._id || firstProduct.id}`);
      try {
        const singleProduct = await axios.get(`${API_BASE}/products/${firstProduct._id || firstProduct.id}`);
        console.log(`✅ Found product: ${singleProduct.data.product.name}`);
        console.log(`💰 Price: $${singleProduct.data.product.price}`);
        console.log(`🏷️ Category: ${singleProduct.data.product.category}\n`);
      } catch (error) {
        console.log(`❌ Error getting single product: ${error.message}\n`);
      }
    }

    // Show sample products by category
    console.log('📋 Sample Products by Category:');
    console.log('================================');
    
    const categoriesList = ['elektronika', 'clothing', 'sports', 'beauty', 'books', 'home'];
    
    for (const category of categoriesList) {
      try {
        const categoryProducts = await axios.get(`${API_BASE}/products?category=${category}&limit=3`);
        console.log(`\n🏷️ ${category.toUpperCase()}:`);
        categoryProducts.data.products.forEach((product, index) => {
          console.log(`   ${index + 1}. ${product.name} - $${product.price}`);
        });
      } catch (error) {
        console.log(`\n🏷️ ${category.toUpperCase()}: Error loading products`);
      }
    }

    console.log('\n🎉 All tests completed successfully!');
    console.log('🚀 Your e-commerce API is working with sample products!');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    if (error.response) {
      console.error('Response data:', error.response.data);
    }
  }
}

// Run the test
testProducts();
