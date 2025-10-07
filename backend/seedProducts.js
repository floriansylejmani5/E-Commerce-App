const mongoose = require('mongoose');
const Product = require('./models/Product');

// Sample products data
const sampleProducts = [
  // ELEKTRONIKA
  {
    name: "iPhone 15 Pro",
    description: "Latest iPhone with A17 Pro chip, titanium design, and advanced camera system",
    price: 999,
    category: "elektronika",
    image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500",
    stock: 50,
    rating: 4.8,
    numReviews: 1250
  },
  {
    name: "Samsung Galaxy S24 Ultra",
    description: "Premium Android smartphone with S Pen and 200MP camera",
    price: 1199,
    category: "elektronika",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
    stock: 30,
    rating: 4.7,
    numReviews: 890
  },
  {
    name: "MacBook Pro M3",
    description: "Powerful laptop with M3 chip, perfect for professionals",
    price: 1999,
    category: "elektronika",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500",
    stock: 25,
    rating: 4.9,
    numReviews: 450
  },
  {
    name: "Sony WH-1000XM5",
    description: "Industry-leading noise canceling wireless headphones",
    price: 399,
    category: "elektronika",
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=500",
    stock: 100,
    rating: 4.6,
    numReviews: 2100
  },
  {
    name: "iPad Air",
    description: "Thin, light, and powerful tablet with M2 chip",
    price: 599,
    category: "elektronika",
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500",
    stock: 75,
    rating: 4.7,
    numReviews: 680
  },

  // CLOTHING
  {
    name: "Nike Air Max 270",
    description: "Comfortable running shoes with Max Air cushioning",
    price: 150,
    category: "clothing",
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500",
    stock: 200,
    rating: 4.5,
    numReviews: 3200
  },
  {
    name: "Levi's 501 Jeans",
    description: "Classic straight-fit jeans in authentic denim",
    price: 89,
    category: "clothing",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500",
    stock: 150,
    rating: 4.4,
    numReviews: 1800
  },
  {
    name: "Adidas Originals T-Shirt",
    description: "Classic cotton t-shirt with three stripes design",
    price: 25,
    category: "clothing",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
    stock: 300,
    rating: 4.3,
    numReviews: 950
  },
  {
    name: "North Face Jacket",
    description: "Waterproof winter jacket with down insulation",
    price: 199,
    category: "clothing",
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500",
    stock: 80,
    rating: 4.6,
    numReviews: 420
  },
  {
    name: "Zara Blazer",
    description: "Elegant blazer perfect for business or casual wear",
    price: 79,
    category: "clothing",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=500",
    stock: 120,
    rating: 4.2,
    numReviews: 180
  },

  // SPORTS
  {
    name: "Wilson Pro Staff Tennis Racket",
    description: "Professional tennis racket used by champions",
    price: 249,
    category: "sports",
    image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=500",
    stock: 60,
    rating: 4.8,
    numReviews: 320
  },
  {
    name: "Nike Basketball",
    description: "Official size and weight basketball for indoor/outdoor play",
    price: 35,
    category: "sports",
    image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=500",
    stock: 150,
    rating: 4.5,
    numReviews: 890
  },
  {
    name: "Yoga Mat Premium",
    description: "Non-slip yoga mat with carrying strap",
    price: 45,
    category: "sports",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500",
    stock: 200,
    rating: 4.4,
    numReviews: 1200
  },
  {
    name: "Dumbbell Set 20kg",
    description: "Adjustable dumbbell set for home workouts",
    price: 129,
    category: "sports",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500",
    stock: 90,
    rating: 4.6,
    numReviews: 450
  },
  {
    name: "Running Watch Garmin",
    description: "GPS running watch with heart rate monitor",
    price: 299,
    category: "sports",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    stock: 70,
    rating: 4.7,
    numReviews: 680
  },

  // BEAUTY
  {
    name: "MAC Lipstick Ruby Woo",
    description: "Classic red matte lipstick, long-lasting formula",
    price: 19,
    category: "beauty",
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500",
    stock: 250,
    rating: 4.5,
    numReviews: 2100
  },
  {
    name: "L'Oreal Revitalift Serum",
    description: "Anti-aging serum with hyaluronic acid",
    price: 29,
    category: "beauty",
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500",
    stock: 180,
    rating: 4.3,
    numReviews: 950
  },
  {
    name: "NARS Foundation",
    description: "Full coverage foundation with natural finish",
    price: 45,
    category: "beauty",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=500",
    stock: 120,
    rating: 4.6,
    numReviews: 780
  },
  {
    name: "Urban Decay Eyeshadow Palette",
    description: "12-shade eyeshadow palette with matte and shimmer",
    price: 55,
    category: "beauty",
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500",
    stock: 100,
    rating: 4.4,
    numReviews: 420
  },
  {
    name: "Clinique Moisturizer",
    description: "Dramatically different moisturizing lotion",
    price: 35,
    category: "beauty",
    image: "https://images.unsplash.com/photo-1570194065650-d99fb4bedf0a?w=500",
    stock: 160,
    rating: 4.2,
    numReviews: 650
  },

  // BOOKS
  {
    name: "The Great Gatsby",
    description: "Classic American novel by F. Scott Fitzgerald",
    price: 12,
    category: "books",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500",
    stock: 500,
    rating: 4.7,
    numReviews: 3200
  },
  {
    name: "JavaScript: The Good Parts",
    description: "Essential guide to JavaScript programming",
    price: 35,
    category: "books",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500",
    stock: 200,
    rating: 4.8,
    numReviews: 890
  },
  {
    name: "Atomic Habits",
    description: "An Easy & Proven Way to Build Good Habits & Break Bad Ones",
    price: 18,
    category: "books",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500",
    stock: 300,
    rating: 4.6,
    numReviews: 1500
  },
  {
    name: "Clean Code",
    description: "A Handbook of Agile Software Craftsmanship",
    price: 45,
    category: "books",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500",
    stock: 150,
    rating: 4.9,
    numReviews: 2100
  },
  {
    name: "The Psychology of Money",
    description: "Timeless lessons on wealth, greed, and happiness",
    price: 22,
    category: "books",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500",
    stock: 250,
    rating: 4.5,
    numReviews: 1200
  },

  // HOME
  {
    name: "IKEA Dining Table",
    description: "Modern wooden dining table for 6 people",
    price: 299,
    category: "home",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500",
    stock: 50,
    rating: 4.4,
    numReviews: 320
  },
  {
    name: "Memory Foam Mattress",
    description: "Queen size memory foam mattress for better sleep",
    price: 599,
    category: "home",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500",
    stock: 30,
    rating: 4.6,
    numReviews: 450
  },
  {
    name: "Kitchen Knife Set",
    description: "Professional 8-piece stainless steel knife set",
    price: 89,
    category: "home",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500",
    stock: 100,
    rating: 4.5,
    numReviews: 680
  },
  {
    name: "Smart Home Speaker",
    description: "Voice-controlled smart speaker with Alexa",
    price: 99,
    category: "home",
    image: "https://images.unsplash.com/photo-1543512214-318c7553f226?w=500",
    stock: 150,
    rating: 4.3,
    numReviews: 890
  },
  {
    name: "Decorative Plant Pot",
    description: "Ceramic plant pot with drainage hole",
    price: 25,
    category: "home",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500",
    stock: 200,
    rating: 4.2,
    numReviews: 180
  }
];

// Connect to MongoDB and seed products
async function seedProducts() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing products
    await Product.deleteMany({});
    console.log('Cleared existing products');

    // Insert sample products
    const products = await Product.insertMany(sampleProducts);
    console.log(`Successfully seeded ${products.length} products`);

    // Show products by category
    const categories = ['elektronika', 'clothing', 'sports', 'beauty', 'books', 'home'];
    for (const category of categories) {
      const count = await Product.countDocuments({ category });
      console.log(`${category}: ${count} products`);
    }

    process.exit(0);
  } catch (error) {
    console.error('Error seeding products:', error);
    process.exit(1);
  }
}

// Run the seed function
seedProducts();
