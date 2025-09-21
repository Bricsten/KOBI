import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPin, Eye, Calendar, MessageCircle, MessageSquare } from 'lucide-react';
import { mockListings } from '../data/mockListings';
import { supabase } from '../supabaseClient';
import { ChatModal } from './ChatModal';

export const ListingDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const listing = mockListings.find(l => l.id === id);
  const [vendor, setVendor] = useState<any>(null);
  React.useEffect(() => {
    if (listing && listing.vendor_id) {
      async function fetchVendor() {
        const { data, error } = await supabase
          .from('vendors')
          .select('*')
          .eq('id', listing.vendor_id)
          .single();
        if (!error) setVendor(data);
      }
      fetchVendor();
    }
  }, [listing]);
  const [showChat, setShowChat] = useState(false);

  if (!listing) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Listing not found</h1>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/')}
            className="text-[#0B7285] hover:underline"
          >
            Return to listings
          </motion.button>
        </div>
      </div>
    );
  }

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

  const getCategoryLabel = (category: string) => {
    const labels: Record<string, string> = {
      'meetings-escorts': 'Meetings & Escorts',
      'massages': 'Massages',
      'adult-products': 'Adult Products',
      'hot-encounters': 'Hot Encounters'
    };
    return labels[category] || category;
  };

  const handleWhatsAppMessage = () => {
    if (listing && listing.whatsapp_number) {
      const message = `Hi — I saw your GDOLO listing titled '${listing.title}' and would like to know more.`;
      const whatsappUrl = `https://wa.me/${listing.whatsapp_number.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => navigate('/')}
        className="flex items-center gap-2 text-[#0B7285] hover:underline mb-6"
      >
        <ArrowLeft size={16} />
        Back to listings
      </motion.button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Image Gallery */}
        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="aspect-square rounded-lg overflow-hidden"
          >
            <img
              src={listing.images[currentImageIndex]}
              alt={listing.title}
              className="w-full h-full object-cover"
            />
          </motion.div>
          
          {listing.images.length > 1 && (
            <div className="flex gap-2">
              {listing.images.map((image, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`aspect-square w-16 rounded-lg overflow-hidden border-2 ${
                    index === currentImageIndex ? 'border-[#0B7285]' : 'border-transparent'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${listing.title} ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </motion.button>
              ))}
            </div>
          )}
        </div>

        {/* Listing Info */}
        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className={`px-3 py-1 rounded-full text-sm font-semibold ${getTierColor(listing.tier)}`}>
                {listing.tier}
              </div>
              {listing.boosted_until && (
                <div className="bg-[#FF6B6B] text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Featured
                </div>
              )}
            </div>
            
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {listing.title}
            </h1>
            
            <div className="flex flex-wrap items-center gap-4 text-gray-600 mb-4">
              <div className="flex items-center gap-1">
                <MapPin size={16} />
                <span>{listing.city}</span>
              </div>
              <span>Age {listing.age ?? vendor?.age ?? ''}</span>
              <div className="flex items-center gap-1">
                <Eye size={16} />
                <span>{listing.views} views</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar size={16} />
                <span>{listing.posted_at ? new Date(listing.posted_at).toLocaleDateString() : ''}</span>
              </div>
            </div>
            
            <div className="text-sm bg-gray-100 text-gray-700 px-3 py-1 rounded-full inline-block">
              {getCategoryLabel(listing.category)}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">Description</h2>
            <p className="text-gray-700 leading-relaxed">{listing.description}</p>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-center gap-2 bg-[#0B7285] hover:bg-[#0a6470] text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              onClick={() => setShowChat(true)}
            >
              <MessageCircle size={18} />
              Chat in app
            </motion.button>
            
            {listing && listing.whatsapp_number && (
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleWhatsAppMessage}
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#22c55e] text-white font-semibold py-3 px-6 rounded-lg transition-colors"
              >
                <MessageSquare size={18} />
                Message on WhatsApp
              </motion.button>
            )}
          </div>

          {/* Payment Badge */}
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-2">Payment Information</h3>
            <div className="flex items-center justify-between">
              <span className="text-gray-600">Tier: {listing.tier}</span>
              {listing.boosted_until && (
                <span className="text-sm text-[#FF6B6B] font-medium">
                  Featured until {new Date(listing.boosted_until).toLocaleDateString()}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
      {showChat && listing && (
        <ChatModal isOpen={showChat} onClose={() => setShowChat(false)} listingId={listing?.id ?? ''} />
      )}
    </div>
  );
};