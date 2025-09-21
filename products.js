const express = require('express');
const Product = require('../models/Product');
const Manufacturer = require('../models/Manufacturer');
const blockchainService = require('../services/blockchainService');
const auth = require('../middleware/auth');
const { v4: uuidv4 } = require('uuid');

const router = express.Router();

// Register a new product
router.post('/register', auth, async (req, res) => {
  try {
    const { productName, serialNumber, manufactureDate, description } = req.body;

    // Check if product with this serial number already exists
    const existingProduct = await Product.findOne({ serialNumber });
    if (existingProduct) {
      return res.status(400).json({ message: 'Product with this serial number already exists' });
    }

    // Generate QR code data
    const qrCodeData = {
      serialNumber,
      productName,
      timestamp: new Date().toISOString()
    };

    // Create product
    const product = new Product({
      productName,
      serialNumber,
      manufactureDate: new Date(manufactureDate),
      description,
      manufacturer: req.manufacturer._id,
      qrCode: JSON.stringify(qrCodeData)
    });

    // Add to blockchain
    const block = await blockchainService.createBlock(
      {
        productName,
        serialNumber,
        manufactureDate: new Date(manufactureDate),
        description
      },
      req.manufacturer.companyName
    );

    product.blockHash = block.currentHash;
    await product.save();

    res.status(201).json({
      message: 'Product registered successfully',
      product: {
        id: product._id,
        productName: product.productName,
        serialNumber: product.serialNumber,
        manufactureDate: product.manufactureDate,
        description: product.description,
        qrCode: product.qrCode,
        blockHash: product.blockHash
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get product by ID
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('manufacturer', 'companyName email contactInfo');
    
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    res.json({ product });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Verify product authenticity
router.get('/verify/:serialNumber', async (req, res) => {
  try {
    const { serialNumber } = req.params;

    // Find product by serial number
    const product = await Product.findOne({ serialNumber })
      .populate('manufacturer', 'companyName email contactInfo');
    
    if (!product) {
      return res.json({
        isGenuine: false,
        message: 'Product not found in our database',
        product: null
      });
    }

    // Verify blockchain integrity
    const chainVerification = await blockchainService.verifyChain();
    
    // Update verification count
    product.verificationCount += 1;
    product.lastVerified = new Date();
    await product.save();

    // Check if the product's block exists and is valid
    const isBlockValid = chainVerification.isValid;
    
    res.json({
      isGenuine: isBlockValid,
      message: isBlockValid ? 'Product is genuine' : 'Product verification failed',
      product: {
        id: product._id,
        productName: product.productName,
        serialNumber: product.serialNumber,
        manufactureDate: product.manufactureDate,
        description: product.description,
        manufacturer: product.manufacturer,
        verificationCount: product.verificationCount,
        lastVerified: product.lastVerified,
        blockHash: product.blockHash
      },
      blockchainStatus: chainVerification
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all products
router.get('/', async (req, res) => {
  try {
    const { manufacturer, page = 1, limit = 10 } = req.query;
    
    let query = {};
    if (manufacturer) {
      query.manufacturer = manufacturer;
    }

    const products = await Product.find(query)
      .populate('manufacturer', 'companyName email')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Product.countDocuments(query);

    res.json({
      products,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get manufacturer's products
router.get('/manufacturer/my-products', auth, async (req, res) => {
  try {
    const products = await Product.find({ manufacturer: req.manufacturer._id })
      .sort({ createdAt: -1 });

    res.json({ products });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get blockchain statistics
router.get('/stats/blockchain', async (req, res) => {
  try {
    const stats = await blockchainService.getStats();
    const chainVerification = await blockchainService.verifyChain();
    
    res.json({
      ...stats,
      chainIntegrity: chainVerification
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
