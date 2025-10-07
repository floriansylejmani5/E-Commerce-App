const axios = require('axios');

async function testFrontendAPI() {
  try {
    console.log('🧪 Testing Frontend API Connection...\n');

    // Test if frontend can reach backend
    console.log('1️⃣ Testing API connection from frontend perspective');
    const response = await axios.get('http://localhost:5000/api/products', {
      headers: {
        'Origin': 'http://localhost:3000',
        'Content-Type': 'application/json'
      }
    });

    console.log(`✅ API Response Status: ${response.status}`);
    console.log(`📊 Products Count: ${response.data.products.length}`);
    console.log(`📄 Total Products: ${response.data.pagination.totalProducts}`);
    
    // Show first few products
    console.log('\n📋 First 3 Products:');
    response.data.products.slice(0, 3).forEach((product, index) => {
      console.log(`   ${index + 1}. ${product.name} - $${product.price}`);
      console.log(`      Category: ${product.category}`);
      console.log(`      Images: ${product.images.length} image(s)`);
      console.log(`      Rating: ${product.rating.average} (${product.rating.count} reviews)`);
      console.log('');
    });

    // Test categories endpoint
    console.log('2️⃣ Testing categories endpoint');
    const categoriesResponse = await axios.get('http://localhost:5000/api/products/categories', {
      headers: {
        'Origin': 'http://localhost:3000',
        'Content-Type': 'application/json'
      }
    });
    
    console.log(`✅ Categories: ${categoriesResponse.data.categories.join(', ')}`);

    console.log('\n🎉 Frontend should be able to connect to backend successfully!');
    console.log('💡 If you still see "0 products found", try refreshing the browser page.');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    if (error.response) {
      console.error('Response status:', error.response.status);
      console.error('Response data:', error.response.data);
    }
  }
}

testFrontendAPI();
