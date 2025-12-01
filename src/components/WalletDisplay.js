import React, { useState } from 'react';

const WalletDisplay = ({ walletAddresses, onDone }) => {
  const [copiedAddress, setCopiedAddress] = useState(false);

  // Use the first wallet address
  const walletAddress = walletAddresses[0];

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(walletAddress);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2000);
    } catch (error) {
      console.error('Failed to copy address:', error);
    }
  };

  return (
    <div className="flex flex-col items-center gap-6 sm:gap-8 p-4 sm:p-6">
      <div className="max-w-lg text-center rounded-3xl animate-fade-in">
        <h3 className="text-white text-3xl sm:text-4xl font-semibold mb-2 sm:mb-3">Send BNB to this address</h3>
        <p className="text-white/80 text-sm sm:text-base mb-6 sm:mb-8">(No limit on contribution. Must send in BNB.)</p>
        
        <div className="relative flex items-center justify-center mb-4 sm:mb-6 px-2 py-1 sm:py-2 w-full rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl address-box">
          <div className="flex items-center justify-center relative z-10">
            <span className="text-white text-sm sm:text-base break-all">
              {walletAddress}
            </span>
          </div>
          <button
            onClick={copyToClipboard}
            className="flex-shrink-0 hover:opacity-70 transition-opacity duration-300 p-2 cursor-pointer relative z-10"
            title={copiedAddress ? 'Copied!' : 'Copy Address'}
          >
            {copiedAddress ? (
              <span className="text-lg sm:text-xl text-white">✓</span>
            ) : (
              <img 
                src="/copy_.png" 
                alt="Copy" 
                className="w-4 h-4 sm:w-6 sm:h-6"
              />
            )}
          </button>
        </div>

        <p className="text-white/80 text-sm sm:text-sm mb-6 sm:mb-8">
          ($SOUL tokens will be airdropped directly to your sending address post-ICO.)
        </p>

        <button
          onClick={onDone}
          className="white-button w-full flex items-center justify-center gap-2 mx-auto text-base sm:text-lg px-6 sm:px-8 py-2 sm:py-3 rounded-full text-black font-semibold transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
        >
          Done
        </button>

        {/* <div className="flex flex-col gap-4 mt-6">
          <input
            type="number"
            placeholder="Enter BNB Amount"
            value={amount}
            onChange={(e) => handleAmountChange(e.target.value)}
            min="0"
            step="0.001"
            className="input-field placeholder:text-gray-400"
          />
          <button
            onClick={handleInvest}
            disabled={!amount || parseFloat(amount) <= 0}
            className="gradient-button"
          >
            Record Investment
          </button>
        </div> */}
      </div>
    </div>
  );
};
export default WalletDisplay;

