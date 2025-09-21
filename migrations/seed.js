// Seed script for importing mock JSON into Supabase (for later)
// This script is for reference only and should not be run now.

const { mockUsers } = require('../src/data/mockUsers');
const { mockListings } = require('../src/data/mockListings');
const { mockMessages } = require('../src/data/mockMessages');
const { mockTransactions } = require('../src/data/mockTransactions');

// Example: Insert users
async function seedUsers(supabase) {
  for (const user of mockUsers) {
    await supabase.from('users').insert(user);
  }
}

// Example: Insert listings
async function seedListings(supabase) {
  for (const listing of mockListings) {
    await supabase.from('listings').insert(listing);
  }
}

// Example: Insert messages
async function seedMessages(supabase) {
  for (const message of mockMessages) {
    await supabase.from('messages').insert(message);
  }
}

// Example: Insert transactions
async function seedTransactions(supabase) {
  for (const txn of mockTransactions) {
    await supabase.from('transactions').insert(txn);
  }
}

module.exports = { seedUsers, seedListings, seedMessages, seedTransactions };
