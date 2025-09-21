import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Eye, Calendar, Star } from 'lucide-react';
import { mockListings } from '../data/mockListings';
import { supabase } from '../supabaseClient';
import { mockTransactions } from '../data/mockTransactions';
import { PaymentModal } from './PaymentModal';

export const VendorDashboard: React.FC = () => {
  // All hooks at the top
  const [listingForm, setListingForm] = useState({
    title: '',
    description: '',
    city: '',
    category: '',
    tier: '',
    images: '',
  });
  const [editOpen, setEditOpen] = useState(false);
  const [editName, setEditName] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editLocation, setEditLocation] = useState('');
  const [selectedContact, setSelectedContact] = useState<null | { id: number; name: string; role: string; lastContact: string; relationship: string; messages: string[] }>(null);
  const [replyInput, setReplyInput] = useState('');
  const navigate = useNavigate();
  const [currentVendor, setCurrentVendor] = useState<any>(null);

  // Auth check
  useEffect(() => {
    const auth = localStorage.getItem('auth');
    if (!auth) {
      navigate('/');
      return;
    }
    const { userId, role } = JSON.parse(auth);
    if (role !== 'vendor') {
      navigate('/');
      return;
    }
    async function fetchVendor() {
      const { data, error } = await supabase
        .from('vendors')
        .select('*')
        .eq('id', userId)
        .single();
      if (!error && data) {
        setCurrentVendor(data);
        setEditName(data.full_name || '');
        setEditPhone(data.whatsapp_number || '');
        setEditEmail(data.email || '');
        setEditLocation(data.city || '');
      } else {
        navigate('/');
      }
    }
    fetchVendor();
  }, [navigate]);

  // Clean up unused variables and ensure contacts is defined and used
  const contacts = [
    { id: 1, name: 'Alice', role: 'Customer', lastContact: '12.10.13', relationship: 'Inquiry', messages: ['Hi, I want info.', 'Thanks!'] },
    { id: 2, name: 'Bob', role: 'Customer', lastContact: '12.10.13', relationship: 'Order', messages: ['Can I order?', 'Order placed.'] },
  ];

  if (!currentVendor) return null;

  // Fix edit info modal so it doesn't close when clicking the overlay, and show vendor tier under profile picture
  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="bg-white rounded-xl shadow-lg p-8">
        {/* Top profile section - single profile picture */}
        <div className="flex flex-col md:flex-row gap-8 items-center mb-8">
          {/* Profile Picture and Edit Button */}
          <div className="flex flex-col items-center md:w-1/4">
            <img
              src={currentVendor.images && currentVendor.images[0] ? currentVendor.images[0] : 'https://randomuser.me/api/portraits/lego/1.jpg'}
              alt={currentVendor.full_name}
              className="w-32 h-32 object-cover rounded-full border-4 border-[#0B7285] shadow mb-2"
            />
            {/* Show tier instead of joined date */}
            <div className={`text-xs px-3 py-1 rounded-full mt-2 font-semibold ${currentVendor.tier === 'Premium' ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-white' : currentVendor.tier === 'Standard' ? 'bg-blue-500 text-white' : 'bg-gray-500 text-white'}`}>
              {currentVendor.tier || 'No Tier'}
            </div>
            <button
              className="mt-4 px-4 py-2 bg-[#0B7285] text-white rounded hover:bg-[#095c6b]"
              onClick={() => setEditOpen(true)}
            >
              Edit Info
            </button>
          </div>
          {/* Vendor Info and Tokens */}
          <div className="flex-1 flex flex-col gap-2 md:flex-row md:items-center justify-between w-full">
            <div>
              <h2 className="font-bold text-2xl text-gray-900 mb-1">{currentVendor.full_name}</h2>
              <div className="flex gap-4 items-center text-gray-600 mb-2">
                <span>{currentVendor.email}</span>
                <span>{currentVendor.whatsapp_number}</span>
                <span>{currentVendor.city}</span>
              </div>
            </div>
            {/* Tokens Section on the right */}
            <div className="flex flex-col items-center md:items-end">
              <span className="text-4xl font-bold text-[#0B7285]">{typeof currentVendor.tokens === 'number' ? currentVendor.tokens : 0}</span>
              <span className="text-sm text-gray-500">tokens</span>
            </div>
          </div>
        </div>
        {/* Edit Info Modal - overlay does not close modal on click */}
        {editOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center">
            {/* Blur the entire background behind the modal */}
            <div className="fixed inset-0 backdrop-blur-md z-40" />
            <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md relative z-50">
              <button className="absolute top-2 right-2 text-gray-400 hover:text-gray-600 text-2xl" onClick={() => setEditOpen(false)}>&times;</button>
              <h2 className="text-xl font-bold text-gray-900 mb-4">Edit Info</h2>
              <form onSubmit={e => { e.preventDefault(); setEditOpen(false); /* Save logic here */ }} className="flex flex-col gap-4">
                <input type="text" className="border rounded px-3 py-2" value={editName} onChange={e => setEditName(e.target.value)} placeholder="Name" />
                <input type="text" className="border rounded px-3 py-2" value={editPhone} onChange={e => setEditPhone(e.target.value)} placeholder="Phone" />
                <input type="email" className="border rounded px-3 py-2" value={editEmail} onChange={e => setEditEmail(e.target.value)} placeholder="Email" />
                <input type="text" className="border rounded px-3 py-2" value={editLocation} onChange={e => setEditLocation(e.target.value)} placeholder="Location" />
                <button type="submit" className="bg-[#0B7285] text-white px-4 py-2 rounded">Save</button>
              </form>
            </div>
          </div>
        )}
        {/* Stats card */}
        <div className="bg-gray-50 rounded-lg shadow p-6 flex flex-col md:flex-row gap-8 items-center mb-8">
          
          <div className="flex-1 flex flex-col gap-2">
            <div className="flex gap-4 text-xs text-gray-600">
              <span>Rapport score</span>
              <span>12.10.13</span>
              <span>12.10.13</span>
              <span>12.10.13</span>
            </div>
            <a href="#" className="text-xs text-[#0B7285] hover:underline">view score history</a>
          </div>
        </div>
        
        {/* Contacts/messages list */}
        <div className="mt-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Recent Contacts & Messages</h3>
          <table className="w-full text-left border-t">
            <thead>
              <tr className="text-gray-500 text-sm">
                <th className="py-2">Name</th>
                <th className="py-2">Role</th>
                <th className="py-2">Last Contact</th>
                <th className="py-2">Relationship</th>
              </tr>
            </thead>
            <tbody>
              {contacts.map(contact => (
                <tr key={contact.id} className="hover:bg-gray-100 cursor-pointer" onClick={() => setSelectedContact(contact)}>
                  <td className="py-2 font-medium">{contact.name}</td>
                  <td className="py-2">{contact.role}</td>
                  <td className="py-2">{contact.lastContact}</td>
                  <td className="py-2">{contact.relationship}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {selectedContact && (
  <div className="bg-white rounded-xl shadow-lg max-w-2xl w-full p-8 mt-8 relative">
    <button className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl" onClick={() => setSelectedContact(null)}>&times;</button>
    <h2 className="text-xl font-bold text-gray-800 mb-4">Chat with {selectedContact.name}</h2>
    <div className="mb-4 h-64 overflow-y-auto bg-gray-100 rounded p-2 text-gray-800 text-sm flex flex-col gap-2">
      {selectedContact.messages.map((msg, idx) => (
        <div key={idx} className={`flex ${idx % 2 === 0 ? 'justify-end' : 'justify-start'}`}>
          <div className={`px-4 py-2 rounded-lg max-w-xs ${idx % 2 === 0 ? 'bg-[#0B7285] text-white' : 'bg-white border border-gray-300 text-gray-800'}`}>{msg}</div>
        </div>
      ))}
    </div>
    <form className="flex gap-2" onSubmit={e => {
      e.preventDefault();
      if (replyInput.trim()) {
        // Add reply to selectedContact.messages
        setSelectedContact({
          ...selectedContact,
          messages: [...selectedContact.messages, replyInput]
        });
        setReplyInput('');
      }
    }}>
      <input
        type="text"
        className="flex-1 border rounded px-3 py-2 bg-white text-gray-800"
        placeholder="Type your reply..."
        value={replyInput}
        onChange={e => setReplyInput(e.target.value)}
      />
      <button type="submit" className="bg-[#0B7285] text-white px-4 py-2 rounded">Send</button>
    </form>
  </div>
)}
      </div>
    </div>
  );
};