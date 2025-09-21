// Mock transactions dataset for GDOLO
export interface Transaction {
  id: string;
  vendor_id: string;
  amount: number;
  currency: 'XAF' | 'USD';
  payment_txn_id: string;
  paid_at: string;
  type: 'topup' | 'visibility';
  details?: string;
}

export const mockTransactions: Transaction[] = [
  {
    id: 't1',
    vendor_id: 'v1',
    amount: 9,
    currency: 'USD',
    payment_txn_id: 'txn-001',
    paid_at: '2025-09-12T10:00:00Z',
    type: 'visibility',
    details: 'Boosted listing l1 for 3 days',
  },
  {
    id: 't2',
    vendor_id: 'v2',
    amount: 20,
    currency: 'USD',
    payment_txn_id: 'txn-002',
    paid_at: '2025-09-13T15:00:00Z',
    type: 'topup',
    details: 'Wallet top-up',
  },
  // ...add more mock transactions
];
