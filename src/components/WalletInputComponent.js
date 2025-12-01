import React, { useState } from 'react';

const WalletInputComponent = ({ onWalletSubmit }) => {
  const [walletAddress, setWalletAddress] = useState('');
  const [isValid, setIsValid] = useState(null);
  const [validationMessage, setValidationMessage] = useState('');

  const validateEVMAddress = (address) => {
    // EVM address validation: starts with 0x and has 40 hex characters
    const evmRegex = /^0x[a-fA-F0-9]{40}$/;
    return evmRegex.test(address);
  };

  const handleInputChange = (e) => {
    const value = e.target.value;
    setWalletAddress(value);

    if (value === '') {
      setIsValid(null);
      setValidationMessage('');
      return;
    }

    if (validateEVMAddress(value)) {
      setIsValid(true);
      setValidationMessage('Valid EVM wallet address');
    } else {
      setIsValid(false);
      setValidationMessage('Invalid address format. Please enter a valid EVM address (0x...)');
    }
  };

  const handleSubmit = () => {
    if (isValid && walletAddress) {
      onWalletSubmit(walletAddress);
    }
  };

  const getInputStyles = () => {
    if (isValid === true) {
      return 'border-green-500 focus:border-green-500 focus:ring-green-100';
    } else if (isValid === false) {
      return 'border-red-500 focus:border-red-500 focus:ring-red-100';
    }
    return 'border-gray-200 focus:border-indigo-500 focus:ring-indigo-100';
  };

  return (
    <div className="flex flex-col gap-4 sm:gap-5 p-4 sm:p-6">
      <h3 className="text-white text-lg sm:text-xl font-semibold mb-3 sm:mb-4">Check your investment status</h3>
      
      <div className="relative">
        <input
          type="text"
          placeholder="Input your receiving wallet address"
          value={walletAddress}
          onChange={handleInputChange}
          className={`w-full px-4 sm:px-5 py-3 sm:py-4 border-2 rounded-xl text-sm sm:text-base font-mono text-white bg-white/10 backdrop-blur-md outline-none border-white/30 placeholder:text-white/50 transition-all duration-300 focus:border-white/50 focus:bg-white/15`}
        />
        
        {validationMessage && (
          <div className={`mt-2 text-xs sm:text-sm font-medium flex items-center gap-2 ${
            isValid ? 'text-green-600' : 'text-red-600'
          }`}>
            <span className="text-sm sm:text-base">
              {isValid ? '✓' : '⚠'}
            </span>
            <span className="break-words">{validationMessage}</span>
          </div>
        )}
      </div>

      <button
        onClick={handleSubmit}
        disabled={!isValid || !walletAddress}
        className="gradient-button mt-2 text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-3"
      >
        Check Investment Status
      </button>
    </div>
  );
};

export default WalletInputComponent;