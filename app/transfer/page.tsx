'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function Transfer() {
  const [selectedContact, setSelectedContact] = useState('');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [selectedAccount, setSelectedAccount] = useState('primary');
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transferComplete, setTransferComplete] = useState(false);
  const router = useRouter();

  const contacts = [
    { id: 1, name: 'Aman', phone: '+91 98765 43210', avatar: 'A' },
    { id: 2, name: 'Suhani', phone: '+91 87654 32109', avatar: 'S' },
    { id: 3, name: 'Nikhil', phone: '+91 76543 21098', avatar: 'N' },
    { id: 4, name: 'Mohini', phone: '+91 65432 10987', avatar: 'M' }
  ];

  const accounts = [
    {
      id: 'primary',
      type: 'Primary Account',
      accountNumber: '****8542',
      balance: 1047532.50,
      color: 'blue'
    },
    {
      id: 'salary',
      type: 'Salary Account',
      accountNumber: '****7235',
      balance: 85420.75,
      color: 'green'
    }
  ];

  const handleTransfer = () => {
    if (selectedContact && amount && parseFloat(amount) > 0) {
      const selectedAcc = accounts.find(acc => acc.id === selectedAccount);
      if (selectedAcc && parseFloat(amount) <= selectedAcc.balance) {
        setShowConfirmation(true);
      } else {
        alert('Insufficient balance in selected account');
      }
    }
  };

  const confirmTransfer = async () => {
    setIsProcessing(true);
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Update account balance in localStorage for demo
    const selectedAcc = accounts.find(acc => acc.id === selectedAccount);
    if (selectedAcc) {
      const updatedAccounts = accounts.map(acc => {
        if (acc.id === selectedAccount) {
          return { ...acc, balance: acc.balance - parseFloat(amount) };
        }
        return acc;
      });
      localStorage.setItem('accountBalances', JSON.stringify(updatedAccounts));
      
      // Add transaction to history
      const newTransaction = {
        id: Date.now(),
        type: 'Debit',
        description: `Transfer to ${selectedContact}`,
        amount: parseFloat(amount),
        date: new Date().toISOString(),
        recipient: selectedContact,
        note: note,
        account: selectedAcc.type
      };
      
      const existingTransactions = JSON.parse(localStorage.getItem('transactions') || '[]');
      existingTransactions.unshift(newTransaction);
      localStorage.setItem('transactions', JSON.stringify(existingTransactions));
    }
    
    setIsProcessing(false);
    setTransferComplete(true);
    
    // Auto redirect after 3 seconds
    setTimeout(() => {
      router.push('/');
    }, 3000);
  };

  if (transferComplete) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex items-center justify-center px-6">
        <div className="text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <i className="ri-check-line text-green-600 text-3xl"></i>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Transfer Successful!</h1>
          <p className="text-gray-600 mb-4">₹{amount} has been sent to {selectedContact}</p>
          <p className="text-sm text-gray-500 mb-6">Transaction ID: TXN{Date.now()}</p>
          <button
            onClick={() => router.push('/')}
            className="bg-green-600 text-white px-8 py-3 rounded-xl font-semibold !rounded-button"
          >
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  if (showConfirmation) {
    const selectedAcc = accounts.find(acc => acc.id === selectedAccount);
    const selectedContactInfo = contacts.find(c => c.name === selectedContact);
    
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
        <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-lg">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-exchange-line text-blue-600 text-2xl"></i>
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Confirm Transfer</h2>
            <p className="text-gray-600">Review your transaction details</p>
          </div>

          <div className="space-y-4 mb-6">
            <div className="flex justify-between">
              <span className="text-gray-600">Amount</span>
              <span className="font-semibold text-gray-900">₹{amount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">To</span>
              <span className="font-semibold text-gray-900">{selectedContact}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">From</span>
              <span className="font-semibold text-gray-900">{selectedAcc?.type}</span>
            </div>
            {note && (
              <div className="flex justify-between">
                <span className="text-gray-600">Note</span>
                <span className="font-semibold text-gray-900 text-right max-w-32 truncate">{note}</span>
              </div>
            )}
            <div className="border-t pt-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Available Balance</span>
                <span className="text-green-600 font-semibold">₹{selectedAcc?.balance.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Balance After Transfer</span>
                <span className="text-blue-600 font-semibold">₹{(selectedAcc?.balance - parseFloat(amount)).toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setShowConfirmation(false)}
              disabled={isProcessing}
              className="py-3 px-4 border border-gray-300 text-gray-700 rounded-xl font-semibold !rounded-button hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              onClick={confirmTransfer}
              disabled={isProcessing}
              className="py-3 px-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl font-semibold !rounded-button hover:from-blue-600 hover:to-purple-600 disabled:opacity-50"
            >
              {isProcessing ? 'Processing...' : 'Confirm'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const selectedAcc = accounts.find(acc => acc.id === selectedAccount);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="fixed top-0 w-full bg-white border-b border-gray-100 z-50">
        <div className="flex items-center px-6 py-4">
          <Link href="/" className="mr-4">
            <div className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-gray-600 text-xl"></i>
            </div>
          </Link>
          <h1 className="text-lg font-semibold text-gray-900">Money Transfer</h1>
        </div>
      </div>

      <div className="pt-20 pb-8 px-6">
        {/* Account Selection */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">From Account</h2>
          <div className="space-y-3">
            {accounts.map((account) => (
              <button
                key={account.id}
                onClick={() => setSelectedAccount(account.id)}
                className={`w-full flex items-center p-3 rounded-xl border transition-colors !rounded-button ${
                  selectedAccount === account.id
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 bg-gray-50'
                }`}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 text-white font-semibold bg-${account.color}-500`}>
                  <i className="ri-bank-card-line"></i>
                </div>
                <div className="text-left flex-1">
                  <p className="font-medium text-gray-900">{account.type}</p>
                  <p className="text-sm text-gray-600">Balance: ₹{account.balance.toLocaleString('en-IN')}</p>
                </div>
                <div className="ml-auto">
                  <div className={`w-5 h-5 rounded-full border-2 ${
                    selectedAccount === account.id
                      ? 'border-blue-500 bg-blue-500'
                      : 'border-gray-300'
                  } flex items-center justify-center`}>
                    {selectedAccount === account.id && (
                      <i className="ri-check-line text-white text-xs"></i>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Amount Input */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Enter Amount</h2>
          <div className="relative">
            <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-600 text-xl">₹</span>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              max={selectedAcc?.balance}
              className="w-full pl-8 pr-4 py-4 text-2xl font-semibold text-gray-900 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          {selectedAcc && (
            <p className="text-sm text-gray-600 mt-2">
              Available: ₹{selectedAcc.balance.toLocaleString('en-IN')}
            </p>
          )}
          {amount && parseFloat(amount) > (selectedAcc?.balance || 0) && (
            <p className="text-sm text-red-600 mt-2">Amount exceeds available balance</p>
          )}
        </div>

        {/* Select Contact */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Send To</h2>
          <div className="space-y-3">
            {contacts.map((contact) => (
              <button
                key={contact.id}
                onClick={() => setSelectedContact(contact.name)}
                className={`w-full flex items-center p-3 rounded-xl border transition-colors !rounded-button ${
                  selectedContact === contact.name
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 bg-gray-50'
                }`}
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mr-4 text-white font-semibold ${
                  selectedContact === contact.name ? 'bg-blue-500' : 'bg-gray-400'
                }`}>
                  {contact.avatar}
                </div>
                <div className="text-left">
                  <p className="font-medium text-gray-900">{contact.name}</p>
                  <p className="text-sm text-gray-600">{contact.phone}</p>
                </div>
                <div className="ml-auto">
                  <div className={`w-5 h-5 rounded-full border-2 ${
                    selectedContact === contact.name
                      ? 'border-blue-500 bg-blue-500'
                      : 'border-gray-300'
                  } flex items-center justify-center`}>
                    {selectedContact === contact.name && (
                      <i className="ri-check-line text-white text-xs"></i>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Add Note */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Add Note (Optional)</h2>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="What's this for?"
            maxLength={500}
            className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-blue-500 resize-none"
            rows={3}
          />
          <p className="text-xs text-gray-500 mt-2">{note.length}/500 characters</p>
        </div>

        {/* Transfer Button */}
        <button
          onClick={handleTransfer}
          disabled={!selectedContact || !amount || parseFloat(amount) <= 0 || parseFloat(amount) > (selectedAcc?.balance || 0)}
          className={`w-full py-4 rounded-xl font-semibold text-white transition-colors !rounded-button ${
            selectedContact && amount && parseFloat(amount) > 0 && parseFloat(amount) <= (selectedAcc?.balance || 0)
              ? 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600'
              : 'bg-gray-300 cursor-not-allowed'
          }`}
        >
          Transfer ₹{amount || '0'}
        </button>
      </div>
    </div>
  );
}