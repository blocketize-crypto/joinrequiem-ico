import React from 'react';

const InvestmentPanel = ({ walletData, tokensPerBNB }) => {
  if (!walletData) {
    return null;
  }

  // Calculate tokens: 10000 tokens per 1 BNB
  const totalTokens = walletData.totalBNB * tokensPerBNB;
  const totalInvested = walletData.totalBNB || 0;

  return (
    <div className="flex flex-col gap-4 sm:gap-6">
      {/* Summary Card */}
      <div className="bg-transparent border border-[#D1602C] text-white rounded-3xl p-4 sm:p-6 lg:p-8 text-center shadow-2xl animate-slide-up">
        <h3 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">Investment Summary</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          <div className="bg-white/15 backdrop-blur-lg rounded-2xl p-4 sm:p-6 border border-white/20">
            <div className="text-white/90 text-sm sm:text-base font-medium mb-2">Total Invested</div>
            <div className="text-2xl sm:text-3xl lg:text-4xl font-bold break-words">{totalInvested.toFixed(4)} BNB</div>
          </div>
          <div className="bg-white/15 backdrop-blur-lg rounded-2xl p-4 sm:p-6 border border-white/20">
            <div className="text-white/90 text-sm sm:text-base font-medium mb-2">Tokens to Receive</div>
            <div className="text-2xl sm:text-3xl lg:text-4xl font-bold break-words">{totalTokens.toLocaleString()}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvestmentPanel;