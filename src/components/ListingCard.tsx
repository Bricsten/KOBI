import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Listing } from '../data/mockListings';
import { supabase } from '../supabaseClient';
import { useEffect } from 'react';
import { ChatModal } from './ChatModal';
import { useTranslation } from 'react-i18next';
import { translateObjectFields } from '../services/translate';

interface ListingCardProps {
  listing: Listing;
}

export const ListingCard: React.FC<ListingCardProps> = ({ listing }) => {
  const navigate = useNavigate();
  const { i18n, t } = useTranslation();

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

  const [vendor, setVendor] = useState<any>(null);
  const [showChat, setShowChat] = useState(false);

  useEffect(() => {
    async function fetchVendor() {
      const { data, error } = await supabase
        .from('vendors')
        .select('*')
        .eq('id', listing.vendor_id)
        .single();
      if (!error && data) {
        const lang = i18n.language?.startsWith('fr') ? 'fr' : 'en';
        if (lang === 'fr') {
          const translated = await translateObjectFields(data, ['full_name','city','tier','bio'], 'en', 'fr');
          setVendor(translated);
        } else {
          setVendor(data);
        }
      }
    }
    fetchVendor();
  }, [listing.vendor_id, i18n.language]);

  if (!vendor) return null;

  return (
    <>
      <motion.div
        whileHover={{ scale: 1.02, y: -5, boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 10px 10px -5px rgb(0 0 0 / 0.04)" }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-900 rounded-lg shadow-md overflow-hidden cursor-pointer"
        onClick={() => navigate(`/listing/${listing.id}`)}
      >
        <div className="relative">
          <img
            src={listing.images[0]}
            alt={listing.title}
            className="w-full h-48 object-cover"
          />
          <div className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-semibold ${getTierColor(listing.tier)}`}>{listing.tier}</div>
          {listing.boosted_until && (
            <div className="absolute top-3 right-3 bg-[#FF6B6B] text-white px-2 py-1 rounded-full text-xs font-semibold">Featured</div>
          )}
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2 line-clamp-2">{listing.title}</h3>
          <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-300 mb-2">
            <div className="flex items-center gap-1"><MapPin size={14} /><span>{listing.city}</span></div>
            <span>{t('vendor')}: {vendor?.full_name} ({vendor?.age})</span>
            <div className="flex items-center gap-1"><Eye size={14} /><span>{listing.views}</span></div>
          </div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 px-2 py-1 rounded-full">{getCategoryLabel(listing.category)}</span>
            <span className="text-xs text-gray-500 dark:text-gray-400">{new Date(listing.posted_at).toLocaleDateString()}</span>
          </div>
          <div className="flex gap-2 mt-2">
            <button className="bg-green-600 text-white px-3 py-1 rounded" onClick={e => { e.stopPropagation(); setShowChat(true); }}>{t('chatInApp') || 'Chat in app'}</button>
            <a href={`https://wa.me/${vendor?.whatsapp_number}?text=${encodeURIComponent(`Hi — I saw your GDOLO listing titled '${listing.title}' and would like to know more.`)}`} target="_blank" rel="noopener" className="bg-blue-600 text-white px-3 py-1 rounded" onClick={e => e.stopPropagation()}>{t('whatsapp') || 'WhatsApp'}</a>
          </div>
        </div>
      </motion.div>
      {showChat && (
        <ChatModal isOpen={showChat} onClose={() => setShowChat(false)} listingId={listing.id} vendorId={vendor?.id || ''} />
      )}
    </>
  );
};