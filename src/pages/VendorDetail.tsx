import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../supabaseClient';
import { motion } from 'framer-motion';
import { MapPin, MessageCircle, Phone, Tag } from 'lucide-react';
import { ChatModal } from '../components/ChatModal';
import { useTranslation } from 'react-i18next';
import { translateObjectFields } from '../services/translate';

export const VendorDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [vendor, setVendor] = useState<any>(null);
  const [showChat, setShowChat] = useState(false);
  const { i18n, t } = useTranslation();

  useEffect(() => {
    async function fetchVendor() {
      const { data, error } = await supabase
        .from('vendors')
        .select('*')
        .eq('id', id)
        .single();
      if (!error && data) {
        // Translate dynamic text fields when current language is French
        const lang = i18n.language?.startsWith('fr') ? 'fr' : 'en';
        if (lang === 'fr') {
          const translated = await translateObjectFields(data, ['full_name', 'bio', 'description', 'city', 'category', 'tier'], 'en', 'fr');
          setVendor(translated);
        } else {
          setVendor(data);
        }
      }
    }
    fetchVendor();
  }, [id, i18n.language]);

  if (!vendor) return <div className="text-center py-12 text-gray-500">Vendor not found.</div>;
  const brand = '#0B7285';
  return (
    <div className="max-w-5xl mx-auto px-4 py-10 bg-gray-50 dark:bg-gray-950 min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col gap-10"
      >
        {/* Profile header */}
        <div className="flex flex-col items-center text-center">
          <div className="relative mb-4">
            <img
              src={vendor.images[0] || 'https://randomuser.me/api/portraits/lego/1.jpg'}
              alt={vendor.full_name}
              className="w-40 h-40 object-cover rounded-full border-4 shadow-md"
              style={{ borderColor: brand }}
            />
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-semibold text-white shadow"
              style={{ backgroundColor: brand }}
            >{vendor.tier}</div>
          </div>
          <h2 className="font-bold text-2xl text-gray-900 mb-1">{vendor.full_name}</h2>
          <div className="flex items-center justify-center gap-3 text-sm text-gray-600">
            <span>{vendor.age} yrs</span>
            <span className="w-1 h-1 rounded-full bg-gray-300" />
            <span className="inline-flex items-center gap-1"><MapPin size={16} /> {vendor.city}</span>
            {vendor.category && (
              <>
                <span className="w-1 h-1 rounded-full bg-gray-300" />
                <span className="inline-flex items-center gap-1"><Tag size={14} /> {vendor.category}</span>
              </>
            )}
          </div>
          {vendor.bio && (
            <p className="mt-3 max-w-2xl text-gray-600">{vendor.bio}</p>
          )}
          <div className="mt-5 flex gap-3">
            <a
              href={`https://wa.me/${vendor.whatsapp_number.replace('+', '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600 shadow-sm"
            >
              <Phone size={18} /> WhatsApp
            </a>
            <button
              className="flex items-center gap-2 text-white px-4 py-2 rounded-md shadow-sm hover:opacity-90"
              style={{ backgroundColor: brand }}
              onClick={() => setShowChat(true)}
            >
              <MessageCircle size={18} /> Chat
            </button>
          </div>
        </div>

        {/* Gallery section */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">{t('gallery') || 'Gallery'}</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {vendor.images.map((img: string, idx: number) => (
              <img
                key={idx}
                src={img}
                alt={`Gallery ${idx}`}
                className="w-full h-40 object-cover rounded-lg shadow-sm bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800"
              />
            ))}
          </div>
        </div>

        {/* Bio & details section */}
        <div className="bg-white dark:bg-gray-900 rounded-xl shadow-sm p-8 border border-gray-200 dark:border-gray-800">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">{t('bioDetails') || 'Bio & Details'}</h3>
          <p className="text-gray-700 dark:text-gray-300 mb-4">{vendor.description || vendor.bio}</p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-gray-600 dark:text-gray-300">
            <span><strong className="text-gray-900 dark:text-gray-100">{t('location') || 'Location'}:</strong> {vendor.city}</span>
            <span><strong className="text-gray-900 dark:text-gray-100">{t('age') || 'Age'}:</strong> {vendor.age} yrs</span>
            {vendor.category && <span><strong className="text-gray-900 dark:text-gray-100">{t('category') || 'Category'}:</strong> {vendor.category}</span>}
            <span><strong className="text-gray-900 dark:text-gray-100">{t('tier') || 'Tier'}:</strong> {vendor.tier}</span>
            <span><strong className="text-gray-900 dark:text-gray-100">WhatsApp:</strong> {vendor.whatsapp_number}</span>
          </div>
        </div>

        {/* Chat modal */}
        <ChatModal isOpen={showChat} onClose={() => setShowChat(false)} listingId={vendor.id} vendorId={vendor.id} />
      </motion.div>
    </div>
  );
};
