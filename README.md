# JoinRequiem ICO

A modern React-based ICO (Initial Coin Offering) application with the following features:

## Features

### Step 1: Send BNB to Wallet
- Display multiple wallet addresses with QR codes
- Copy wallet address functionality
- Investment form to track BNB amounts sent
- Real-time QR code generation

### Step 2: Wallet Selection
- Select which wallet was used for investment
- Visual confirmation of selected wallet
- No wallet connection required (text-based selection)

### Step 3: Investment Tracking Panel
- Shows total amount invested
- Displays tokens to be received (1 BNB = 10,000 tokens)
- Transaction count and last transaction date
- Real-time data from backend API

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
src/
├── components/
│   ├── WalletDisplay.js      # Step 1: Wallet addresses with QR codes
│   ├── WalletSelection.js    # Step 2: Wallet selection interface
│   └── InvestmentPanel.js    # Step 3: Investment tracking
├── App.js                    # Main application component
├── index.js                  # Application entry point
└── index.css                 # Global styles
```

## Technologies Used

- React 18
- Styled Components for styling
- QRCode library for QR code generation
- Modern CSS with gradients and animations
- Responsive design

## Features Overview

- **Modern UI**: Beautiful dark fantasy background with card-based layout
- **Responsive Design**: Works on desktop and mobile devices
- **QR Code Generation**: Automatic QR code creation for wallet addresses
- **Backend Integration**: Real-time investment data from backend API (https://moralis.blocketize.io)
- **Investment Tracking**: Shows total BNB invested, tokens to receive (10,000 tokens per BNB), and transaction history
- **ICO Progress**: Real-time ICO progress bar with total raised amount
- **Copy Functionality**: Easy wallet address copying
- **Step-by-Step Flow**: Multi-step user experience for better UX

## Backend API

The frontend connects to the backend API at `https://moralis.blocketize.io`:
- `GET /api/wallet/:address` - Get wallet investment data
- `GET /api/ico/progress` - Get total ICO progress
