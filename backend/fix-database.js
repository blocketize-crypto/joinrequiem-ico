// Script to fix MongoDB index issues
import mongoose from 'mongoose';
import Wallet from './models/Wallet.js';
import 'dotenv/config';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/joinrequiem_ico';

async function fixDatabase() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Drop old incorrect indexes
    try {
      await mongoose.connection.db.collection('wallets').dropIndex('address_1');
      console.log('✅ Dropped old address_1 index');
    } catch (err) {
      if (err.code === 27) {
        console.log('ℹ️  address_1 index does not exist (already cleaned)');
      } else {
        console.log('⚠️  Could not drop address_1 index:', err.message);
      }
    }

    // Delete any documents with null walletAddress
    const result = await Wallet.deleteMany({ walletAddress: null });
    console.log(`✅ Deleted ${result.deletedCount} documents with null walletAddress`);

    // Delete any documents with empty walletAddress
    const result2 = await Wallet.deleteMany({ walletAddress: '' });
    console.log(`✅ Deleted ${result2.deletedCount} documents with empty walletAddress`);

    // Recreate indexes
    await Wallet.createIndexes();
    console.log('✅ Recreated indexes');

    // List current indexes
    const indexes = await mongoose.connection.db.collection('wallets').indexes();
    console.log('\n📋 Current indexes:');
    indexes.forEach(idx => {
      console.log(`  - ${idx.name}: ${JSON.stringify(idx.key)}`);
    });

    console.log('\n✅ Database cleanup complete!');
    await mongoose.disconnect();
  } catch (error) {
    console.error('❌ Error:', error);
    await mongoose.disconnect();
    process.exit(1);
  }
}

fixDatabase();

