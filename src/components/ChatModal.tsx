import React, { useState, useEffect, useRef } from 'react';
import { mockMessages } from '../data/mockMessages';

interface ChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  listingId: string;
  vendorId?: string;
}

export const ChatModal: React.FC<ChatModalProps> = ({ isOpen, onClose, listingId, vendorId }) => {
  const [guest, setGuest] = useState<{ id: string; name: string; phone?: string } | null>(null);
  const [inputName, setInputName] = useState('');
  const [inputPhone, setInputPhone] = useState('');
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<any[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      // Load guest info from localStorage
      const guestData = localStorage.getItem('guest');
      if (guestData) setGuest(JSON.parse(guestData));
      // Load messages for this listing
      setMessages(mockMessages.filter(m => m.listing_id === listingId));
    }
  }, [isOpen, listingId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleStartChat = () => {
    if (!inputName) return;
    const guestObj = { id: `g${Date.now()}`, name: inputName, phone: inputPhone };
    setGuest(guestObj);
    localStorage.setItem('guest', JSON.stringify(guestObj));
  };

  const handleSend = () => {
    if (!message.trim()) return;
    const newMsg = {
      id: `m${mockMessages.length + 1}`,
      guest_id: guest?.id,
      guest_name: guest?.name,
      guest_phone: guest?.phone,
      listing_id: listingId,
      body: message,
      created_at: new Date().toISOString(),
    };
    mockMessages.push(newMsg);
    setMessages([...messages, newMsg]);
    localStorage.setItem('mockMessages', JSON.stringify(mockMessages));
    setMessage('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm p-4">
      <div className="relative bg-white rounded-lg shadow-xl p-6 w-full max-w-md" role="dialog" aria-modal="true">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">×</button>
        <h2 className="text-xl font-bold mb-4">In-App Chat</h2>
        {!guest ? (
          <div className="space-y-4">
            <input type="text" value={inputName} onChange={e => setInputName(e.target.value)} placeholder="Your name" className="w-full border rounded px-3 py-2" required />
            <input type="tel" value={inputPhone} onChange={e => setInputPhone(e.target.value)} placeholder="Phone (optional)" className="w-full border rounded px-3 py-2" />
            <button onClick={handleStartChat} className="w-full bg-[#0B7285] text-white py-2 rounded">Start Chat</button>
          </div>
        ) : (
          <div className="flex flex-col h-80">
            <div className="flex-1 overflow-y-auto mb-2 p-2 bg-gray-50 rounded-lg">
              {messages.map(msg => {
                const isGuest = !!msg.guest_id;
                return (
                  <div key={msg.id} className={`flex mb-2 ${isGuest ? 'justify-end' : 'justify-start'}`}>
                    {!isGuest && (
                      <div className="flex items-end mr-2">
                        <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-gray-600 font-bold text-sm">V</div>
                      </div>
                    )}
                    <div className="max-w-xs">
                      <div className={`rounded-2xl px-4 py-2 shadow-sm text-sm ${isGuest ? 'bg-[#0B7285] text-white' : 'bg-white text-gray-900 border'}`}>{msg.body}</div>
                      <div className={`text-xs mt-1 ${isGuest ? 'text-right text-[#0B7285]' : 'text-left text-gray-400'}`}>{msg.guest_name || 'Vendor'} • {new Date(msg.created_at).toLocaleTimeString()}</div>
                    </div>
                    {isGuest && (
                      <div className="flex items-end ml-2">
                        <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm text-[#0B7285] bg-[#C8EEF2]">G</div>
                      </div>
                    )}
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>
            <div className="flex gap-2 mt-auto items-center bg-white rounded-lg p-2 shadow">
              <input type="text" value={message} onChange={e => setMessage(e.target.value)} className="flex-1 border rounded-2xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#0B7285]" placeholder="Type a message..." />
              <button onClick={handleSend} className="bg-[#0B7285] text-white px-4 py-2 rounded-2xl font-semibold shadow">Send</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
