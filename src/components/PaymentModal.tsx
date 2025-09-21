import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import { mockTransactions } from '../data/mockTransactions';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone, CreditCard } from 'lucide-react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  listingId: string | null;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, listingId }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [days, setDays] = useState(3);
  const promotionAmount = days * 3; // $3 per day

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    const auth = localStorage.getItem('auth');
    if (!auth) {
      alert('You must be logged in as a vendor.');
      setIsProcessing(false);
      onClose();
      return;
    }
    const { userId } = JSON.parse(auth);
    // Fetch vendor from Supabase
    const { data: vendor, error: vendorError } = await supabase
      .from('vendors')
      .select('*')
      .eq('id', userId)
      .single();
    if (vendorError || !vendor) {
      alert('Vendor not found.');
      setIsProcessing(false);
      onClose();
      return;
    }
    // Visibility purchase
    if (vendor.coins < promotionAmount) {
      alert('Insufficient coins. Please top up your wallet.');
      setIsProcessing(false);
      onClose();
      return;
    }
    // Update vendor coins in Supabase
    await supabase
      .from('vendors')
      .update({ coins: vendor.coins - promotionAmount })
      .eq('id', vendor.id);
    // Boost listing in Supabase
    if (listingId) {
      const now = new Date();
      const boosted_until = new Date(now.getTime() + days * 24 * 60 * 60 * 1000).toISOString();
      await supabase
        .from('listings')
        .update({ boosted_until })
        .eq('id', listingId);
    }
    // Create transaction (mock, should be in Supabase in future)
    mockTransactions.push({
      id: `txn-${mockTransactions.length + 1}`,
      vendor_id: vendor.id,
      amount: promotionAmount,
      currency: 'USD',
      payment_txn_id: `mock-txn-${Date.now()}`,
      paid_at: new Date().toISOString(),
      type: 'visibility',
      details: `Boosted listing ${listingId} for ${days} days`,
    });
    localStorage.setItem('mockTransactions', JSON.stringify(mockTransactions));
    setIsProcessing(false);
    alert('Visibility purchased! Your listing is now boosted.');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-gray-900">Promote Listing</h2>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={24} />
              </button>
            </div>

            <div className="mb-6">
              <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-lg p-4 mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <CreditCard size={18} />
                  <span className="font-semibold">Visibility Promotion</span>
                </div>
                <p className="text-sm opacity-90">
                  Feature your listing at the top of search results. $3/day, minimum 3 days.
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <label className="text-sm">Days:</label>
                  <input type="number" min={3} value={days} onChange={e => setDays(Math.max(3, Number(e.target.value)))} className="border rounded px-2 py-1 w-16" />
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Promotion fee:</span>
                  <span className="text-2xl font-bold text-gray-900">${promotionAmount} USD</span>
                </div>
              </div>
            </div>
            <form onSubmit={handlePayment} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Mobile Money Number
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="+237 6XX XXX XXX"
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B7285] focus:border-transparent"
                    required
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  You will receive a MOMO payment prompt on this number
                </p>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isProcessing}
                className="w-full bg-[#FF6B6B] hover:bg-[#ff5252] text-white font-semibold py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isProcessing ? 'Processing...' : `Start Payment - ${promotionAmount.toLocaleString()} CFA`}
              </motion.button>
            </form>

            <div className="mt-4 text-center">
              <p className="text-xs text-gray-500">
                Secure payment powered by Mobile Money
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};