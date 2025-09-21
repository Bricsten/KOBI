// Mock messages dataset for GDOLO
export interface Message {
  id: string;
  from_user_id?: string;
  to_user_id?: string;
  guest_id?: string;
  guest_name?: string;
  guest_phone?: string;
  listing_id?: string;
  body: string;
  created_at: string;
}

export const mockMessages: Message[] = [
  {
    id: 'm1',
    from_user_id: 'v1',
    to_user_id: 'v2',
    listing_id: 'l2',
    body: 'Hi Bruno, I am interested in your products.',
    created_at: '2025-09-10T09:00:00Z',
  },
  {
    id: 'm2',
    guest_id: 'g1',
    guest_name: 'Guest User',
    listing_id: 'l1',
    body: 'Can I book a massage for tomorrow?',
    created_at: '2025-09-11T14:00:00Z',
  },
  // ...add more mock messages
];
