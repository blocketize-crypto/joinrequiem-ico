import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

// Filter out browser extension console errors (optional - for cleaner console)
if (process.env.NODE_ENV === 'production') {
  const originalError = console.error;
  console.error = (...args) => {
    const message = args.join(' ');
    // Ignore Chrome extension disconnected port errors
    if (message.includes('disconnected port') || message.includes('chrome-extension://')) {
      return;
    }
    originalError.apply(console, args);
  };
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
