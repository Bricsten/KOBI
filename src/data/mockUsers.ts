
// Vendor interface retained for type reference. All vendor data now comes from Supabase.
export interface Vendor {
  id: string;
  full_name: string;
  age: number;
  city: string;
  whatsapp_number: string;
  bio: string;
  images: string[];
  tier: 'Premium' | 'Standard' | 'Moderate';
  coins: number;
  stats: {
    views: number;
    messages: number;
    earnings: number;
    active_promotions: number;
    total_clients: number;
  };
  listings: string[];
  password: string;
}
