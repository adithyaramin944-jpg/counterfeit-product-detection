const express = require('express');
const jwt = require('jsonwebtoken');
const Manufacturer = require('../models/Manufacturer');
const auth = require('../middleware/auth');

const router = express.Router();

// Register manufacturer
router.post('/register', async (req, res) => {
  try {
    const { companyName, email, password, contactInfo } = req.body;

    // Check if manufacturer already exists
    const existingManufacturer = await Manufacturer.findOne({ email });
    if (existingManufacturer) {
      return res.status(400).json({ message: 'Manufacturer already exists' });
    }

    // Create new manufacturer
    const manufacturer = new Manufacturer({
      companyName,
      email,
      password,
      contactInfo
    });

    await manufacturer.save();

    // Generate JWT token
    const token = jwt.sign(
      { id: manufacturer._id },
      process.env.JWT_SECRET || 'fallback_secret',
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'Manufacturer registered successfully',
      token,
      manufacturer: {
        id: manufacturer._id,
        companyName: manufacturer.companyName,
        email: manufacturer.email
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Login manufacturer
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find manufacturer
    const manufacturer = await Manufacturer.findOne({ email });
    if (!manufacturer) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await manufacturer.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: manufacturer._id },
      process.env.JWT_SECRET || 'fallback_secret',
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful',
      token,
      manufacturer: {
        id: manufacturer._id,
        companyName: manufacturer.companyName,
        email: manufacturer.email
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get current manufacturer
router.get('/me', auth, async (req, res) => {
  try {
    res.json({
      manufacturer: {
        id: req.manufacturer._id,
        companyName: req.manufacturer.companyName,
        email: req.manufacturer.email,
        contactInfo: req.manufacturer.contactInfo
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
