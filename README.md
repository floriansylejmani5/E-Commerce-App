Florian’s E-Commerce Store

A complete full-stack e-commerce web application built with React, Node.js, Express.js, and MongoDB.
This project demonstrates advanced full-stack development skills and modern web architecture.

🚀 Features
Frontend (React + Vite)

Modern UI/UX with Tailwind CSS

Fully Responsive across all devices

State Management using React Context

API Integration with React Query

Authentication & Authorization (JWT-based)

Shopping Cart with localStorage persistence

Product Search and Filtering

Image Upload via Cloudinary

Stripe Payment Integration

Backend (Node.js + Express)

RESTful API built with Express.js

MongoDB using Mongoose ODM

JWT Authentication & Role-based Authorization

Cloudinary Image Upload

Email Notifications with Nodemailer

Security Middleware and Rate Limiting

Validation with Express-Validator

Centralized Error Handling & Logging

Database (MongoDB)

User Management with role-based access

Product Catalog with categories and reviews

Order Management with status tracking

Cloud-based Image Storage using Cloudinary

🛠️ Tech Stack
Frontend

React 18

Vite

React Router DOM

React Query

React Hook Form

Tailwind CSS

Lucide React (Icons)

React Hot Toast

Backend

Node.js

Express.js

MongoDB

Mongoose

JWT

Bcrypt.js

Multer

Cloudinary

Stripe

Nodemailer

📁 Project Structure
ecommerce-app/
├── frontend/                 # React frontend
│   ├── src/
│   │   ├── components/       # Reusable components
│   │   ├── pages/            # Page components
│   │   ├── context/          # Context providers
│   │   ├── services/         # API handlers
│   │   ├── utils/            # Utility functions
│   │   └── assets/           # Static assets
│   ├── package.json
│   └── vite.config.js
├── backend/                  # Node.js backend
│   ├── models/               # MongoDB models
│   ├── routes/               # API routes
│   ├── middleware/           # Middleware functions
│   ├── utils/                # Helper functions
│   ├── server.js
│   └── package.json
└── README.md

🚀 Getting Started
1. Clone the Repository
git clone <repository-url>
cd ecommerce-app

2. Install Dependencies
# Install all dependencies
npm run install-all

# Or install separately
cd frontend && npm install
cd ../backend && npm install

3. Configure Environment Variables
Backend (.env)
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development

# Cloudinary
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Stripe
STRIPE_SECRET_KEY=sk_test_your-stripe-secret-key
STRIPE_WEBHOOK_SECRET=whsec_your-webhook-secret

# Email Notifications
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

FRONTEND_URL=http://localhost:3000

Frontend (.env)
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your-stripe-publishable-key

4. MongoDB Setup
# Start MongoDB locally
mongod

# Or use MongoDB Atlas
# You can also visualize your data using MongoDB Compass

5. Cloudinary Setup

Create an account on Cloudinary

Copy your API credentials

Add them to backend/.env

6. Stripe Setup

Create an account on Stripe

Copy your API keys

Add them to environment variables

7. Run the Application
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev

# Or combined start
npm run dev


Access:

Frontend: http://localhost:3000

Backend API: http://localhost:5000

Health Check: http://localhost:5000/api/health

📱 Core Features
For Users

✅ JWT-based Registration/Login

✅ Product browsing with filtering and search

✅ Persistent shopping cart

✅ Secure checkout and payments

✅ Order history and tracking

✅ Profile management

✅ Product reviews and ratings

✅ Wishlist

For Admin

✅ Admin dashboard with statistics

✅ CRUD operations for products

✅ Order management

✅ User management and role assignment

✅ Category and image management

✅ Analytics and reports

🔧 API Endpoints
Auth

POST /api/auth/register

POST /api/auth/login

GET /api/auth/profile

PUT /api/auth/profile

PUT /api/auth/password

Products

GET /api/products

GET /api/products/:id

POST /api/products

PUT /api/products/:id

DELETE /api/products/:id

GET /api/products/categories

GET /api/products/featured

Orders

POST /api/orders

GET /api/orders

GET /api/orders/:id

PUT /api/orders/:id/status

PUT /api/orders/:id/cancel

Users (Admin)

GET /api/users

GET /api/users/:id

PUT /api/users/:id

DELETE /api/users/:id

Uploads

POST /api/upload/image

POST /api/upload/images

POST /api/upload/avatar

DELETE /api/upload/image/:publicId

🔒 Security

JWT Authentication

Password hashing with bcrypt

Input validation

Rate limiting

CORS configuration

Helmet for secure headers

Environment variable protection

📊 Database Models
User
{
  name: String,
  email: String,
  password: String,
  role: String,
  avatar: String,
  address: Object,
  isEmailVerified: Boolean
}

Product
{
  name: String,
  description: String,
  price: Number,
  images: Array,
  category: String,
  brand: String,
  stock: Number,
  rating: Object,
  reviews: Array,
  isActive: Boolean,
  isFeatured: Boolean
}

Order
{
  orderNumber: String,
  user: ObjectId,
  items: Array,
  shippingAddress: Object,
  paymentMethod: Object,
  status: String,
  total: Number,
  createdAt: Date
}

🚀 Deployment
Frontend (Vercel / Netlify)
cd frontend
npm run build
vercel --prod

Backend (Railway / Render / Heroku)
railway login
railway up
# or
heroku create your-app-name
git push heroku main

Database (MongoDB Atlas)

Create a cluster

Configure network access

Copy the connection string

Add it to .env in production

🧪 Testing
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test

📈 Performance Optimization

Image optimization with Cloudinary

Lazy loading for images

Code splitting using React.lazy

Caching via React Query

Compression (gzip)

CDN for static assets

🤝 Contributing

Fork the repo

Create your feature branch (git checkout -b feature/AmazingFeature)

Commit changes (git commit -m 'Add some AmazingFeature')

Push the branch (git push origin feature/AmazingFeature)

Open a Pull Request

📝 License

This project is licensed under the MIT License — see the LICENSE
 file for details.

👨‍💻 Author

Florian Sylejmani

UBT Graduate — Computer Science and Engineering

Email: florian.sylejmani@email.com

GitHub: @florian-sylejmani

LinkedIn: Florian Sylejmani

🙏 Acknowledgments

React

Node.js

MongoDB

Tailwind CSS

Vite

Stripe

Cloudinary

Portfolio Project by Florian Sylejmani
UBT Graduate | Full-Stack Developer | Future Tech Leader
