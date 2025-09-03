'use client';

import { useState } from 'react';
import { Sparkles, Loader2, CreditCard } from 'lucide-react';

interface BillingButtonProps {
  onClick: () => void;
  disabled?: boolean;
  loading?: boolean;
  amount: number;
  currency: string;
}

export function BillingButton({ onClick, disabled, loading, amount, currency }: BillingButtonProps) {
  const [showPayment, setShowPayment] = useState(false);

  const handlePayment = async () => {
    setShowPayment(true);
    // Simulate payment process
    setTimeout(() => {
      setShowPayment(false);
      onClick();
    }, 2000);
  };

  if (showPayment) {
    return (
      <div className="glass-card rounded-lg p-6 text-center">
        <div className="flex items-center justify-center space-x-2 mb-4">
          <CreditCard className="w-5 h-5 text-purple-400" />
          <span className="text-lg font-semibold">Processing Payment</span>
        </div>
        <div className="text-gray-300 mb-4">
          {amount} {currency} • Music Generation
        </div>
        <div className="flex items-center justify-center">
          <Loader2 className="w-5 h-5 animate-spin text-purple-400" />
        </div>
      </div>
    );
  }

  return (
    <button
      onClick={handlePayment}
      disabled={disabled || loading}
      className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-4 px-6 rounded-lg transition-all duration-200 flex items-center justify-center space-x-2"
    >
      {loading ? (
        <>
          <Loader2 className="w-5 h-5 animate-spin" />
          <span>Generating...</span>
        </>
      ) : (
        <>
          <Sparkles className="w-5 h-5" />
          <span>Generate Music • {amount} {currency}</span>
        </>
      )}
    </button>
  );
}
