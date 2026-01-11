'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function CardsManagement() {
  const [cards, setCards] = useState([
    {
      id: 1,
      type: 'Debit Card',
      number: '**** **** **** 2847',
      bank: 'NSI BANK',
      expiry: '12/26',
      status: 'Active',
      color: 'blue'
    },
    {
      id: 2,
      type: 'Credit Card',
      number: '**** **** **** 5612',
      bank: 'NSI BANK',
      expiry: '08/27',
      status: 'Active',
      color: 'purple'
    },
    {
      id: 3,
      type: 'Debit Card',
      number: '**** **** **** 8901',
      bank: 'NSI BANK',
      expiry: '03/25',
      status: 'Blocked',
      color: 'gray'
    }
  ]);

  const [selectedCard, setSelectedCard] = useState(null);
  const [showCardActions, setShowCardActions] = useState(false);

  const handleCardAction = (action, card) => {
    if (action === 'block') {
      setCards(cards.map(c => 
        c.id === card.id ? {...c, status: 'Blocked'} : c
      ));
      alert(`${card.type} ending in ${card.number.slice(-4)} has been blocked.`);
    } else if (action === 'unblock') {
      setCards(cards.map(c => 
        c.id === card.id ? {...c, status: 'Active'} : c
      ));
      alert(`${card.type} ending in ${card.number.slice(-4)} has been unblocked.`);
    } else if (action === 'pin') {
      alert('PIN change request has been sent. You will receive SMS with instructions.');
    } else if (action === 'limit') {
      alert('Daily limit settings will be available in next update.');
    }
    setShowCardActions(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Navigation Bar */}
      <div className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-gray-100 z-50">
        <div className="flex items-center justify-between px-6 py-4">
          <Link href="/profile" className="w-6 h-6 flex items-center justify-center">
            <i className="ri-arrow-left-line text-gray-600 text-xl"></i>
          </Link>
          <h1 className="text-lg font-semibold text-gray-900">Cards Management</h1>
          <button className="w-6 h-6 flex items-center justify-center">
            <i className="ri-add-line text-gray-600 text-xl"></i>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-20 pb-24 px-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
            <p className="text-2xl font-bold text-blue-600">{cards.filter(c => c.status === 'Active').length}</p>
            <p className="text-xs text-gray-500">Active Cards</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
            <p className="text-2xl font-bold text-red-600">{cards.filter(c => c.status === 'Blocked').length}</p>
            <p className="text-xs text-gray-500">Blocked Cards</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
            <p className="text-2xl font-bold text-gray-900">{cards.length}</p>
            <p className="text-xs text-gray-500">Total Cards</p>
          </div>
        </div>

        {/* Cards List */}
        <div className="space-y-4 mb-8">
          {cards.map((card) => (
            <div key={card.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              {/* Card Visual */}
              <div className={`bg-gradient-to-r ${
                card.color === 'blue' ? 'from-blue-600 to-blue-700' :
                card.color === 'purple' ? 'from-purple-600 to-purple-700' :
                'from-gray-400 to-gray-500'
              } rounded-xl p-4 mb-4 text-white relative overflow-hidden`}>
                <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -mr-10 -mt-10"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/5 rounded-full -ml-8 -mb-8"></div>
                
                <div className="flex justify-between items-start mb-4">
                  <div className="font-['Pacifico'] text-lg">NSI BANK</div>
                  <div className={`px-2 py-1 rounded-full text-xs ${
                    card.status === 'Active' ? 'bg-green-500' : 'bg-red-500'
                  }`}>
                    {card.status}
                  </div>
                </div>
                
                <div className="mb-2">
                  <p className="text-xl font-mono tracking-wider">{card.number}</p>
                </div>
                
                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-xs opacity-80">EXPIRES</p>
                    <p className="font-semibold">{card.expiry}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs opacity-80">{card.type.toUpperCase()}</p>
                  </div>
                </div>
              </div>

              {/* Card Actions */}
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => handleCardAction(card.status === 'Active' ? 'block' : 'unblock', card)}
                  className={`py-2 px-4 rounded-xl font-medium text-sm !rounded-button ${
                    card.status === 'Active' 
                      ? 'bg-red-50 text-red-600 border border-red-200' 
                      : 'bg-green-50 text-green-600 border border-green-200'
                  }`}
                >
                  {card.status === 'Active' ? 'Block Card' : 'Unblock Card'}
                </button>
                <button 
                  onClick={() => {
                    setSelectedCard(card);
                    setShowCardActions(true);
                  }}
                  className="py-2 px-4 bg-blue-50 text-blue-600 rounded-xl font-medium text-sm border border-blue-200 !rounded-button"
                >
                  More Actions
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full flex items-center p-4 bg-blue-50 rounded-xl text-blue-600 !rounded-button">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                <i className="ri-add-line"></i>
              </div>
              <div className="text-left">
                <p className="font-medium">Apply for New Card</p>
                <p className="text-sm opacity-80">Get a new debit or credit card</p>
              </div>
            </button>

            <button className="w-full flex items-center p-4 bg-green-50 rounded-xl text-green-600 !rounded-button">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                <i className="ri-settings-line"></i>
              </div>
              <div className="text-left">
                <p className="font-medium">Card Settings</p>
                <p className="text-sm opacity-80">Manage limits and preferences</p>
              </div>
            </button>

            <button className="w-full flex items-center p-4 bg-purple-50 rounded-xl text-purple-600 !rounded-button">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                <i className="ri-history-line"></i>
              </div>
              <div className="text-left">
                <p className="font-medium">Transaction History</p>
                <p className="text-sm opacity-80">View card transactions</p>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Card Actions Modal */}
      {showCardActions && selectedCard && (
        <div className="fixed inset-0 bg-black/50 flex items-end z-50">
          <div className="w-full bg-white rounded-t-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold">{selectedCard.type} Actions</h3>
              <button 
                onClick={() => setShowCardActions(false)}
                className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
              >
                <i className="ri-close-line text-gray-600"></i>
              </button>
            </div>

            <div className="space-y-3">
              <button 
                onClick={() => handleCardAction('pin', selectedCard)}
                className="w-full flex items-center p-4 bg-blue-50 rounded-xl text-blue-600 !rounded-button"
              >
                <i className="ri-lock-line mr-3"></i>
                Change PIN
              </button>

              <button 
                onClick={() => handleCardAction('limit', selectedCard)}
                className="w-full flex items-center p-4 bg-green-50 rounded-xl text-green-600 !rounded-button"
              >
                <i className="ri-money-dollar-circle-line mr-3"></i>
                Set Daily Limit
              </button>

              <button className="w-full flex items-center p-4 bg-purple-50 rounded-xl text-purple-600 !rounded-button">
                <i className="ri-customer-service-line mr-3"></i>
                Report Issue
              </button>

              <button className="w-full flex items-center p-4 bg-red-50 rounded-xl text-red-600 !rounded-button">
                <i className="ri-delete-bin-line mr-3"></i>
                Close Card
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}