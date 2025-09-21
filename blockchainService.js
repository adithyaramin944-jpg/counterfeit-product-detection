const Block = require('../models/Blockchain');
const crypto = require('crypto');

class BlockchainService {
  constructor() {
    this.difficulty = 2; // Number of leading zeros required
  }

  // Create a new block
  async createBlock(productData, manufacturerName) {
    try {
      // Get the latest block to get previous hash
      const latestBlock = await Block.findOne().sort({ index: -1 });
      const previousHash = latestBlock ? latestBlock.currentHash : '0';
      const index = latestBlock ? latestBlock.index + 1 : 0;

      // Create new block
      const newBlock = new Block({
        index,
        timestamp: new Date(),
        productData: {
          productName: productData.productName,
          serialNumber: productData.serialNumber,
          manufactureDate: productData.manufactureDate,
          description: productData.description,
          manufacturer: manufacturerName
        },
        previousHash,
        nonce: 0
      });

      // Mine the block (proof of work)
      newBlock.currentHash = this.mineBlock(newBlock);
      
      // Save to database
      await newBlock.save();
      
      return newBlock;
    } catch (error) {
      throw new Error(`Blockchain error: ${error.message}`);
    }
  }

  // Simple proof of work algorithm
  mineBlock(block) {
    const target = '0'.repeat(this.difficulty);
    
    while (true) {
      const hash = block.generateHash();
      if (hash.substring(0, this.difficulty) === target) {
        return hash;
      }
      block.nonce++;
    }
  }

  // Verify blockchain integrity
  async verifyChain() {
    try {
      const blocks = await Block.find().sort({ index: 1 });
      
      for (let i = 1; i < blocks.length; i++) {
        const currentBlock = blocks[i];
        const previousBlock = blocks[i - 1];

        // Check if current block hash is valid
        if (!currentBlock.isValid()) {
          return { isValid: false, error: `Block ${currentBlock.index} has invalid hash` };
        }

        // Check if previous hash matches
        if (currentBlock.previousHash !== previousBlock.currentHash) {
          return { isValid: false, error: `Block ${currentBlock.index} has invalid previous hash` };
        }
      }

      return { isValid: true };
    } catch (error) {
      return { isValid: false, error: error.message };
    }
  }

  // Get blockchain statistics
  async getStats() {
    try {
      const totalBlocks = await Block.countDocuments();
      const latestBlock = await Block.findOne().sort({ index: -1 });
      
      return {
        totalBlocks,
        latestBlockIndex: latestBlock ? latestBlock.index : -1,
        latestBlockHash: latestBlock ? latestBlock.currentHash : null
      };
    } catch (error) {
      throw new Error(`Stats error: ${error.message}`);
    }
  }

  // Get all blocks
  async getAllBlocks() {
    try {
      return await Block.find().sort({ index: 1 });
    } catch (error) {
      throw new Error(`Get blocks error: ${error.message}`);
    }
  }
}

module.exports = new BlockchainService();
