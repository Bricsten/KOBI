// Mock listings dataset for GDOLO
export interface Listing {
  id: string;
  vendor_id: string;
  title: string;
  description: string;
  city: string;
  category: 'meetings-escorts' | 'massages' | 'adult-products' | 'hot-encounters';
  tier: 'Premium' | 'Standard' | 'Moderate';
  images: string[];
  posted_at: string;
  views: number;
  boosted_until?: string;
  whatsapp_number: string;
  age: number;
  created_at: string;
  is_active: boolean;
}

export const mockListings: Listing[] = [
  {
    id: 'l1',
    vendor_id: 'v1',
    title: 'Luxury Massage in Buea',
    description: 'Relax and rejuvenate with our premium massage services.',
    city: 'Buea',
    category: 'massages',
    tier: 'Premium',
    images: ['https://images.unsplash.com/photo-1517841905240-472988babdf9'],
    posted_at: '2025-09-01T10:00:00Z',
    views: 1200,
    boosted_until: '2025-09-20T10:00:00Z',
    whatsapp_number: '+237650000001',
    age: 28,
    created_at: '2025-09-01T10:00:00Z',
    is_active: true,
  },
  {
    id: 'l2',
    vendor_id: 'v2',
    title: 'Adult Products Douala',
    description: 'Best selection of adult products in Douala.',
    city: 'Douala',
    category: 'adult-products',
    tier: 'Standard',
    images: ['https://images.unsplash.com/photo-1506744038136-46273834b3fb'],
    posted_at: '2025-09-05T12:00:00Z',
    views: 800,
    whatsapp_number: '+237650000002',
    age: 32,
    created_at: '2025-09-05T12:00:00Z',
    is_active: true,
  },
  // ...add 23 more listings with varied cities, categories, and tiers
];
