import React, { useState } from 'react';
import { supabase } from '../supabaseClient';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Phone, User } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [city, setCity] = useState('Cameroon');
  const [age, setAge] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const cities = ['Cameroon', 'Buea', 'Limbe', 'Douala', 'Yaoundé', 'Bafoussam', 'Kribi'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (isLogin) {
      // Supabase login: find vendor by phone and password
      (async () => {
        const { data, error: queryError } = await supabase
          .from('vendors')
          .select('*')
          .eq('whatsapp_number', phone)
          .eq('password', password)
          .single();
        if (queryError || !data) {
          setError('Invalid phone or password.');
          return;
        }
        localStorage.setItem('auth', JSON.stringify({ userId: data.id, role: 'vendor', token: `vendor-${data.id}` }));
        onClose();
      })();
    } else {
      // Supabase sign up: validate age >= 18
      if (!name || !phone || !city || !age || !password) {
        setError('Please fill all fields.');
        return;
      }
      if (parseInt(age) < 18) {
        setError('You must be at least 18 years old to sign up.');
        return;
      }
      // Check if already exists
      (async () => {
  const { data: existing } = await supabase
          .from('vendors')
          .select('id')
          .eq('whatsapp_number', phone)
          .single();
        if (existing) {
          setError('Vendor with this phone already exists.');
          return;
        }
        // Create vendor
        const { error: insertError } = await supabase
          .from('vendors')
          .insert({
            full_name: name,
            age: parseInt(age),
            city,
            whatsapp_number: phone,
            bio: '',
            images: [],
            tier: 'Standard',
            coins: 0,
            views: 0,
            messages: 0,
            earnings: 0,
            active_promotions: 0,
            total_clients: 0,
            password,
          });
        if (insertError) {
          setError('Error creating account.');
          return;
        }
        alert('Account created successfully! Please log in.');
        setIsLogin(true);
      })();
    }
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
              <h2 className="text-xl font-bold text-gray-900">
                {isLogin ? 'Sign In' : 'Create Account'}
              </h2>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+237 6XX XXX XXX"
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B7285] focus:border-transparent"
                    required
                  />
                </div>
              </div>
              {!isLogin && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B7285] focus:border-transparent"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                    <select value={city} onChange={e => setCity(e.target.value)} className="w-full border rounded-lg px-3 py-2">
                      {cities.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Age</label>
                    <input type="number" min={18} value={age} onChange={e => setAge(e.target.value)} className="w-full border rounded-lg px-3 py-2" required />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                    <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full border rounded-lg px-3 py-2" required />
                  </div>
                </>
              )}
              {isLogin && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                  <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full border rounded-lg px-3 py-2" required />
                </div>
              )}
              {error && <div className="text-red-500 text-sm mb-2">{error}</div>}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-[#0B7285] hover:bg-[#0a6470] text-white font-semibold py-2 px-4 rounded-lg transition-colors"
              >
                {isLogin ? 'Sign In' : 'Create Account'}
              </motion.button>
            </form>

            <div className="mt-4 text-center">
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-[#0B7285] hover:underline text-sm"
              >
                {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};