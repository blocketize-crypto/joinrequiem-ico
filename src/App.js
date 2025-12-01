import React, { useState, useEffect } from 'react';
import WalletDisplay from './components/WalletDisplay';
import WalletInputComponent from './components/WalletInputComponent';
import InvestmentPanel from './components/InvestmentPanel';
import ICOProgressBar from './components/ICOProgressBar';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'https://moralis.blocketize.io';

function App() {
  const [walletData, setWalletData] = useState(null);
  const [inputWallet, setInputWallet] = useState('');
  const [currentStep, setCurrentStep] = useState(1); // 1: Send BNB, 2: Check Status, 3: View Status
  const [totalInvested, setTotalInvested] = useState(367); // Start with 367 BNB base amount
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Single wallet address for the ICO
  const walletAddresses = [
    '0xEE2bBD55E55B2c732B294D5466b13bC43a509973'
  ];

  // ICO configuration
  const icoGoal = 1000; // BNB goal amount
  const TOKENS_PER_BNB = 10000; // 10000 tokens per 1 BNB
  const BASE_BNB = 367; // Always add 367 BNB to raised amount

  // Fetch total ICO progress
  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/ico/progress`);
        if (response.ok) {
          const data = await response.json();
          // Always add 367 BNB to the raised amount
          setTotalInvested((data.totalInvested || 0) + BASE_BNB);
        }
      } catch (err) {
        console.error('Error fetching ICO progress:', err);
        // Set to base amount if API fails
        setTotalInvested(BASE_BNB);
      }
    };
    
    fetchProgress();
    // Refresh every 30 seconds
    const interval = setInterval(fetchProgress, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleWalletSubmit = async (wallet) => {
    setInputWallet(wallet);
    setLoading(true);
    setError(null);
    setCurrentStep(3); // Move to step 3 (status page)
    
    try {
      const response = await fetch(`${API_BASE_URL}/api/wallet/${wallet}`);
      if (response.ok) {
        const data = await response.json();
        setWalletData(data);
      } else if (response.status === 404) {
        setError('Wallet not found. No investments recorded for this address.');
        setWalletData(null);
      } else {
        setError('Failed to fetch wallet data. Please try again.');
        setWalletData(null);
      }
    } catch (err) {
      console.error('Error fetching wallet data:', err);
      setError('Failed to connect to server. Please try again later.');
      setWalletData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleStep1Complete = () => {
    setCurrentStep(2); // Move to step 2 (check status input)
  };

  const handleGoBack = () => {
    if (currentStep === 3) {
      setCurrentStep(2); // Go back to step 2
      setWalletData(null);
      setError(null);
    } else if (currentStep === 2) {
      setCurrentStep(1); // Go back to step 1
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-5 relative">
      {/* Top-left icons */}
      <div className="fixed top-2 left-2 sm:top-4 sm:left-5 flex items-center gap-3 z-20">
        <a
          href="https://joinrequiem.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white flex items-center  hover:text-white/70 transition-colors duration-300"
          title="Launchpad"
          aria-label="Launchpad"
        >
          <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          <span className="ml-1 text-xs sm:text-sm align-middle">Launchpad</span>
        </a>
        <a
          href="https://docs.joinrequiem.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white flex items-center hover:text-white/70 transition-colors duration-300"
          title="Docs"
          aria-label="Docs"
        >
          <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
          <span className="ml-1 text-xs sm:text-sm align-middle">Docs</span>
        </a>
      </div>

      {/* Back Button - Show on steps 2 and 3 */}
      {currentStep > 1 && (
        <button
          onClick={handleGoBack}
          className="fixed top-12 sm:top-14 left-2 sm:left-5 flex items-center gap-2 text-white hover:text-white/70 transition-colors duration-300 z-20"
        >
          <span className="text-2xl sm:text-3xl">←</span>
          <span className="text-sm sm:text-base font-semibold">Back</span>
        </button>
      )}

      <header className="text-center my-8 sm:my-12 text-white">
        <div className="flex justify-center mb-4">
          <img 
            src="/logo.gif" 
            alt="JoinRequiem ICO" 
            className="max-w-[84px] sm:max-w-[105px] md:max-w-[126px] h-auto"
          />
        </div>
        
      </header>

      {/* Step 1: Send BNB */}
      {currentStep === 1 && (
        <div className="mb-8 sm:mb-10">
          <WalletDisplay 
            walletAddresses={walletAddresses}
            onDone={handleStep1Complete}
          />
        </div>
      )}

      {/* Step 2: Check Investment Status Input */}
      {currentStep === 2 && (
        <div className="mb-8 sm:mb-10">
          <div className="rounded-3xl p-4 sm:p-6 lg:p-8 shadow-2xl">
            <WalletInputComponent 
              onWalletSubmit={handleWalletSubmit}
            />
          </div>
        </div>
      )}

      {/* Step 3: Investment Status */}
      {currentStep === 3 && (
        <div className="mb-8 sm:mb-10">
          <ICOProgressBar totalInvested={totalInvested} goalAmount={icoGoal} />
          <div className="rounded-3xl p-4 sm:p-6 lg:p-8">
            <h2 className="text-white text-xl sm:text-2xl font-semibold mb-4 sm:mb-6 flex items-center gap-3">
              Investment Status
            </h2>
            {loading ? (
              <div className="text-center py-8">
                <div className="text-white text-lg">Loading...</div>
              </div>
            ) : error ? (
              <div className="text-center py-8">
                <div className="text-red-400 text-lg mb-2">{error}</div>
                <div className="text-white/70 text-sm">Wallet: {inputWallet}</div>
              </div>
            ) : walletData ? (
              <InvestmentPanel 
                walletData={walletData}
                tokensPerBNB={TOKENS_PER_BNB}
              />
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;