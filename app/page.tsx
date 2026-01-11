
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Home() {
  const [balance, setBalance] = useState(1047532.50);
  const [showBalance, setShowBalance] = useState(true);
  const [recentTransactions, setRecentTransactions] = useState([]);

  // Load real account balances and transactions
  useEffect(() => {
    // Load updated account balances
    const savedAccounts = localStorage.getItem('accountBalances');
    if (savedAccounts) {
      const accounts = JSON.parse(savedAccounts);
      const primaryAccount = accounts.find(acc => acc.id === 'primary');
      if (primaryAccount) {
        setBalance(primaryAccount.balance);
      }
    }

    // Load transaction history
    const savedTransactions = localStorage.getItem('transactions');
    if (savedTransactions) {
      const transactions = JSON.parse(savedTransactions);
      setRecentTransactions(transactions.slice(0, 5)); // Show only latest 5
    } else {
      // Default transactions if none exist
      setRecentTransactions([
        {
          id: 1,
          type: 'Debit',
          description: 'Amazon Purchase',
          amount: 7349,
          date: 'Today, 2:30 PM',
          icon: 'ri-shopping-cart-line'
        },
        {
          id: 2,
          type: 'Credit',
          description: 'Salary Deposit',
          amount: 265375,
          date: 'Yesterday, 9:00 AM',
          icon: 'ri-arrow-down-line'
        },
        {
          id: 3,
          type: 'Debit',
          description: 'Restaurant Bill',
          amount: 1850,
          date: 'Dec 14, 8:20 PM',
          icon: 'ri-restaurant-line'
        },
        {
          id: 4,
          type: 'Debit',
          description: 'Fuel Payment',
          amount: 3200,
          date: 'Dec 13, 6:45 AM',
          icon: 'ri-gas-station-line'
        }
      ]);
    }
  }, []);

  // Format transaction date
  const formatTransactionDate = (dateString) => {
    if (typeof dateString === 'string' && dateString.includes('T')) {
      const date = new Date(dateString);
      const now = new Date();
      const diffMs = now - date;
      const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
      
      if (diffHours < 24) {
        return `Today, ${date.toLocaleTimeString('en-US', { 
          hour: 'numeric', 
          minute: '2-digit', 
          hour12: true 
        })}`;
      } else if (diffHours < 48) {
        return `Yesterday, ${date.toLocaleTimeString('en-US', { 
          hour: 'numeric', 
          minute: '2-digit', 
          hour12: true 
        })}`;
      } else {
        return date.toLocaleDateString('en-US', { 
          month: 'short', 
          day: 'numeric',
          hour: 'numeric', 
          minute: '2-digit', 
          hour12: true
        });
      }
    }
    return dateString;
  };

  // Get appropriate icon for transaction
  const getTransactionIcon = (transaction) => {
    if (transaction.icon) return transaction.icon;
    if (transaction.description.includes('Transfer')) return 'ri-exchange-line';
    if (transaction.description.includes('Amazon')) return 'ri-shopping-cart-line';
    if (transaction.description.includes('Salary')) return 'ri-arrow-down-line';
    if (transaction.description.includes('Restaurant')) return 'ri-restaurant-line';
    if (transaction.description.includes('Fuel')) return 'ri-gas-station-line';
    return transaction.type === 'Credit' ? 'ri-arrow-down-line' : 'ri-arrow-up-line';
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Navigation Bar */}
      <div className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-gray-100 z-50">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="font-['Pacifico'] text-blue-600 text-xl">NSI BANK</div>
          <div className="w-8 h-8 flex items-center justify-center">
            <i className="ri-notification-line text-gray-600 text-xl"></i>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-20 pb-24 px-6">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Good morning, Nayan Sen</h1>
          <p className="text-gray-600">How can I help you today?</p>
        </div>

        {/* Balance Card */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 mb-8 text-white shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <span className="text-blue-100">Total Balance</span>
            <button 
              onClick={() => setShowBalance(!showBalance)}
              className="w-6 h-6 flex items-center justify-center"
            >
              <i className={`${showBalance ? 'ri-eye-line' : 'ri-eye-off-line'} text-xl`}></i>
            </button>
          </div>
          <div className="text-3xl font-bold mb-2">
            {showBalance ? `₹${balance.toLocaleString('en-IN')}` : '****'}
          </div>
          <p className="text-blue-100 text-sm">Available balance</p>
        </div>

        {/* AI Assistant Card */}
        <div className="bg-white rounded-2xl p-6 mb-8 shadow-sm border border-gray-100">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center mr-4">
              <i className="ri-robot-line text-white text-xl"></i>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">AI Banking Assistant</h3>
              <p className="text-sm text-gray-600">Ask me anything about your finances</p>
            </div>
          </div>
          <Link href="/ai-chat">
            <button className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 px-4 rounded-xl font-medium !rounded-button">
              Start AI Chat
            </button>
          </Link>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            <Link href="/transfer">
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <i className="ri-exchange-line text-blue-600 text-xl"></i>
                </div>
                <p className="font-medium text-gray-900">Transfer</p>
              </div>
            </Link>
            <Link href="/pay-bills">
              <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <i className="ri-bill-line text-green-600 text-xl"></i>
                </div>
                <p className="font-medium text-gray-900">Pay Bills</p>
              </div>
            </Link>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
            <Link href="/transactions" className="text-blue-600 text-sm font-medium">View All</Link>
          </div>
          <div className="space-y-3">
            {recentTransactions.length > 0 ? recentTransactions.map((transaction) => (
              <div key={transaction.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className={`w-10 h-10 ${transaction.type === 'Credit' ? 'bg-green-100' : 'bg-red-100'} rounded-full flex items-center justify-center mr-3`}>
                      <i className={`${getTransactionIcon(transaction)} ${transaction.type === 'Credit' ? 'text-green-600' : 'text-red-600'}`}></i>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{transaction.description}</p>
                      <p className="text-sm text-gray-500">{formatTransactionDate(transaction.date)}</p>
                      {transaction.note && (
                        <p className="text-xs text-gray-400">{transaction.note}</p>
                      )}
                    </div>
                  </div>
                  <span className={`font-semibold ${transaction.type === 'Credit' ? 'text-green-600' : 'text-red-600'}`}>
                    {transaction.type === 'Credit' ? '+' : '-'}₹{transaction.amount.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            )) : (
              <div className="text-center py-8 text-gray-500">
                <i className="ri-inbox-line text-3xl mb-2"></i>
                <p>No recent transactions</p>
              </div>
            )}
          </div>
        </div>

        {/* AI Insights */}
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-6 border border-purple-100">
          <div className="flex items-center mb-3">
            <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3">
              <i className="ri-lightbulb-line text-purple-600"></i>
            </div>
            <h3 className="font-semibold text-gray-900">AI Insight</h3>
          </div>
          <p className="text-gray-700 text-sm mb-4">You've saved 15% more this month compared to last month. Consider investing the extra ₹39,200 in your emergency fund.</p>
          <Link href="/insights">
            <button className="text-purple-600 font-medium text-sm !rounded-button">View More Insights</button>
          </Link>
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 w-full bg-white border-t border-gray-100">
        <div className="grid grid-cols-4 py-2">
          <Link href="/" className="flex flex-col items-center py-2 px-1">
            <div className="w-6 h-6 flex items-center justify-center mb-1">
              <i className="ri-home-5-fill text-blue-600 text-lg"></i>
            </div>
            <span className="text-xs text-blue-600 font-medium">Home</span>
          </Link>
          <Link href="/accounts" className="flex flex-col items-center py-2 px-1">
            <div className="w-6 h-6 flex items-center justify-center mb-1">
              <i className="ri-bank-card-line text-gray-400 text-lg"></i>
            </div>
            <span className="text-xs text-gray-400">Accounts</span>
          </Link>
          <Link href="/investments" className="flex flex-col items-center py-2 px-1">
            <div className="w-6 h-6 flex items-center justify-center mb-1">
              <i className="ri-line-chart-line text-gray-400 text-lg"></i>
            </div>
            <span className="text-xs text-gray-400">Invest</span>
          </Link>
          <Link href="/profile" className="flex flex-col items-center py-2 px-1">
            <div className="w-6 h-6 flex items-center justify-center mb-1">
              <i className="ri-user-line text-gray-400 text-lg"></i>
            </div>
            <span className="text-xs text-gray-400">Profile</span>
          </Link>
        </div>
      </div>
    </div>
  );
}