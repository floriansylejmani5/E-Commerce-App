# Deployment Guide - Florian's E-Commerce Store

## 🚀 Quick Start

### 1. Setup i Shpejtë

```bash
# Klono projektin
git clone <repository-url>
cd ecommerce-app

# Instalo dhe konfiguro gjithçka
npm run setup

# Fillo aplikacionin
npm run dev
```

### 2. Konfigurimi i Environment Variables

#### Backend (.env)

```env
# Database - Përdor MongoDB Atlas për production
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce

# JWT - Ndrysho në production
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d

# Server
PORT=5000
NODE_ENV=production

# Cloudinary - Krijo account në cloudinary.com
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Stripe - Krijo account në stripe.com
STRIPE_SECRET_KEY=sk_live_your-live-stripe-secret-key
STRIPE_WEBHOOK_SECRET=whsec_your-webhook-secret

# Email - Përdor Gmail ose SendGrid
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Frontend URL
FRONTEND_URL=https://your-domain.com
```

#### Frontend (.env)

```env
VITE_API_URL=https://your-api-domain.com/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_live_your-live-stripe-publishable-key
```

## 🌐 Deployment Options

### Option 1: Vercel + Railway (Recommended)

#### Frontend në Vercel

1. **Krijo account në Vercel**

   - Shko në [vercel.com](https://vercel.com)
   - Sign up me GitHub

2. **Deploy frontend**

   ```bash
   cd frontend
   npm install -g vercel
   vercel login
   vercel --prod
   ```

3. **Konfiguro environment variables**
   - Në Vercel dashboard, shko në Settings > Environment Variables
   - Shto: `VITE_API_URL` dhe `VITE_STRIPE_PUBLISHABLE_KEY`

#### Backend në Railway

1. **Krijo account në Railway**

   - Shko në [railway.app](https://railway.app)
   - Sign up me GitHub

2. **Deploy backend**

   ```bash
   cd backend
   npm install -g @railway/cli
   railway login
   railway init
   railway up
   ```

3. **Konfiguro environment variables**
   - Në Railway dashboard, shko në Variables
   - Shto të gjitha environment variables

### Option 2: Netlify + Heroku

#### Frontend në Netlify

1. **Build frontend**

   ```bash
   cd frontend
   npm run build
   ```

2. **Deploy në Netlify**
   - Drag & drop `dist` folder në [netlify.com](https://netlify.com)
   - Ose connect GitHub repository

#### Backend në Heroku

1. **Krijo Heroku app**

   ```bash
   cd backend
   heroku create your-app-name
   ```

2. **Deploy**
   ```bash
   git add .
   git commit -m "Deploy to Heroku"
   git push heroku main
   ```

### Option 3: DigitalOcean + MongoDB Atlas

#### Frontend në DigitalOcean App Platform

1. **Krijo app në DigitalOcean**
   - Shko në App Platform
   - Connect GitHub repository
   - Select frontend folder

#### Backend në DigitalOcean Droplet

1. **Krijo droplet**

   - Ubuntu 20.04 LTS
   - Minimum 1GB RAM

2. **Setup server**

   ```bash
   # Update system
   sudo apt update && sudo apt upgrade -y

   # Install Node.js
   curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
   sudo apt-get install -y nodejs

   # Install PM2
   sudo npm install -g pm2

   # Clone repository
   git clone <your-repo-url>
   cd ecommerce-app/backend

   # Install dependencies
   npm install --production

   # Start with PM2
   pm2 start server.js --name "ecommerce-api"
   pm2 save
   pm2 startup
   ```

## 🗄️ Database Setup

### MongoDB Atlas (Recommended)

1. **Krijo cluster**

   - Shko në [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
   - Krijo free cluster

2. **Konfiguro network access**

   - Whitelist IP addresses
   - Ose përdor 0.0.0.0/0 për të gjitha (jo e sigurt për production)

3. **Krijo database user**

   - Username dhe password
   - Database User privileges

4. **Merr connection string**
   - Copy connection string
   - Replace `<password>` me password të user-it
   - Replace `<dbname>` me `ecommerce`

### MongoDB Lokal

```bash
# Install MongoDB
# Ubuntu/Debian
sudo apt install mongodb

# macOS
brew install mongodb-community

# Start MongoDB
sudo systemctl start mongod
# Ose
mongod
```

## 🔧 Production Optimizations

### Backend Optimizations

```javascript
// server.js - Production optimizations
if (process.env.NODE_ENV === "production") {
  // Enable compression
  app.use(compression());

  // Trust proxy for rate limiting
  app.set("trust proxy", 1);

  // Security headers
  app.use(
    helmet({
      contentSecurityPolicy: false,
      crossOriginEmbedderPolicy: false,
    })
  );
}
```

### Frontend Optimizations

```javascript
// vite.config.js - Production build
export default defineConfig({
  build: {
    minify: "terser",
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ["react", "react-dom"],
          router: ["react-router-dom"],
          ui: ["lucide-react"],
        },
      },
    },
  },
});
```

## 🔒 Security Checklist

### Backend Security

- [ ] JWT secret i fortë dhe i ndryshëm
- [ ] Rate limiting i aktivizuar
- [ ] CORS i konfiguruar saktë
- [ ] Helmet për security headers
- [ ] Input validation në të gjitha endpoints
- [ ] Error handling pa sensitive data
- [ ] HTTPS në production

### Frontend Security

- [ ] Environment variables të fshehura
- [ ] API calls vetëm përmes HTTPS
- [ ] Input validation në forms
- [ ] XSS protection
- [ ] CSRF protection

### Database Security

- [ ] MongoDB Atlas me network restrictions
- [ ] Database user me privileges minimale
- [ ] Regular backups
- [ ] Monitoring për suspicious activity

## 📊 Monitoring dhe Analytics

### Application Monitoring

```javascript
// Add to backend/server.js
const morgan = require("morgan");

// Logging
app.use(morgan("combined"));

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    memory: process.memoryUsage(),
  });
});
```

### Error Tracking

```javascript
// Add Sentry for error tracking
const Sentry = require("@sentry/node");

Sentry.init({
  dsn: "your-sentry-dsn",
});

app.use(Sentry.requestHandler());
```

## 🚀 CI/CD Pipeline

### GitHub Actions

```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v2

      - name: Setup Node.js
        uses: actions/setup-node@v2
        with:
          node-version: "18"

      - name: Install dependencies
        run: npm run install-all

      - name: Build frontend
        run: npm run build

      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          working-directory: ./frontend
```

## 📈 Performance Monitoring

### Backend Performance

```javascript
// Add performance monitoring
const prometheus = require("prom-client");

const httpRequestDuration = new prometheus.Histogram({
  name: "http_request_duration_seconds",
  help: "Duration of HTTP requests in seconds",
  labelNames: ["method", "route", "status_code"],
});

// Middleware to track requests
app.use((req, res, next) => {
  const start = Date.now();

  res.on("finish", () => {
    const duration = (Date.now() - start) / 1000;
    httpRequestDuration
      .labels(req.method, req.route?.path || req.path, res.statusCode)
      .observe(duration);
  });

  next();
});
```

## 🔄 Backup Strategy

### Database Backups

```bash
# MongoDB backup script
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
mongodump --uri="mongodb+srv://username:password@cluster.mongodb.net/ecommerce" --out="backup_$DATE"
tar -czf "backup_$DATE.tar.gz" "backup_$DATE"
# Upload to cloud storage
```

### File Backups

```bash
# Backup uploaded images
rsync -av --delete /path/to/uploads/ /backup/path/
```

## 🎯 Go Live Checklist

### Pre-deployment

- [ ] Environment variables të konfiguruara
- [ ] Database i krijuar dhe i testuar
- [ ] SSL certificates të instaluara
- [ ] Domain name i konfiguruar
- [ ] CDN i konfiguruar (Cloudinary)
- [ ] Payment gateway i testuar
- [ ] Email service i konfiguruar

### Post-deployment

- [ ] Health checks të funksionojnë
- [ ] All endpoints të testuara
- [ ] User registration/login të funksionojë
- [ ] Payment flow i testuar
- [ ] Admin panel i funksionuar
- [ ] Error monitoring i aktivizuar
- [ ] Performance monitoring i aktivizuar

## 📞 Support

Nëse keni probleme me deployment:

1. **Check logs**

   ```bash
   # Backend logs
   pm2 logs ecommerce-api

   # Frontend logs
   vercel logs
   ```

2. **Check health endpoints**

   - Backend: `https://your-api.com/api/health`
   - Frontend: Check browser console

3. **Common issues**
   - CORS errors: Check FRONTEND_URL në backend
   - Database connection: Check MONGODB_URI
   - Image upload: Check Cloudinary credentials
   - Payment: Check Stripe keys

---

**Deployment Guide për Florian's E-Commerce Store**  
**Created by Florian Sylejmani - UBT Graduate**
