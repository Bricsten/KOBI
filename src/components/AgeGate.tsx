import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface AgeGateProps {
  onAccept: () => void;
}

export const AgeGate: React.FC<AgeGateProps> = ({ onAccept }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const ageGateAccepted = localStorage.getItem('ageGateAccepted');
    if (ageGateAccepted !== 'true') {
      setIsVisible(true);
    } else {
      onAccept();
    }
  }, [onAccept]);

  const handleAccept = () => {
    localStorage.setItem('ageGateAccepted', 'true');
    setIsVisible(false);
    onAccept();
  };

  const handleLeave = () => {
    window.location.href = 'https://www.google.com';
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-75 backdrop-blur-sm"
          style={{ backdropFilter: 'blur(8px)' }}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="bg-white rounded-lg shadow-2xl p-8 m-4 max-w-md w-full text-center"
          >
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                Must be 18+ to enter
              </h1>
              <p className="text-gray-600">
                This site contains adult content and is intended for users 18 years or older.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAccept}
                className="flex-1 bg-[#0B7285] hover:bg-[#0a6470] text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                I'm 18+ — Proceed
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleLeave}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                Leave
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};