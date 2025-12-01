// server.js
import 'dotenv/config';
import express from 'express';
import crypto from 'crypto';
import mongoose from 'mongoose';
import Wallet from './models/Wallet.js';

const app = express();
const PORT = process.env.PORT || 5505;
const TARGET = (process.env.TARGET_ADDRESS || '').toLowerCase();
const STREAMS_SECRET = process.env.STREAMS_SECRET;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/joinrequiem_ico';

if (!TARGET || !STREAMS_SECRET) {
  throw new Error('Missing env vars: TARGET_ADDRESS, STREAMS_SECRET');
}

// Connect to MongoDB
mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('✅ MongoDB connected successfully');
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err);
  });

// CORS configuration
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

// Keep the raw body for HMAC verification
app.use(express.json({
  limit: '2mb',
  verify: (req, _res, buf) => {
    req.rawBody = buf; // Buffer
  }
}));

// Simple in-memory dedupe (optional)
const seenTx = new Set();

function verifySignature(req) {
  // Moralis sends an HMAC SHA-256 signature in x-signature header over the raw body
  const sig = req.header('x-signature');
  if (!sig) return false;

  // Compute HMAC over the raw body as-is
  const hmac = crypto.createHmac('sha256', STREAMS_SECRET);
  hmac.update(req.rawBody);
  const computed = `0x${hmac.digest('hex')}`;

  return computed === sig;
}

// Wei → BNB
function toBNB(weiStringOrNumber) {
  // handle string or number (Moralis sends strings)
  const big = BigInt(weiStringOrNumber);
  // Return as JS number for convenience (ok for logging; for money ops use decimal lib)
  return Number(big) / 1e18;
}

app.post('/moralis/webhook', async (req, res) => {
  try {
    // if (!verifySignature(req)) {
    //     console.log("Invalid signature");
    //   return res.status(401).send('Invalid signature');
    // }

    const payload = req.body;
    // payload.confirmed can be true/false depending on confirmations
    const confirmed = payload.confirmed === true;

    // Moralis sends transactions in payload.txs
    const txs = Array.isArray(payload.txs) ? payload.txs : [];

    for (const tx of txs) {
      // tx fields: fromAddress, toAddress, value (wei as string), hash, etc.
      const to = (tx.toAddress || '').toLowerCase();
      if (!to || to !== TARGET) continue;

      const hash = tx.hash;
      if (seenTx.has(hash)) continue; // basic dedupe
      seenTx.add(hash);

      const from = tx.fromAddress?.toLowerCase();
      if (!from || !from.startsWith('0x')) {
        console.log(`⚠️ Skipping invalid fromAddress: ${tx.fromAddress}`);
        continue;
      }

      const amountBNB = toBNB(tx.value || '0');
      console.log(`[${confirmed ? 'CONFIRMED' : 'PENDING'}] Incoming BNB: ${amountBNB} from ${from}  tx: ${hash}`);

      // Save or update wallet data in MongoDB
      try {
        const wallet = await Wallet.findOne({ walletAddress: from });
        console.log('wallet', wallet);
        console.log('amountBNB', amountBNB);
        if (wallet) {
          // Update existing wallet
          console.log('updating existing wallet');
          wallet.totalBNB += amountBNB;
          wallet.transactionCount += 1;
          wallet.lastTransactionHash = hash;
          wallet.lastTransactionTime = new Date();
          await wallet.save();
          console.log(`✅ Updated wallet ${from}: Total BNB = ${wallet.totalBNB}`);
        } else {
          // Create new wallet
          console.log('creating new wallet');
          const newWallet = new Wallet({
            walletAddress: from,
            totalBNB: amountBNB,
            transactionCount: 1,
            lastTransactionHash: hash,
            lastTransactionTime: new Date()
          });
          console.log('newWallet', newWallet);
          await newWallet.save();
          console.log(`✅ Created new wallet ${from}: Total BNB = ${amountBNB}`);
        }
      } catch (dbError) {
        console.error('❌ Database error:', dbError);
      }
    }

    // Always respond quickly
    res.status(200).json({ ok: true });
  } catch (e) {
    console.error('Webhook handler error:', e);
    res.status(500).json({ ok: false });
  }
});

app.get('/', (_req, res) => res.send('OK'));

// API endpoint to get wallet data by address
app.get('/api/wallet/:address', async (req, res) => {
  try {
    const walletAddress = req.params.address.toLowerCase();
    
    const wallet = await Wallet.findOne({ walletAddress });
    
    if (!wallet) {
      return res.status(404).json({ 
        error: 'Wallet not found',
        walletAddress 
      });
    }
    
    res.json({
      walletAddress: wallet.walletAddress,
      totalBNB: wallet.totalBNB,
      transactionCount: wallet.transactionCount,
      lastTransactionHash: wallet.lastTransactionHash,
      lastTransactionTime: wallet.lastTransactionTime,
      createdAt: wallet.createdAt,
      updatedAt: wallet.updatedAt
    });
  } catch (error) {
    console.error('Error fetching wallet:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// API endpoint to get total ICO progress (sum of all wallets)
app.get('/api/ico/progress', async (req, res) => {
  try {
    const wallets = await Wallet.find({});
    const totalInvested = wallets.reduce((sum, wallet) => sum + wallet.totalBNB, 0);
    
    res.json({
      totalInvested,
      walletCount: wallets.length
    });
  } catch (error) {
    console.error('Error fetching ICO progress:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Webhook server listening on http://localhost:${PORT}`);
  console.log('➡️  Set your WEBHOOK_URL to this server’s public URL + /moralis/webhook');
});
