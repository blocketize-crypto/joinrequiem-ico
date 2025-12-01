import React from 'react';
import styled from 'styled-components';

const SelectionContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const WalletOption = styled.div`
  background: ${props => props.selected ? '#e3f2fd' : '#f8f9fa'};
  border: 2px solid ${props => props.selected ? '#2196f3' : '#e9ecef'};
  border-radius: 12px;
  padding: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;

  &:hover {
    border-color: #2196f3;
    background: #e3f2fd;
    transform: translateY(-1px);
  }
`;

const WalletInfo = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const WalletDetails = styled.div`
  flex: 1;
`;

const WalletLabel = styled.h4`
  color: #333;
  margin-bottom: 5px;
  font-size: 1.1rem;
`;

const WalletAddress = styled.p`
  font-family: 'Courier New', monospace;
  font-size: 0.85rem;
  color: #666;
  word-break: break-all;
`;

const SelectionIndicator = styled.div`
  width: 20px;
  height: 20px;
  border-radius: 50%;
  border: 2px solid ${props => props.selected ? '#2196f3' : '#ccc'};
  background: ${props => props.selected ? '#2196f3' : 'transparent'};
  position: relative;
  transition: all 0.3s ease;

  &::after {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: white;
    opacity: ${props => props.selected ? 1 : 0};
    transition: opacity 0.3s ease;
  }
`;

const NoSelectionMessage = styled.div`
  text-align: center;
  color: #666;
  font-style: italic;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 12px;
  border: 2px dashed #dee2e6;
`;

const SelectedWalletInfo = styled.div`
  background: #e8f5e8;
  border: 2px solid #4caf50;
  border-radius: 12px;
  padding: 20px;
  margin-top: 20px;
`;

const SelectedTitle = styled.h3`
  color: #2e7d32;
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  gap: 10px;
`;

const CheckIcon = styled.span`
  color: #4caf50;
  font-size: 1.2rem;
`;

const WalletSelection = ({ walletAddresses, selectedWallet, onSelectWallet }) => {
  const handleWalletSelect = (address) => {
    onSelectWallet(address);
  };

  return (
    <SelectionContainer>
      <h3 style={{ color: '#333', marginBottom: '15px' }}>
        Choose the wallet you used for investment:
      </h3>
      
      {walletAddresses.map((address, index) => (
        <WalletOption
          key={address}
          selected={selectedWallet === address}
          onClick={() => handleWalletSelect(address)}
        >
          <WalletInfo>
            <WalletDetails>
              <WalletLabel>Wallet {index + 1}</WalletLabel>
              <WalletAddress>{address}</WalletAddress>
            </WalletDetails>
            <SelectionIndicator selected={selectedWallet === address} />
          </WalletInfo>
        </WalletOption>
      ))}

      {selectedWallet && (
        <SelectedWalletInfo>
          <SelectedTitle>
            <CheckIcon>✓</CheckIcon>
            Selected Wallet
          </SelectedTitle>
          <WalletAddress style={{ color: '#2e7d32', fontWeight: 'bold' }}>
            {selectedWallet}
          </WalletAddress>
        </SelectedWalletInfo>
      )}

      {!selectedWallet && (
        <NoSelectionMessage>
          Please select the wallet address you used for your investment
        </NoSelectionMessage>
      )}
    </SelectionContainer>
  );
};

export default WalletSelection;
