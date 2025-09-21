# Counterfeit Product Detection System

A full-stack web application that simulates blockchain technology to detect counterfeit products. Built with React, Node.js, Express, and MongoDB.

## Features

### Frontend (React + TailwindCSS + shadcn/ui)
- 🏠 **Home Page** - Introduction to the system
- 🏭 **Manufacturer Dashboard** - Register and manage products
- 📱 **QR Code Generator** - Generate unique QR codes for products
- 🔍 **Customer Verification** - Scan QR codes or enter serial numbers
- 📋 **Products List** - View all registered products with status
- 📊 **Analytics Dashboard** - Charts showing verification statistics
- 🔐 **JWT Authentication** - Secure manufacturer accounts
- 📱 **Responsive Design** - Works on desktop and mobile

### Backend (Node.js + Express + MongoDB)
- 🔗 **RESTful APIs** - Complete CRUD operations
- 🔐 **JWT Authentication** - Secure manufacturer authentication
- ⛓️ **Blockchain Simulation** - Immutable product records
- 🗄️ **MongoDB Integration** - Persistent data storage
- 🔍 **Product Verification** - Real-time authenticity checking

### Blockchain Simulation
- 📦 **Immutable Records** - Each product creates a new block
- 🔗 **Chain Integrity** - Hash-based verification
- ⏰ **Timestamps** - Chronological product registration
- 🔒 **Proof of Work** - Simple mining algorithm

## Tech Stack

### Frontend
- React 18
- TailwindCSS
- shadcn/ui components
- React Router
- Axios
- Recharts
- QR Code generation/scanning
- Lucide React icons

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT authentication
- bcryptjs for password hashing
- Crypto for blockchain hashing

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- npm or yarn

### 1. Clone the Repository
```bash
git clone <repository-url>
cd counterfeit-detection-app
```

### 2. Install Dependencies
```bash
# Install root dependencies
npm install

# Install all dependencies (frontend + backend)
npm run install-all
```

### 3. Environment Setup

Create a `.env` file in the `backend` directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/counterfeit_detection
JWT_SECRET=your_jwt_secret_key_here_change_in_production
NODE_ENV=development
```

### 4. Start MongoDB
Make sure MongoDB is running on your system:
```bash
# For local MongoDB
mongod

# Or use MongoDB Atlas (cloud)
# Update MONGODB_URI in .env file
```

### 5. Run the Application

#### Development Mode (Both Frontend & Backend)
```bash
npm run dev
```

#### Run Separately
```bash
# Backend only
npm run server

# Frontend only
npm run client
```

### 6. Access the Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000
- API Health Check: http://localhost:5000/api/health

## Usage

### For Manufacturers
1. **Register Account**: Create a manufacturer account
2. **Login**: Access your dashboard
3. **Register Products**: Add product details and generate QR codes
4. **Track Products**: Monitor verification statistics
5. **Export Data**: Download product lists as CSV

### For Customers
1. **Verify Products**: Scan QR codes or enter serial numbers
2. **View Results**: Get instant authenticity verification
3. **Product Details**: See manufacturer and product information

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register manufacturer
- `POST /api/auth/login` - Login manufacturer
- `GET /api/auth/me` - Get current manufacturer

### Products
- `POST /api/products/register` - Register new product
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/verify/:serialNumber` - Verify product authenticity
- `GET /api/products` - List all products
- `GET /api/products/manufacturer/my-products` - Get manufacturer's products
- `GET /api/products/stats/blockchain` - Get blockchain statistics

## Project Structure

```
counterfeit-detection-app/
├── backend/
│   ├── config/
│   │   └── database.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── Product.js
│   │   ├── Manufacturer.js
│   │   └── Blockchain.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── products.js
│   ├── services/
│   │   └── blockchainService.js
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   ├── Layout.js
│   │   │   └── ProtectedRoute.js
│   │   ├── contexts/
│   │   │   └── AuthContext.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Dashboard.js
│   │   │   ├── QRGenerator.js
│   │   │   ├── Verification.js
│   │   │   └── ProductsList.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── lib/
│   │   │   └── utils.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
├── package.json
└── README.md
```

## Key Features Explained

### Blockchain Simulation
- Each product registration creates a new block
- Blocks contain product data, timestamp, and hash
- Simple proof-of-work algorithm (2 leading zeros)
- Chain integrity verification

### QR Code System
- Unique QR codes generated for each product
- Contains serial number and verification URL
- Customers can scan to verify authenticity
- Downloadable QR codes for printing

### Authentication
- JWT-based authentication for manufacturers
- Secure password hashing with bcryptjs
- Protected routes for manufacturer features
- Session management

### Responsive Design
- Mobile-first approach
- TailwindCSS for styling
- shadcn/ui components for consistency
- Dark/light mode support

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please open an issue in the repository.

---

**Note**: This is a simulation of blockchain technology for educational purposes. For production use, consider implementing a real blockchain solution or using existing blockchain platforms.
