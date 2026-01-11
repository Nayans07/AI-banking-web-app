'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function TransactionHistory() {
  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState('all');

  useEffect(() => {
    // Load transactions from localStorage
    const savedTransactions = localStorage.getItem('transactions');
    if (savedTransactions) {
      const parsedTransactions = JSON.parse(savedTransactions);
      setTransactions(parsedTransactions);
      setFilteredTransactions(parsedTransactions);
    } else {
      // Default transactions if none exist
      const defaultTransactions = [
        {
          id: 1,
          type: 'Debit',
          description: 'Amazon Purchase',
          amount: 7349,
          date: new Date().toISOString(),
          icon: 'ri-shopping-cart-line',
          account: 'Primary Account'
        },
        {
          id: 2,
          type: 'Credit',
          description: 'Salary Deposit',
          amount: 265375,
          date: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
          icon: 'ri-arrow-down-line',
          account: 'Salary Account'
        },
        {
          id: 3,
          type: 'Debit',
          description: 'Restaurant Bill',
          amount: 1850,
          date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
          icon: 'ri-restaurant-line',
          account: 'Primary Account'
        },
        {
          id: 4,
          type: 'Debit',
          description: 'Fuel Payment',
          amount: 3200,
          date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
          icon: 'ri-gas-station-line',
          account: 'Primary Account'
        }
      ];
      setTransactions(defaultTransactions);
      setFilteredTransactions(defaultTransactions);
    }
  }, []);

  const filterTransactions = (filter) => {
    setSelectedFilter(filter);
    if (filter === 'all') {
      setFilteredTransactions(transactions);
    } else {
      setFilteredTransactions(transactions.filter(t => t.type.toLowerCase() === filter));
    }
  };

  const formatTransactionDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
      return `Today, ${date.toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit', 
        hour12: true 
      })}`;
    } else if (diffDays === 1) {
      return `Yesterday, ${date.toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit', 
        hour12: true 
      })}`;
    } else {
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: 'numeric',
        hour: 'numeric', 
        minute: '2-digit', 
        hour12: true
      });
    }
  };

  const getTransactionIcon = (transaction) => {
    if (transaction.icon) return transaction.icon;
    if (transaction.description.includes('Transfer')) return 'ri-exchange-line';
    if (transaction.description.includes('Bill')) return 'ri-bill-line';
    return transaction.type === 'Credit' ? 'ri-arrow-down-line' : 'ri-arrow-up-line';
  };

  const totalCredit = transactions
    .filter(t => t.type === 'Credit')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalDebit = transactions
    .filter(t => t.type === 'Debit')
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Navigation Bar */}
      <div className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-gray-100 z-50">
        <div className="flex items-center justify-between px-6 py-4">
          <Link href="/profile" className="w-6 h-6 flex items-center justify-center">
            <i className="ri-arrow-left-line text-gray-600 text-xl"></i>
          </Link>
          <h1 className="text-lg font-semibold text-gray-900">Transaction History</h1>
          <div className="w-6 h-6 flex items-center justify-center">
            <i className="ri-download-line text-gray-600 text-xl"></i>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-20 pb-24 px-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-4 text-white">
            <div className="flex items-center mb-2">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-2">
                <i className="ri-arrow-down-line text-white"></i>
              </div>
              <span className="text-sm opacity-90">Money In</span>
            </div>
            <p className="text-xl font-bold">₹{totalCredit.toLocaleString('en-IN')}</p>
          </div>

          <div className="bg-gradient-to-r from-red-500 to-red-600 rounded-2xl p-4 text-white">
            <div className="flex items-center mb-2">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center mr-2">
                <i className="ri-arrow-up-line text-white"></i>
              </div>
              <span className="text-sm opacity-90">Money Out</span>
            </div>
            <p className="text-xl font-bold">₹{totalDebit.toLocaleString('en-IN')}</p>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex bg-gray-100 rounded-2xl p-1 mb-6">
          {['all', 'credit', 'debit'].map((filter) => (
            <button
              key={filter}
              onClick={() => filterTransactions(filter)}
              className={`flex-1 py-2 px-4 rounded-xl font-medium text-sm capitalize transition-all !rounded-button ${
                selectedFilter === filter
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600'
              }`}
            >
              {filter === 'all' ? 'All' : filter === 'credit' ? 'Money In' : 'Money Out'}
            </button>
          ))}
        </div>

        {/* Transaction List */}
        <div className="space-y-3">
          {filteredTransactions.length > 0 ? (
            filteredTransactions.map((transaction) => (
              <div key={transaction.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className={`w-12 h-12 ${transaction.type === 'Credit' ? 'bg-green-100' : 'bg-red-100'} rounded-full flex items-center justify-center mr-4`}>
                      <i className={`${getTransactionIcon(transaction)} ${transaction.type === 'Credit' ? 'text-green-600' : 'text-red-600'} text-lg`}></i>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{transaction.description}</p>
                      <p className="text-sm text-gray-500">{formatTransactionDate(transaction.date)}</p>
                      {transaction.account && (
                        <p className="text-xs text-gray-400">{transaction.account}</p>
                      )}
                      {transaction.note && (
                        <p className="text-xs text-gray-400">{transaction.note}</p>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`font-bold text-lg ${transaction.type === 'Credit' ? 'text-green-600' : 'text-red-600'}`}>
                      {transaction.type === 'Credit' ? '+' : '-'}₹{transaction.amount.toLocaleString('en-IN')}
                    </span>
                    <p className="text-xs text-gray-400">{transaction.type}</p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-inbox-line text-gray-400 text-2xl"></i>
              </div>
              <p className="text-gray-500">No transactions found</p>
              <p className="text-sm text-gray-400 mt-1">Try changing the filter or make a transaction</p>
            </div>
          )}
        </div>

        {/* Export Options */}
        {filteredTransactions.length > 0 && (
          <div className="mt-8 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-900 mb-4">Export Options</h3>
            <div className="grid grid-cols-2 gap-3">
              <button className="flex items-center justify-center py-3 px-4 bg-blue-50 text-blue-600 rounded-xl font-medium !rounded-button">
                <i className="ri-file-pdf-line mr-2"></i>
                PDF
              </button>
              <button className="flex items-center justify-center py-3 px-4 bg-green-50 text-green-600 rounded-xl font-medium !rounded-button">
                <i className="ri-file-excel-line mr-2"></i>
                Excel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}