import React, { useState } from 'react';

const PAYMENT_METHODS = [
  { label: 'BNB', value: 'bnb' },
  { label: 'USDT', value: 'usdt' },
  { label: 'SOL', value: 'sol' },
];

const TOKEN_PRICE = 0.025; // Example price per token in USD
const FEE_PERCENT = 1; // Example 1% fee

export default function PresalePortal() {
  const [wallet, setWallet] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('bnb');
  const [amount, setAmount] = useState('');
  const [tokens, setTokens] = useState('');
  const [mode, setMode] = useState('amount'); // 'amount' or 'tokens'

  // Calculate tokens or amount
  const handleAmountChange = (e) => {
    const value = e.target.value;
    setAmount(value);
    setMode('amount');
    if (value && !isNaN(value)) {
      setTokens((parseFloat(value) / TOKEN_PRICE).toFixed(2));
    } else {
      setTokens('');
    }
  };

  const handleTokensChange = (e) => {
    const value = e.target.value;
    setTokens(value);
    setMode('tokens');
    if (value && !isNaN(value)) {
      setAmount((parseFloat(value) * TOKEN_PRICE).toFixed(2));
    } else {
      setAmount('');
    }
  };

  // Calculate fee and total
  const fee = amount ? (parseFloat(amount) * FEE_PERCENT / 100).toFixed(4) : '0.00';
  const total = amount ? (parseFloat(amount) + parseFloat(fee)).toFixed(4) : '0.00';

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Integrate wallet and smart contract logic
    alert('Purchase submitted! (Integration coming soon)');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex flex-col items-center py-10 px-2">
      <div className="w-full max-w-2xl bg-gray-900 rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-white mb-2 text-center">AICC Presale Portal</h1>
        <p className="text-gray-400 text-center mb-6">Get ready to secure your position in AI computing infrastructure.</p>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-300 mb-1">Wallet Address</label>
            <input
              type="text"
              className="w-full rounded-lg px-4 py-2 bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Enter your wallet address"
              value={wallet}
              onChange={e => setWallet(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-gray-300 mb-1">Payment Method</label>
            <div className="flex gap-4">
              {PAYMENT_METHODS.map(method => (
                <button
                  type="button"
                  key={method.value}
                  className={`flex-1 px-4 py-2 rounded-lg border-2 transition-colors duration-200 ${paymentMethod === method.value ? 'bg-purple-600 border-purple-500 text-white' : 'bg-gray-800 border-gray-700 text-gray-300'}`}
                  onClick={() => setPaymentMethod(method.value)}
                >
                  {method.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-gray-300 mb-1">You Pay ({paymentMethod.toUpperCase()})</label>
              <input
                type="number"
                min="0"
                step="any"
                className="w-full rounded-lg px-4 py-2 bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Amount to pay"
                value={mode === 'amount' ? amount : ''}
                onChange={handleAmountChange}
              />
            </div>
            <div className="flex-1">
              <label className="block text-gray-300 mb-1">You Receive (AICC)</label>
              <input
                type="number"
                min="0"
                step="any"
                className="w-full rounded-lg px-4 py-2 bg-gray-800 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Tokens to receive"
                value={mode === 'tokens' ? tokens : ''}
                onChange={handleTokensChange}
              />
            </div>
          </div>
          <div className="flex justify-between text-gray-400 text-sm mt-2">
            <span>Token Price: ${TOKEN_PRICE} / AICC</span>
            <span>Fee: {fee} {paymentMethod.toUpperCase()}</span>
            <span>Total: {total} {paymentMethod.toUpperCase()}</span>
          </div>
          <button
            type="submit"
            className="w-full py-3 mt-4 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-lg shadow-lg hover:from-purple-700 hover:to-indigo-700 transition-colors duration-200"
          >
            Buy AICC
          </button>
        </form>
      </div>
      <div className="mt-8 text-center text-gray-400">
        <p>Presale widget will be active at launch. Stay updated for more info!</p>
      </div>
    </div>
  );
}
