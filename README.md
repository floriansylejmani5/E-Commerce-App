# Florian's E-Commerce Store

Një e-commerce website i plotë i ndërtuar me React, Node.js, Express.js dhe MongoDB. Ky projekt demonstron aftësitë e avancuara të zhvillimit full-stack.

## 🚀 Karakteristikat

### Frontend (React + Vite)

- **Modern UI/UX** me Tailwind CSS
- **Responsive Design** për të gjitha pajisjet
- **State Management** me React Context
- **API Integration** me React Query
- **Authentication** dhe Authorization
- **Shopping Cart** me localStorage persistence
- **Product Search** dhe Filtering
- **Image Upload** me Cloudinary
- **Payment Integration** me Stripe

### Backend (Node.js + Express)

- **RESTful API** me Express.js
- **MongoDB** me Mongoose ODM
- **JWT Authentication** dhe Authorization
- **Image Upload** me Cloudinary
- **Email Notifications** me Nodemailer
- **Rate Limiting** dhe Security
- **Data Validation** me Express Validator
- **Error Handling** dhe Logging

### Database (MongoDB)

- **User Management** me role-based access
- **Product Catalog** me categories dhe reviews
- **Order Management** me status tracking
- **Image Storage** me Cloudinary integration

## 🛠️ Teknologjitë e Përdorura

### Frontend

- React 18
- Vite
- React Router DOM
- React Query
- React Hook Form
- Tailwind CSS
- Lucide React (Icons)
- React Hot Toast

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- Bcryptjs
- Multer
- Cloudinary
- Stripe
- Nodemailer

## 📁 Struktura e Projektit

```
ecommerce-app/
├── frontend/                 # React frontend
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── context/        # React Context providers
│   │   ├── services/       # API services
│   │   ├── utils/          # Utility functions
│   │   └── assets/         # Static assets
│   ├── package.json
│   └── vite.config.js
├── backend/                 # Node.js backend
│   ├── models/             # MongoDB models
│   ├── routes/             # API routes
│   ├── middleware/         # Custom middleware
│   ├── utils/              # Utility functions
│   ├── server.js
│   └── package.json
└── README.md
```

## 🚀 Si të Fillosh

### 1. Klonimi i Projektit

```bash
git clone <repository-url>
cd ecommerce-app
```

### 2. Instalimi i Dependencies

```bash
# Instalo të gjitha dependencies
npm run install-all

# Ose instalo veçmas
cd frontend && npm install
cd ../backend && npm install
```

### 3. Konfigurimi i Environment Variables

#### Backend (.env)

```env
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRE=7d
PORT=5000
NODE_ENV=development

# Cloudinary (për image upload)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Stripe (për payments)
STRIPE_SECRET_KEY=sk_test_your-stripe-secret-key
STRIPE_WEBHOOK_SECRET=whsec_your-webhook-secret

# Email (për notifications)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

FRONTEND_URL=http://localhost:3000
```

#### Frontend (.env)

```env
VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your-stripe-publishable-key
```

### 4. Konfigurimi i MongoDB

```bash
# Instalo MongoDB në sistemin tënd
# Ose përdor MongoDB Atlas për cloud database

# Për MongoDB lokal
mongod

# Ose përdor MongoDB Compass për GUI
```

### 5. Konfigurimi i Cloudinary

1. Krijo një account në [Cloudinary](https://cloudinary.com)
2. Merr API credentials nga dashboard
3. Shto credentials në backend/.env

### 6. Konfigurimi i Stripe

1. Krijo një account në [Stripe](https://stripe.com)
2. Merr API keys nga dashboard
3. Shto credentials në environment variables

### 7. Running the Application

```bash
# Në terminal të parë - Backend
cd backend
npm run dev

# Në terminal të dytë - Frontend
cd frontend
npm run dev

# Ose përdor script-in e kombinuar
npm run dev
```

### 8. Accessing the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Health Check**: http://localhost:5000/api/health

## 📱 Funksionalitetet

### Për Përdoruesit

- ✅ **Registration/Login** me JWT authentication
- ✅ **Product Browsing** me search dhe filtering
- ✅ **Shopping Cart** me add/remove/update items
- ✅ **Checkout Process** me address dhe payment
- ✅ **Order History** dhe tracking
- ✅ **User Profile** management
- ✅ **Product Reviews** dhe ratings
- ✅ **Wishlist** functionality

### Për Admin

- ✅ **Admin Dashboard** me statistics
- ✅ **Product Management** (CRUD operations)
- ✅ **Order Management** me status updates
- ✅ **User Management** dhe role assignment
- ✅ **Image Upload** për products
- ✅ **Category Management**
- ✅ **Analytics** dhe reports

## 🔧 API Endpoints

### Authentication

- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile
- `PUT /api/auth/password` - Change password

### Products

- `GET /api/products` - Get all products (with filtering)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)
- `GET /api/products/search` - Search products
- `GET /api/products/categories` - Get categories
- `GET /api/products/featured` - Get featured products

### Orders

- `POST /api/orders` - Create order
- `GET /api/orders` - Get user orders
- `GET /api/orders/:id` - Get single order
- `PUT /api/orders/:id/status` - Update order status (Admin)
- `PUT /api/orders/:id/cancel` - Cancel order

### Users (Admin)

- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get single user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Upload

- `POST /api/upload/image` - Upload single image
- `POST /api/upload/images` - Upload multiple images
- `POST /api/upload/avatar` - Upload user avatar
- `DELETE /api/upload/image/:publicId` - Delete image

## 🎨 UI Components

### Layout Components

- **Header** me navigation dhe search
- **Footer** me links dhe information
- **Sidebar** për filters (mobile/desktop)

### Product Components

- **Product Card** me image, price, rating
- **Product Grid/List** view modes
- **Product Detail** me images gallery
- **Product Reviews** me ratings

### Cart Components

- **Cart Item** me quantity controls
- **Cart Summary** me totals
- **Checkout Form** me validation

### Admin Components

- **Dashboard** me statistics
- **Product Form** për create/edit
- **Order Management** table
- **User Management** table

## 🔒 Security Features

- **JWT Authentication** për secure API access
- **Password Hashing** me bcrypt
- **Input Validation** me express-validator
- **Rate Limiting** për API protection
- **CORS Configuration** për cross-origin requests
- **Helmet** për security headers
- **Environment Variables** për sensitive data

## 📊 Database Schema

### User Model

```javascript
{
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (user/admin),
  avatar: String,
  address: Object,
  isEmailVerified: Boolean
}
```

### Product Model

```javascript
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
```

### Order Model

```javascript
{
  orderNumber: String (unique),
  user: ObjectId,
  items: Array,
  shippingAddress: Object,
  paymentMethod: Object,
  status: String,
  total: Number,
  createdAt: Date
}
```

## 🚀 Deployment

### Frontend (Vercel/Netlify)

```bash
# Build frontend
cd frontend
npm run build

# Deploy to Vercel
vercel --prod

# Ose deploy to Netlify
# Drag & drop dist folder në Netlify
```

### Backend (Railway/Heroku)

```bash
# Deploy to Railway
railway login
railway init
railway up

# Ose deploy to Heroku
heroku create your-app-name
git push heroku main
```

### Database (MongoDB Atlas)

1. Krijo cluster në MongoDB Atlas
2. Konfiguro network access
3. Merr connection string
4. Update MONGODB_URI në production

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

## 📈 Performance Optimization

- **Image Optimization** me Cloudinary
- **Lazy Loading** për images
- **Code Splitting** me React.lazy
- **Caching** me React Query
- **Compression** me gzip
- **CDN** për static assets

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📝 License

Ky projekt është licensed nën MIT License - shiko [LICENSE](LICENSE) file për detaje.

## 👨‍💻 Author

**Florian Sylejmani**

- UBT Graduate - Computer Science and Engineering
- Email: florian.sylejmani@email.com
- GitHub: [@florian-sylejmani](https://github.com/florian-sylejmani)
- LinkedIn: [Florian Sylejmani](https://linkedin.com/in/florian-sylejmani)

## 🙏 Acknowledgments

- [React](https://reactjs.org/) për frontend framework
- [Node.js](https://nodejs.org/) për backend runtime
- [MongoDB](https://mongodb.com/) për database
- [Tailwind CSS](https://tailwindcss.com/) për styling
- [Vite](https://vitejs.dev/) për build tool
- [Stripe](https://stripe.com/) për payment processing
- [Cloudinary](https://cloudinary.com/) për image management

---

**Portfolio Project për Florian Sylejmani**  
**UBT Graduate | Full-Stack Developer | Future Tech Leader**

