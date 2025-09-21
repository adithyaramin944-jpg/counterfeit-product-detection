const mongoose = require('mongoose');
const crypto = require('crypto');

const blockSchema = new mongoose.Schema({
  index: {
    type: Number,
    required: true
  },
  timestamp: {
    type: Date,
    default: Date.now
  },
  productData: {
    productName: String,
    serialNumber: String,
    manufactureDate: Date,
    description: String,
    manufacturer: String
  },
  previousHash: {
    type: String,
    required: true
  },
  currentHash: {
    type: String,
    required: true
  },
  nonce: {
    type: Number,
    default: 0
  }
});

// Generate hash for the block
blockSchema.methods.generateHash = function() {
  const data = this.index + this.timestamp + JSON.stringify(this.productData) + this.previousHash + this.nonce;
  return crypto.createHash('sha256').update(data).digest('hex');
};

// Validate block integrity
blockSchema.methods.isValid = function() {
  return this.currentHash === this.generateHash();
};

module.exports = mongoose.model('Block', blockSchema);
