export interface User {
  id: string;
  phone: string;
  name: string;
  email?: string;
  created_at: string;
  is_vendor: boolean;
}

export interface Listing {
  id: string;
  vendor_id: string;
  title: string;
  description: string;
  category: 'meetings-escorts' | 'massages' | 'adult-products' | 'hot-encounters';
  city: string;
  age: number;
  tier: 'Premium' | 'Standard' | 'Moderate';
  images: string[];
  price?: number;
  phone?: string;
  whatsapp_number: string;
  created_at: string;
  views: number;
  is_active: boolean;
  promoted_until?: string;
}

export interface Transaction {
  id: string;
  vendor_id: string;
  listing_id: string;
  amount: number;
  tier: string;
  payment_method: 'momo';
  status: 'completed' | 'pending' | 'failed';
  created_at: string;
}

export interface Message {
  id: string;
  listing_id: string;
  sender_name: string;
  content: string;
  created_at: string;
}

// Expanded mock data with 30 vendors
export const mockUsers: User[] = [
  { id: '1', phone: '+237670000001', name: 'Marie Belle', email: 'marie@example.com', created_at: '2024-01-15T10:00:00Z', is_vendor: true },
  { id: '2', phone: '+237670000002', name: 'Sarah Divine', created_at: '2024-01-20T15:30:00Z', is_vendor: true },
  { id: '3', phone: '+237670000003', name: 'Grace Wellness', created_at: '2024-02-01T09:15:00Z', is_vendor: true },
  { id: '4', phone: '+237670000004', name: 'Amina Luxury', created_at: '2024-01-25T14:20:00Z', is_vendor: true },
  { id: '5', phone: '+237670000005', name: 'Fatima Spa', created_at: '2024-02-05T11:45:00Z', is_vendor: true },
  { id: '6', phone: '+237670000006', name: 'Celine Elite', created_at: '2024-01-30T16:30:00Z', is_vendor: true },
  { id: '7', phone: '+237670000007', name: 'Nadia Premium', created_at: '2024-02-10T13:15:00Z', is_vendor: true },
  { id: '8', phone: '+237670000008', name: 'Vanessa Touch', created_at: '2024-01-18T12:00:00Z', is_vendor: true },
  { id: '9', phone: '+237670000009', name: 'Stephanie Bliss', created_at: '2024-02-15T17:45:00Z', is_vendor: true },
  { id: '10', phone: '+237670000010', name: 'Michelle Comfort', created_at: '2024-01-22T10:30:00Z', is_vendor: true },
  { id: '11', phone: '+237670000011', name: 'Priscilla Zen', created_at: '2024-02-08T15:20:00Z', is_vendor: true },
  { id: '12', phone: '+237670000012', name: 'Joelle Passion', created_at: '2024-01-28T09:45:00Z', is_vendor: true },
  { id: '13', phone: '+237670000013', name: 'Claudine Relax', created_at: '2024-02-12T14:10:00Z', is_vendor: true },
  { id: '14', phone: '+237670000014', name: 'Sandrine Delight', created_at: '2024-01-16T11:25:00Z', is_vendor: true },
  { id: '15', phone: '+237670000015', name: 'Brigitte Serenity', created_at: '2024-02-18T16:50:00Z', is_vendor: true },
  { id: '16', phone: '+237670000016', name: 'Nadege Pleasure', created_at: '2024-01-24T13:35:00Z', is_vendor: true },
  { id: '17', phone: '+237670000017', name: 'Arlette Harmony', created_at: '2024-02-06T10:15:00Z', is_vendor: true },
  { id: '18', phone: '+237670000018', name: 'Solange Euphoria', created_at: '2024-01-31T15:40:00Z', is_vendor: true },
  { id: '19', phone: '+237670000019', name: 'Bernadette Oasis', created_at: '2024-02-14T12:55:00Z', is_vendor: true },
  { id: '20', phone: '+237670000020', name: 'Christelle Paradise', created_at: '2024-01-19T17:20:00Z', is_vendor: true },
  { id: '21', phone: '+237670000021', name: 'Aurelie Bliss', created_at: '2024-02-09T14:30:00Z', is_vendor: true },
  { id: '22', phone: '+237670000022', name: 'Sylvie Tranquil', created_at: '2024-01-27T11:10:00Z', is_vendor: true },
  { id: '23', phone: '+237670000023', name: 'Martine Essence', created_at: '2024-02-16T16:25:00Z', is_vendor: true },
  { id: '24', phone: '+237670000024', name: 'Georgette Luxe', created_at: '2024-01-21T13:45:00Z', is_vendor: true },
  { id: '25', phone: '+237670000025', name: 'Henriette Divine', created_at: '2024-02-11T10:05:00Z', is_vendor: true },
  { id: '26', phone: '+237670000026', name: 'Pascaline Elite', created_at: '2024-01-29T15:15:00Z', is_vendor: true },
  { id: '27', phone: '+237670000027', name: 'Rosine Premium', created_at: '2024-02-07T12:40:00Z', is_vendor: true },
  { id: '28', phone: '+237670000028', name: 'Viviane Comfort', created_at: '2024-01-23T09:55:00Z', is_vendor: true },
  { id: '29', phone: '+237670000029', name: 'Delphine Seduction', created_at: '2024-02-13T17:10:00Z', is_vendor: true },
  { id: '30', phone: '+237670000030', name: 'Francine Allure', created_at: '2024-01-26T14:25:00Z', is_vendor: true }
];

export const mockListings: Listing[] = [
  {
    id: '1', vendor_id: '1', title: 'Premium Companion Services - Discreet & Professional',
    description: 'Offering professional companionship services for gentlemen who appreciate quality time with sophisticated company.',
    category: 'meetings-escorts', city: 'Douala', age: 25, tier: 'Premium',
    images: ['https://images.pexels.com/photos/1391498/pexels-photo-1391498.jpeg'],
    whatsapp_number: '+237670000001', created_at: '2024-01-15T10:00:00Z', views: 245, is_active: true,
    promoted_until: '2024-02-15T23:59:59Z'
  },
  {
    id: '2', vendor_id: '2', title: 'Relaxing Full Body Massage - Therapeutic & Sensual',
    description: 'Professional massage therapy combining relaxation techniques with sensual elements. Clean, private studio environment.',
    category: 'massages', city: 'Yaoundé', age: 28, tier: 'Standard',
    images: ['https://images.pexels.com/photos/3865911/pexels-photo-3865911.jpeg'],
    whatsapp_number: '+237670000002', created_at: '2024-01-20T15:30:00Z', views: 189, is_active: true
  },
  {
    id: '3', vendor_id: '3', title: 'Premium Adult Toys & Accessories',
    description: 'High-quality adult products and accessories. Discreet packaging and delivery available across Cameroon.',
    category: 'adult-products', city: 'Buea', age: 30, tier: 'Moderate',
    images: ['https://images.pexels.com/photos/5240543/pexels-photo-5240543.jpeg'],
    whatsapp_number: '+237670000003', created_at: '2024-02-01T09:15:00Z', views: 156, is_active: true
  },
  {
    id: '4', vendor_id: '4', title: 'Intimate Encounters - Passionate & Unforgettable',
    description: 'Looking to create memorable intimate experiences with respectful individuals. Clean, safe environment guaranteed.',
    category: 'hot-encounters', city: 'Limbe', age: 24, tier: 'Premium',
    images: ['https://images.pexels.com/photos/1382734/pexels-photo-1382734.jpeg'],
    whatsapp_number: '+237670000004', created_at: '2024-01-18T14:20:00Z', views: 312, is_active: true,
    promoted_until: '2024-02-18T23:59:59Z'
  },
  {
    id: '5', vendor_id: '5', title: 'Couples Massage - Tandem Relaxation Experience',
    description: 'Specialized couples massage sessions designed to enhance intimacy and connection. Private couples studio available.',
    category: 'massages', city: 'Bafoussam', age: 29, tier: 'Standard',
    images: ['https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg'],
    whatsapp_number: '+237670000005', created_at: '2024-01-25T11:45:00Z', views: 98, is_active: true
  },
  {
    id: '6', vendor_id: '6', title: 'VIP Escort Services - Elite Companionship',
    description: 'Exclusive VIP escort services for discerning clients. Available for high-end events, business functions, and private occasions.',
    category: 'meetings-escorts', city: 'Kribi', age: 26, tier: 'Premium',
    images: ['https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg'],
    whatsapp_number: '+237670000006', created_at: '2024-02-05T16:30:00Z', views: 421, is_active: true,
    promoted_until: '2024-03-05T23:59:59Z'
  },
  {
    id: '7', vendor_id: '7', title: 'Luxury Adult Entertainment Products',
    description: 'Premium selection of adult entertainment items and accessories. Confidential service with nationwide delivery.',
    category: 'adult-products', city: 'Douala', age: 32, tier: 'Premium',
    images: ['https://images.pexels.com/photos/5240543/pexels-photo-5240543.jpeg'],
    whatsapp_number: '+237670000007', created_at: '2024-02-10T13:15:00Z', views: 203, is_active: true
  },
  {
    id: '8', vendor_id: '8', title: 'Sensual Touch Therapy - Healing & Pleasure',
    description: 'Combining therapeutic massage with sensual touch for ultimate relaxation and pleasure. Professional and discreet.',
    category: 'massages', city: 'Yaoundé', age: 27, tier: 'Moderate',
    images: ['https://images.pexels.com/photos/3865911/pexels-photo-3865911.jpeg'],
    whatsapp_number: '+237670000008', created_at: '2024-01-18T12:00:00Z', views: 167, is_active: true
  },
  {
    id: '9', vendor_id: '9', title: 'Passionate Encounters - Intimate Connections',
    description: 'Creating meaningful intimate connections with like-minded individuals. Safe, clean, and respectful environment.',
    category: 'hot-encounters', city: 'Buea', age: 23, tier: 'Standard',
    images: ['https://images.pexels.com/photos/1382734/pexels-photo-1382734.jpeg'],
    whatsapp_number: '+237670000009', created_at: '2024-02-15T17:45:00Z', views: 289, is_active: true
  },
  {
    id: '10', vendor_id: '10', title: 'Elite Companion Services - Sophisticated Company',
    description: 'High-class companionship for business events, social gatherings, and private meetings. Educated and elegant.',
    category: 'meetings-escorts', city: 'Limbe', age: 26, tier: 'Premium',
    images: ['https://images.pexels.com/photos/1391498/pexels-photo-1391498.jpeg'],
    whatsapp_number: '+237670000010', created_at: '2024-01-22T10:30:00Z', views: 334, is_active: true
  },
  {
    id: '11', vendor_id: '11', title: 'Zen Massage Studio - Deep Relaxation',
    description: 'Traditional and modern massage techniques in a peaceful, zen-like environment. Full body treatments available.',
    category: 'massages', city: 'Bafoussam', age: 31, tier: 'Moderate',
    images: ['https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg'],
    whatsapp_number: '+237670000011', created_at: '2024-02-08T15:20:00Z', views: 145, is_active: true
  },
  {
    id: '12', vendor_id: '12', title: 'Passionate Nights - Unforgettable Experiences',
    description: 'Creating unforgettable passionate experiences for discerning individuals. Privacy and satisfaction guaranteed.',
    category: 'hot-encounters', city: 'Kribi', age: 25, tier: 'Standard',
    images: ['https://images.pexels.com/photos/1382734/pexels-photo-1382734.jpeg'],
    whatsapp_number: '+237670000012', created_at: '2024-01-28T09:45:00Z', views: 278, is_active: true
  },
  {
    id: '13', vendor_id: '13', title: 'Relaxation Paradise - Therapeutic Massage',
    description: 'Professional therapeutic massage services in a luxurious setting. Specializing in stress relief and muscle tension.',
    category: 'massages', city: 'Douala', age: 29, tier: 'Standard',
    images: ['https://images.pexels.com/photos/3865911/pexels-photo-3865911.jpeg'],
    whatsapp_number: '+237670000013', created_at: '2024-02-12T14:10:00Z', views: 192, is_active: true
  },
  {
    id: '14', vendor_id: '14', title: 'Delightful Companionship - Social & Private',
    description: 'Charming companionship for various occasions. From dinner dates to private meetings, always professional and engaging.',
    category: 'meetings-escorts', city: 'Yaoundé', age: 24, tier: 'Moderate',
    images: ['https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg'],
    whatsapp_number: '+237670000014', created_at: '2024-01-16T11:25:00Z', views: 256, is_active: true
  },
  {
    id: '15', vendor_id: '15', title: 'Serenity Adult Boutique - Premium Products',
    description: 'Curated selection of premium adult products and wellness items. Discreet shopping experience with expert guidance.',
    category: 'adult-products', city: 'Buea', age: 33, tier: 'Premium',
    images: ['https://images.pexels.com/photos/5240543/pexels-photo-5240543.jpeg'],
    whatsapp_number: '+237670000015', created_at: '2024-02-18T16:50:00Z', views: 178, is_active: true
  },
  {
    id: '16', vendor_id: '16', title: 'Pleasure & Intimacy - Personal Connections',
    description: 'Focused on creating genuine intimate connections and pleasurable experiences. Respectful and understanding approach.',
    category: 'hot-encounters', city: 'Limbe', age: 26, tier: 'Moderate',
    images: ['https://images.pexels.com/photos/1382734/pexels-photo-1382734.jpeg'],
    whatsapp_number: '+237670000016', created_at: '2024-01-24T13:35:00Z', views: 301, is_active: true
  },
  {
    id: '17', vendor_id: '17', title: 'Harmony Massage Therapy - Holistic Healing',
    description: 'Holistic massage therapy combining traditional techniques with modern wellness practices. Mind, body, and spirit healing.',
    category: 'massages', city: 'Bafoussam', age: 30, tier: 'Standard',
    images: ['https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg'],
    whatsapp_number: '+237670000017', created_at: '2024-02-06T10:15:00Z', views: 134, is_active: true
  },
  {
    id: '18', vendor_id: '18', title: 'Euphoria Escort Services - Premium Experience',
    description: 'Premium escort services for the most discerning clientele. Sophisticated, educated, and stunningly beautiful companions.',
    category: 'meetings-escorts', city: 'Kribi', age: 27, tier: 'Premium',
    images: ['https://images.pexels.com/photos/1391498/pexels-photo-1391498.jpeg'],
    whatsapp_number: '+237670000018', created_at: '2024-01-31T15:40:00Z', views: 389, is_active: true,
    promoted_until: '2024-02-28T23:59:59Z'
  },
  {
    id: '19', vendor_id: '19', title: 'Oasis Wellness - Therapeutic Touch',
    description: 'Wellness-focused massage therapy in a tranquil oasis setting. Specializing in relaxation and therapeutic treatments.',
    category: 'massages', city: 'Douala', age: 28, tier: 'Moderate',
    images: ['https://images.pexels.com/photos/3865911/pexels-photo-3865911.jpeg'],
    whatsapp_number: '+237670000019', created_at: '2024-02-14T12:55:00Z', views: 156, is_active: true
  },
  {
    id: '20', vendor_id: '20', title: 'Paradise Encounters - Intimate Moments',
    description: 'Creating paradise-like intimate moments for those seeking genuine connection and pleasure. Safe and discreet.',
    category: 'hot-encounters', city: 'Yaoundé', age: 25, tier: 'Standard',
    images: ['https://images.pexels.com/photos/1382734/pexels-photo-1382734.jpeg'],
    whatsapp_number: '+237670000020', created_at: '2024-01-19T17:20:00Z', views: 267, is_active: true
  },
  {
    id: '21', vendor_id: '21', title: 'Bliss Adult Emporium - Quality Products',
    description: 'Wide selection of quality adult products and accessories. Professional consultation and discreet delivery services.',
    category: 'adult-products', city: 'Buea', age: 29, tier: 'Standard',
    images: ['https://images.pexels.com/photos/5240543/pexels-photo-5240543.jpeg'],
    whatsapp_number: '+237670000021', created_at: '2024-02-09T14:30:00Z', views: 198, is_active: true
  },
  {
    id: '22', vendor_id: '22', title: 'Tranquil Touch - Healing Massage',
    description: 'Healing-focused massage therapy in a tranquil environment. Specializing in pain relief and stress reduction.',
    category: 'massages', city: 'Limbe', age: 32, tier: 'Moderate',
    images: ['https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg'],
    whatsapp_number: '+237670000022', created_at: '2024-01-27T11:10:00Z', views: 123, is_active: true
  },
  {
    id: '23', vendor_id: '23', title: 'Essence Companionship - Refined Services',
    description: 'Refined companionship services for gentlemen who appreciate the finer things in life. Cultured and sophisticated.',
    category: 'meetings-escorts', city: 'Bafoussam', age: 26, tier: 'Premium',
    images: ['https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg'],
    whatsapp_number: '+237670000023', created_at: '2024-02-16T16:25:00Z', views: 345, is_active: true
  },
  {
    id: '24', vendor_id: '24', title: 'Luxe Intimate Experiences - Premium Encounters',
    description: 'Luxury intimate experiences for those who demand the very best. Exclusive, private, and unforgettable.',
    category: 'hot-encounters', city: 'Kribi', age: 24, tier: 'Premium',
    images: ['https://images.pexels.com/photos/1382734/pexels-photo-1382734.jpeg'],
    whatsapp_number: '+237670000024', created_at: '2024-01-21T13:45:00Z', views: 412, is_active: true,
    promoted_until: '2024-02-21T23:59:59Z'
  },
  {
    id: '25', vendor_id: '25', title: 'Divine Wellness - Therapeutic Massage',
    description: 'Divine wellness experience through therapeutic massage. Combining ancient techniques with modern comfort.',
    category: 'massages', city: 'Douala', age: 30, tier: 'Standard',
    images: ['https://images.pexels.com/photos/3865911/pexels-photo-3865911.jpeg'],
    whatsapp_number: '+237670000025', created_at: '2024-02-11T10:05:00Z', views: 167, is_active: true
  },
  {
    id: '26', vendor_id: '26', title: 'Elite Adult Boutique - Exclusive Products',
    description: 'Exclusive adult boutique featuring the finest products and accessories. Personal shopping assistance available.',
    category: 'adult-products', city: 'Yaoundé', age: 31, tier: 'Premium',
    images: ['https://images.pexels.com/photos/5240543/pexels-photo-5240543.jpeg'],
    whatsapp_number: '+237670000026', created_at: '2024-01-29T15:15:00Z', views: 234, is_active: true
  },
  {
    id: '27', vendor_id: '27', title: 'Premium Escort Experiences - Sophisticated Ladies',
    description: 'Premium escort experiences with sophisticated, intelligent, and beautiful ladies. Perfect for any occasion.',
    category: 'meetings-escorts', city: 'Buea', age: 25, tier: 'Premium',
    images: ['https://images.pexels.com/photos/1391498/pexels-photo-1391498.jpeg'],
    whatsapp_number: '+237670000027', created_at: '2024-02-07T12:40:00Z', views: 378, is_active: true
  },
  {
    id: '28', vendor_id: '28', title: 'Comfort Zone Massage - Relaxation Therapy',
    description: 'Your comfort zone for relaxation therapy. Professional massage services in a comfortable, welcoming environment.',
    category: 'massages', city: 'Limbe', age: 27, tier: 'Moderate',
    images: ['https://images.pexels.com/photos/3757942/pexels-photo-3757942.jpeg'],
    whatsapp_number: '+237670000028', created_at: '2024-01-23T09:55:00Z', views: 145, is_active: true
  },
  {
    id: '29', vendor_id: '29', title: 'Seduction & Intimacy - Passionate Connections',
    description: 'Specializing in seduction and intimate connections. Creating passionate experiences that leave lasting memories.',
    category: 'hot-encounters', city: 'Bafoussam', age: 23, tier: 'Standard',
    images: ['https://images.pexels.com/photos/1382734/pexels-photo-1382734.jpeg'],
    whatsapp_number: '+237670000029', created_at: '2024-02-13T17:10:00Z', views: 289, is_active: true
  },
  {
    id: '30', vendor_id: '30', title: 'Allure Adult Collection - Premium Selection',
    description: 'Alluring collection of premium adult products and wellness items. Curated for the discerning customer.',
    category: 'adult-products', city: 'Kribi', age: 28, tier: 'Moderate',
    images: ['https://images.pexels.com/photos/5240543/pexels-photo-5240543.jpeg'],
    whatsapp_number: '+237670000030', created_at: '2024-01-26T14:25:00Z', views: 187, is_active: true
  }
];

export const mockTransactions: Transaction[] = [
  {
    id: '1',
    vendor_id: '1',
    listing_id: '1',
    amount: 25000,
    tier: 'Premium',
    payment_method: 'momo',
    status: 'completed',
    created_at: '2024-01-15T12:00:00Z'
  },
  {
    id: '2',
    vendor_id: '6',
    listing_id: '6',
    amount: 25000,
    tier: 'Premium',
    payment_method: 'momo',
    status: 'completed',
    created_at: '2024-02-05T18:00:00Z'
  },
  {
    id: '3',
    vendor_id: '18',
    listing_id: '18',
    amount: 25000,
    tier: 'Premium',
    payment_method: 'momo',
    status: 'completed',
    created_at: '2024-01-31T16:00:00Z'
  },
  {
    id: '4',
    vendor_id: '24',
    listing_id: '24',
    amount: 25000,
    tier: 'Premium',
    payment_method: 'momo',
    status: 'completed',
    created_at: '2024-01-21T14:00:00Z'
  }
];

export const mockMessages: Message[] = [
  {
    id: '1',
    listing_id: '1',
    sender_name: 'Anonymous User',
    content: 'Hi, I\'m interested in your premium companion services. When are you available?',
    created_at: '2024-01-16T14:30:00Z'
  },
  {
    id: '2',
    listing_id: '2',
    sender_name: 'Mike D.',
    content: 'What are your rates for a 90-minute massage session?',
    created_at: '2024-01-22T10:15:00Z'
  },
  {
    id: '3',
    listing_id: '10',
    sender_name: 'James K.',
    content: 'I need a companion for a business dinner next week. Are you available?',
    created_at: '2024-01-23T16:45:00Z'
  }
];

export const cameroonCities = [
  'All Cities',
  'Buea',
  'Limbe',
  'Douala',
  'Yaoundé',
  'Bafoussam',
  'Kribi',
  'Bamenda',
  'Garoua',
  'Maroua',
  'Ngaoundéré',
  'Bertoua',
  'Ebolowa'
];

export const categories = [
  { id: '', name: 'All Categories', count: 30 },
  { id: 'meetings-escorts', name: 'Meetings & Escorts', count: 8 },
  { id: 'massages', name: 'Massages', count: 10 },
  { id: 'adult-products', name: 'Adult Products', count: 6 },
  { id: 'hot-encounters', name: 'Hot Encounters', count: 6 }
] as const;

// Helper function to get category counts dynamically
export const getCategoryCounts = (listings: Listing[]) => {
  const counts = {
    '': listings.length,
    'meetings-escorts': listings.filter(l => l.category === 'meetings-escorts').length,
    'massages': listings.filter(l => l.category === 'massages').length,
    'adult-products': listings.filter(l => l.category === 'adult-products').length,
    'hot-encounters': listings.filter(l => l.category === 'hot-encounters').length
  };
  
  return categories.map(cat => ({
    ...cat,
    count: counts[cat.id as keyof typeof counts]
  }));
};

// Helper function to get city counts dynamically
export const getCityCounts = (listings: Listing[]) => {
  const cityCounts: Record<string, number> = {};
  
  listings.forEach(listing => {
    cityCounts[listing.city] = (cityCounts[listing.city] || 0) + 1;
  });
  
  return cameroonCities.map(city => ({
    name: city,
    count: city === 'All Cities' ? listings.length : (cityCounts[city] || 0)
  }));
};