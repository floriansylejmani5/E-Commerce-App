const { execSync } = require('child_process')
const fs = require('fs')
const path = require('path')

console.log('🚀 Setting up Florian\'s E-Commerce Store...\n')

// Check if Node.js is installed
try {
  const nodeVersion = execSync('node --version', { encoding: 'utf8' }).trim()
  console.log(`✅ Node.js version: ${nodeVersion}`)
} catch (error) {
  console.error('❌ Node.js is not installed. Please install Node.js first.')
  process.exit(1)
}

// Check if npm is installed
try {
  const npmVersion = execSync('npm --version', { encoding: 'utf8' }).trim()
  console.log(`✅ npm version: ${npmVersion}`)
} catch (error) {
  console.error('❌ npm is not installed. Please install npm first.')
  process.exit(1)
}

// Install root dependencies
console.log('\n📦 Installing root dependencies...')
try {
  execSync('npm install', { stdio: 'inherit' })
  console.log('✅ Root dependencies installed')
} catch (error) {
  console.error('❌ Failed to install root dependencies')
  process.exit(1)
}

// Install frontend dependencies
console.log('\n📦 Installing frontend dependencies...')
try {
  process.chdir('frontend')
  execSync('npm install', { stdio: 'inherit' })
  console.log('✅ Frontend dependencies installed')
  process.chdir('..')
} catch (error) {
  console.error('❌ Failed to install frontend dependencies')
  process.exit(1)
}

// Install backend dependencies
console.log('\n📦 Installing backend dependencies...')
try {
  process.chdir('backend')
  execSync('npm install', { stdio: 'inherit' })
  console.log('✅ Backend dependencies installed')
  process.chdir('..')
} catch (error) {
  console.error('❌ Failed to install backend dependencies')
  process.exit(1)
}

// Create .env files if they don't exist
console.log('\n⚙️  Setting up environment files...')

// Backend .env
const backendEnvPath = path.join('backend', '.env')
if (!fs.existsSync(backendEnvPath)) {
  const backendEnvContent = `# Database
MONGODB_URI=mongodb://localhost:27017/ecommerce

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d

# Server
PORT=5000
NODE_ENV=development

# Cloudinary (for image uploads)
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Stripe (for payments)
STRIPE_SECRET_KEY=sk_test_your-stripe-secret-key
STRIPE_WEBHOOK_SECRET=whsec_your-webhook-secret

# Email (for notifications)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password

# Frontend URL
FRONTEND_URL=http://localhost:3000
`
  fs.writeFileSync(backendEnvPath, backendEnvContent)
  console.log('✅ Created backend/.env file')
} else {
  console.log('✅ Backend .env file already exists')
}

// Frontend .env
const frontendEnvPath = path.join('frontend', '.env')
if (!fs.existsSync(frontendEnvPath)) {
  const frontendEnvContent = `VITE_API_URL=http://localhost:5000/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your-stripe-publishable-key
`
  fs.writeFileSync(frontendEnvPath, frontendEnvContent)
  console.log('✅ Created frontend/.env file')
} else {
  console.log('✅ Frontend .env file already exists')
}

// Create MongoDB data directory
console.log('\n🗄️  Setting up MongoDB...')
const dataDir = path.join('backend', 'data')
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true })
  console.log('✅ Created MongoDB data directory')
}

console.log('\n🎉 Setup completed successfully!')
console.log('\n📋 Next steps:')
console.log('1. Update environment variables in backend/.env and frontend/.env')
console.log('2. Make sure MongoDB is running on your system')
console.log('3. Start the application with: npm run dev')
console.log('\n🌐 Application will be available at:')
console.log('   Frontend: http://localhost:3000')
console.log('   Backend:  http://localhost:5000')
console.log('\n📚 For more information, see README.md')
console.log('\n👨‍💻 Created by Florian Sylejmani - UBT Graduate')

