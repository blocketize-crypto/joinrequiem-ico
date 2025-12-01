import mongoose from 'mongoose';

const walletSchema = new mongoose.Schema({
  walletAddress: {
    type: String,
    required: true,
    lowercase: true,
    unique: true,
    index: true
  },
  totalBNB: {
    type: Number,
    default: 0
  },
  transactionCount: {
    type: Number,
    default: 0
  },
  lastTransactionHash: {
    type: String,
    default: null
  },
  lastTransactionTime: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Create compound index for efficient queries
walletSchema.index({ walletAddress: 1 });

export default mongoose.model('Wallet', walletSchema);

