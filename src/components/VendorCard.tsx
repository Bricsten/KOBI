import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface VendorCardProps {
  vendor: {
    id: string;
    full_name: string;
    bio: string;
    city: string;
    tier: string;
    images: string[];
    age: number;
    whatsapp_number: string;
  };
}

export const VendorCard: React.FC<VendorCardProps> = ({ vendor }) => {
  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'Premium':
        return 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white';
      case 'Standard':
        return 'bg-blue-500 text-white';
      case 'Moderate':
        return 'bg-gray-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const navigate = useNavigate();
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -5, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 10px 10px -5px rgb(0 0 0 / 0.04)" }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer"
      onClick={() => navigate(`/vendor/${vendor.id}`)}
    >
      <div className="relative">
        <img
          src={vendor.images[0] || 'https://randomuser.me/api/portraits/lego/1.jpg'}
          alt={vendor.full_name}
          className="w-full h-48 object-cover"
        />
        <div className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-semibold ${getTierColor(vendor.tier)}`}>{vendor.tier}</div>
      </div>
      <div className="p-4">
        <div className="flex items-center gap-2 mb-2">
          <span className="font-bold text-lg text-gray-900">{vendor.full_name}</span>
          <span className="text-xs text-gray-500">{vendor.age} yrs</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
          <MapPin size={16} />
          <span>{vendor.city}</span>
        </div>
        <p className="text-gray-700 text-sm mb-2 line-clamp-2">{vendor.bio}</p>
        <div className="text-xs text-gray-500">WhatsApp: {vendor.whatsapp_number}</div>
      </div>
    </motion.div>
  );
};
