
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Accounts() {
  const [selectedAccount, setSelectedAccount] = useState(0);
  const [accounts, setAccounts] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [showStatement, setShowStatement] = useState(false);
  const [statementData, setStatementData] = useState([]);
  const [checkbookRequest, setCheckbookRequest] = useState({
    accountId: '',
    deliveryAddress: '',
    numberOfBooks: 1,
    bookType: 'standard'
  });
  const [cardBlockStatus, setCardBlockStatus] = useState({});
  const [loanApplication, setLoanApplication] = useState({
    loanType: 'personal',
    amount: '',
    tenure: '12',
    purpose: ''
  });

  // Load real account balances
  useEffect(() => {
    const defaultAccounts = [
      {
        type: 'Primary Account',
        accountNumber: '****8542',
        balance: 1047532.50,
        accountType: 'Savings',
        bank: 'NSI BANK',
        color: 'blue',
        id: 'primary'
      },
      {
        type: 'Salary Account',
        accountNumber: '****7235',
        balance: 85420.75,
        accountType: 'Current',
        bank: 'NSI BANK',
        color: 'green',
        id: 'salary'
      },
      {
        type: 'Fixed Deposit',
        accountNumber: '****9876',
        balance: 500000.00,
        accountType: 'FD',
        bank: 'NSI BANK',
        color: 'purple',
        id: 'fd'
      }
    ];

    const savedAccounts = localStorage.getItem('accountBalances');
    if (savedAccounts) {
      const parsedAccounts = JSON.parse(savedAccounts);
      const updatedAccounts = defaultAccounts.map(defaultAcc => {
        const savedAcc = parsedAccounts.find(acc => acc.id === defaultAcc.id);
        return savedAcc ? { ...defaultAcc, balance: savedAcc.balance } : defaultAcc;
      });
      setAccounts(updatedAccounts);
    } else {
      setAccounts(defaultAccounts);
      localStorage.setItem('accountBalances', JSON.stringify(defaultAccounts));
    }

    // Load card block status
    const savedCardStatus = localStorage.getItem('cardBlockStatus');
    if (savedCardStatus) {
      setCardBlockStatus(JSON.parse(savedCardStatus));
    }
  }, []);

  // Handle Quick Actions
  const handleQuickAction = (actionName) => {
    setModalType(actionName);
    
    switch(actionName) {
      case 'Statement':
        generateStatement();
        break;
      case 'Checkbook':
        setCheckbookRequest({
          ...checkbookRequest,
          accountId: accounts[selectedAccount]?.id || 'primary'
        });
        setShowModal(true);
        break;
      case 'Block Card':
        setShowModal(true);
        break;
      case 'Loan':
        setShowModal(true);
        break;
    }
  };

  // Generate Account Statement
  const generateStatement = () => {
    const transactions = JSON.parse(localStorage.getItem('transactions') || '[]');
    const accountTransactions = transactions.filter(t => 
      t.accountId === accounts[selectedAccount]?.id || !t.accountId
    );
    
    // Add some default transactions if none exist
    if (accountTransactions.length === 0) {
      const defaultTransactions = [
        { id: '1', type: 'Credit', description: 'Salary Credit', amount: 85000, date: new Date().toISOString(), accountId: accounts[selectedAccount]?.id },
        { id: '2', type: 'Debit', description: 'ATM Withdrawal', amount: 5000, date: new Date(Date.now() - 86400000).toISOString(), accountId: accounts[selectedAccount]?.id },
        { id: '3', type: 'Debit', description: 'Online Shopping', amount: 2500, date: new Date(Date.now() - 172800000).toISOString(), accountId: accounts[selectedAccount]?.id },
        { id: '4', type: 'Credit', description: 'Interest Credit', amount: 1200, date: new Date(Date.now() - 259200000).toISOString(), accountId: accounts[selectedAccount]?.id }
      ];
      setStatementData(defaultTransactions);
    } else {
      setStatementData(accountTransactions.slice(0, 10)); // Show latest 10 transactions
    }
    
    setShowStatement(true);
  };

  // Handle Checkbook Request
  const handleCheckbookRequest = () => {
    if (!checkbookRequest.deliveryAddress.trim()) {
      return;
    }

    const request = {
      id: Date.now().toString(),
      ...checkbookRequest,
      requestDate: new Date().toISOString(),
      status: 'Processing',
      estimatedDelivery: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toDateString()
    };

    // Save checkbook requests
    const savedRequests = JSON.parse(localStorage.getItem('checkbookRequests') || '[]');
    savedRequests.unshift(request);
    localStorage.setItem('checkbookRequests', JSON.stringify(savedRequests));

    setShowModal(false);
    setCheckbookRequest({
      accountId: '',
      deliveryAddress: '',
      numberOfBooks: 1,
      bookType: 'standard'
    });

    // Show success message
    setTimeout(() => {
      setModalType('checkbook-success');
      setShowModal(true);
    }, 500);
  };

  // Handle Card Block/Unblock
  const handleCardAction = (action) => {
    const accountId = accounts[selectedAccount]?.id;
    const newStatus = { ...cardBlockStatus };
    newStatus[accountId] = action === 'block';
    
    setCardBlockStatus(newStatus);
    localStorage.setItem('cardBlockStatus', JSON.stringify(newStatus));

    // Add transaction record
    const transaction = {
      id: Date.now().toString(),
      type: 'Info',
      description: `Card ${action === 'block' ? 'Blocked' : 'Unblocked'}`,
      amount: 0,
      date: new Date().toISOString(),
      accountId: accountId
    };

    const transactions = JSON.parse(localStorage.getItem('transactions') || '[]');
    transactions.unshift(transaction);
    localStorage.setItem('transactions', JSON.stringify(transactions));

    setShowModal(false);

    // Show success message
    setTimeout(() => {
      setModalType('card-success');
      setShowModal(true);
    }, 500);
  };

  // Handle Loan Application
  const handleLoanApplication = () => {
    if (!loanApplication.amount || !loanApplication.purpose.trim()) {
      return;
    }

    const application = {
      id: Date.now().toString(),
      ...loanApplication,
      accountId: accounts[selectedAccount]?.id,
      applicationDate: new Date().toISOString(),
      status: 'Under Review',
      eligibleAmount: Math.min(parseInt(loanApplication.amount), accounts[selectedAccount]?.balance * 2)
    };

    // Save loan applications
    const savedApplications = JSON.parse(localStorage.getItem('loanApplications') || '[]');
    savedApplications.unshift(application);
    localStorage.setItem('loanApplications', JSON.stringify(savedApplications));

    setShowModal(false);
    setLoanApplication({
      loanType: 'personal',
      amount: '',
      tenure: '12',
      purpose: ''
    });

    // Show success message
    setTimeout(() => {
      setModalType('loan-success');
      setShowModal(true);
    }, 500);
  };

  const quickActions = [
    { name: 'Statement', icon: 'ri-file-text-line', color: 'blue' },
    { name: 'Checkbook', icon: 'ri-book-line', color: 'green' },
    { name: 'Block Card', icon: 'ri-lock-line', color: 'red' },
    { name: 'Loan', icon: 'ri-hand-coin-line', color: 'orange' }
  ];

  // Load real transactions for recent activity
  const [recentActivity, setRecentActivity] = useState([]);

  useEffect(() => {
    const savedTransactions = localStorage.getItem('transactions');
    if (savedTransactions) {
      const transactions = JSON.parse(savedTransactions);
      setRecentActivity(transactions.slice(0, 4));
    } else {
      setRecentActivity([
        { type: 'Debit', description: 'ATM Withdrawal', amount: 5000, date: 'Today, 3:45 PM', location: 'Connaught Place' },
        { type: 'Credit', description: 'UPI Credit from Mohini', amount: 2500, date: 'Today, 1:20 PM', location: 'Online' },
        { type: 'Debit', description: 'Online Shopping', amount: 1299, date: 'Yesterday, 8:30 PM', location: 'Flipkart' },
        { type: 'Debit', description: 'Fuel Payment', amount: 3200, date: 'Yesterday, 6:45 AM', location: 'HP Petrol Pump' }
      ]);
    }
  }, []);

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

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Navigation Bar */}
      <div className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-gray-100 z-50">
        <div className="flex items-center justify-between px-6 py-4">
          <Link href="/" className="w-6 h-6 flex items-center justify-center">
            <i className="ri-arrow-left-line text-gray-600 text-xl"></i>
          </Link>
          <h1 className="text-lg font-semibold text-gray-900">My Accounts</h1>
          <div className="w-6 h-6 flex items-center justify-center">
            <i className="ri-more-line text-gray-600 text-xl"></i>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-20 pb-24 px-6">
        {/* Account Cards */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Your Accounts</h2>
          <div className="space-y-4">
            {accounts.map((account, index) => (
              <div
                key={index}
                onClick={() => setSelectedAccount(index)}
                className={`bg-gradient-to-r from-${account.color}-600 to-${account.color}-500 rounded-2xl p-6 text-white shadow-lg cursor-pointer transition-all ${
                  selectedAccount === index ? 'scale-105' : ''
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <p className="text-sm opacity-90">{account.type}</p>
                    <p className="text-xs opacity-75">{account.accountNumber}</p>
                  </div>
                  <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                    <i className="ri-bank-card-line text-white"></i>
                  </div>
                </div>
                <div className="mb-2">
                  <p className="text-sm opacity-90">Available Balance</p>
                  <p className="text-2xl font-bold">₹{account.balance.toLocaleString('en-IN')}</p>
                </div>
                <div className="flex items-center justify-between text-xs opacity-75">
                  <span>{account.accountType}</span>
                  <span>{account.bank}</span>
                </div>
                {cardBlockStatus[account.id] && (
                  <div className="mt-2 bg-red-500/20 rounded-lg p-2">
                    <p className="text-xs font-medium">🔒 Card Blocked</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 gap-4">
            {quickActions.map((action, index) => (
              <div
                key={index}
                onClick={() => handleQuickAction(action.name)}
                className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 text-center cursor-pointer hover:border-gray-200 transition-all hover:shadow-md"
              >
                <div className={`w-12 h-12 bg-${action.color}-100 rounded-xl flex items-center justify-center mx-auto mb-3`}>
                  <i className={`${action.icon} text-${action.color}-600 text-xl`}></i>
                </div>
                <p className="font-medium text-gray-900">{action.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Recent Activity</h2>
            <button className="text-blue-600 text-sm font-medium">View All</button>
          </div>
          <div className="space-y-3">
            {recentActivity.map((activity, index) => (
              <div key={index} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className={`w-10 h-10 ${activity.type === 'Credit' ? 'bg-green-100' : 'bg-red-100'} rounded-full flex items-center justify-center mr-3`}>
                      <i className={`${activity.type === 'Credit' ? 'ri-arrow-down-line text-green-600' : 'ri-arrow-up-line text-red-600'}`}></i>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{activity.description}</p>
                      <p className="text-sm text-gray-500">{formatTransactionDate(activity.date)}</p>
                      {activity.location && (
                        <p className="text-xs text-gray-400">{activity.location}</p>
                      )}
                    </div>
                  </div>
                  <span className={`font-semibold ${activity.type === 'Credit' ? 'text-green-600' : 'text-red-600'}`}>
                    {activity.type === 'Credit' ? '+' : '-'}₹{activity.amount.toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Account Summary */}
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-6 border border-purple-100">
          <div className="flex items-center mb-3">
            <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3">
              <i className="ri-pie-chart-line text-purple-600"></i>
            </div>
            <h3 className="font-semibold text-gray-900">Monthly Summary</h3>
          </div>
          <p className="text-gray-700 text-sm mb-4">Total money in: ₹2,67,920 | Total money out: ₹45,250</p>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <p className="text-lg font-bold text-green-600">+₹2,22,670</p>
              <p className="text-xs text-gray-600">Net Savings</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-bold text-blue-600">15.2%</p>
              <p className="text-xs text-gray-600">Savings Rate</p>
            </div>
          </div>
        </div>
      </div>

      {/* Account Statement Modal */}
      {showStatement && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-sm w-full max-h-96 overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">Account Statement</h3>
                <button 
                  onClick={() => setShowStatement(false)}
                  className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
                >
                  <i className="ri-close-line text-gray-600"></i>
                </button>
              </div>
              <p className="text-sm text-gray-600 mt-1">{accounts[selectedAccount]?.accountNumber}</p>
            </div>
            <div className="p-4 overflow-y-auto max-h-64">
              {statementData.map((transaction, index) => (
                <div key={index} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                  <div>
                    <p className="font-medium text-gray-900 text-sm">{transaction.description}</p>
                    <p className="text-xs text-gray-500">{formatTransactionDate(transaction.date)}</p>
                  </div>
                  <span className={`font-semibold text-sm ${transaction.type === 'Credit' ? 'text-green-600' : 'text-red-600'}`}>
                    {transaction.type === 'Credit' ? '+' : '-'}₹{transaction.amount.toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>
            <div className="p-4 border-t border-gray-100">
              <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold !rounded-button">
                Download PDF
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-sm w-full">
            
            {/* Checkbook Request Modal */}
            {modalType === 'Checkbook' && (
              <>
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">Request Checkbook</h3>
                    <button 
                      onClick={() => setShowModal(false)}
                      className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
                    >
                      <i className="ri-close-line text-gray-600"></i>
                    </button>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Account</label>
                    <div className="bg-gray-50 rounded-xl p-3">
                      <p className="font-medium">{accounts[selectedAccount]?.type}</p>
                      <p className="text-sm text-gray-600">{accounts[selectedAccount]?.accountNumber}</p>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Number of Books</label>
                    <select 
                      value={checkbookRequest.numberOfBooks}
                      onChange={(e) => setCheckbookRequest({...checkbookRequest, numberOfBooks: parseInt(e.target.value)})}
                      className="w-full border border-gray-200 rounded-xl p-3 focus:border-blue-500 outline-none"
                    >
                      <option value={1}>1 Book (25 leaves)</option>
                      <option value={2}>2 Books (50 leaves)</option>
                      <option value={3}>3 Books (75 leaves)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Delivery Address</label>
                    <textarea
                      value={checkbookRequest.deliveryAddress}
                      onChange={(e) => setCheckbookRequest({...checkbookRequest, deliveryAddress: e.target.value})}
                      placeholder="Enter your delivery address"
                      className="w-full border border-gray-200 rounded-xl p-3 h-20 resize-none focus:border-blue-500 outline-none"
                    />
                  </div>

                  <button 
                    onClick={handleCheckbookRequest}
                    disabled={!checkbookRequest.deliveryAddress.trim()}
                    className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold !rounded-button disabled:bg-gray-300"
                  >
                    Request Checkbook
                  </button>
                </div>
              </>
            )}

            {/* Block Card Modal */}
            {modalType === 'Block Card' && (
              <>
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">Card Management</h3>
                    <button 
                      onClick={() => setShowModal(false)}
                      className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
                    >
                      <i className="ri-close-line text-gray-600"></i>
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <div className="bg-gray-50 rounded-xl p-4 mb-6">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                        <i className="ri-bank-card-line text-blue-600"></i>
                      </div>
                      <div>
                        <p className="font-medium">{accounts[selectedAccount]?.type}</p>
                        <p className="text-sm text-gray-600">{accounts[selectedAccount]?.accountNumber}</p>
                        <p className={`text-xs ${cardBlockStatus[accounts[selectedAccount]?.id] ? 'text-red-600' : 'text-green-600'}`}>
                          {cardBlockStatus[accounts[selectedAccount]?.id] ? '🔒 Currently Blocked' : '✅ Currently Active'}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    {cardBlockStatus[accounts[selectedAccount]?.id] ? (
                      <button 
                        onClick={() => handleCardAction('unblock')}
                        className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold !rounded-button"
                      >
                        Unblock Card
                      </button>
                    ) : (
                      <button 
                        onClick={() => handleCardAction('block')}
                        className="w-full bg-red-600 text-white py-3 rounded-xl font-semibold !rounded-button"
                      >
                        Block Card
                      </button>
                    )}
                    
                    <p className="text-xs text-gray-500 text-center">
                      {cardBlockStatus[accounts[selectedAccount]?.id] ? 
                        'Unblocking will allow all transactions on this card' : 
                        'Blocking will stop all transactions on this card immediately'
                      }
                    </p>
                  </div>
                </div>
              </>
            )}

            {/* Loan Application Modal */}
            {modalType === 'Loan' && (
              <>
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold text-gray-900">Apply for Loan</h3>
                    <button 
                      onClick={() => setShowModal(false)}
                      className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
                    >
                      <i className="ri-close-line text-gray-600"></i>
                    </button>
                  </div>
                </div>
                <div className="p-6 space-y-4 max-h-96 overflow-y-auto">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Loan Type</label>
                    <select 
                      value={loanApplication.loanType}
                      onChange={(e) => setLoanApplication({...loanApplication, loanType: e.target.value})}
                      className="w-full border border-gray-200 rounded-xl p-3 focus:border-blue-500 outline-none"
                    >
                      <option value="personal">Personal Loan</option>
                      <option value="home">Home Loan</option>
                      <option value="car">Car Loan</option>
                      <option value="education">Education Loan</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Loan Amount (₹)</label>
                    <input
                      type="number"
                      value={loanApplication.amount}
                      onChange={(e) => setLoanApplication({...loanApplication, amount: e.target.value})}
                      placeholder="Enter loan amount"
                      className="w-full border border-gray-200 rounded-xl p-3 focus:border-blue-500 outline-none"
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Max eligible: ₹{(accounts[selectedAccount]?.balance * 2)?.toLocaleString('en-IN')}
                    </p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Tenure (Months)</label>
                    <select 
                      value={loanApplication.tenure}
                      onChange={(e) => setLoanApplication({...loanApplication, tenure: e.target.value})}
                      className="w-full border border-gray-200 rounded-xl p-3 focus:border-blue-500 outline-none"
                    >
                      <option value="12">12 Months</option>
                      <option value="24">24 Months</option>
                      <option value="36">36 Months</option>
                      <option value="48">48 Months</option>
                      <option value="60">60 Months</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Purpose</label>
                    <textarea
                      value={loanApplication.purpose}
                      onChange={(e) => setLoanApplication({...loanApplication, purpose: e.target.value})}
                      placeholder="Reason for loan"
                      className="w-full border border-gray-200 rounded-xl p-3 h-20 resize-none focus:border-blue-500 outline-none"
                    />
                  </div>

                  <button 
                    onClick={handleLoanApplication}
                    disabled={!loanApplication.amount || !loanApplication.purpose.trim()}
                    className="w-full bg-orange-600 text-white py-3 rounded-xl font-semibold !rounded-button disabled:bg-gray-300"
                  >
                    Submit Application
                  </button>
                </div>
              </>
            )}

            {/* Success Modals */}
            {modalType === 'checkbook-success' && (
              <div className="p-6 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-check-line text-green-600 text-2xl"></i>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Request Submitted!</h3>
                <p className="text-gray-600 text-sm mb-6">
                  Your checkbook request has been submitted successfully. You'll receive it within 7 working days.
                </p>
                <button 
                  onClick={() => setShowModal(false)}
                  className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold !rounded-button"
                >
                  Done
                </button>
              </div>
            )}

            {modalType === 'card-success' && (
              <div className="p-6 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-check-line text-green-600 text-2xl"></i>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Action Successful!</h3>
                <p className="text-gray-600 text-sm mb-6">
                  Your card status has been updated successfully.
                </p>
                <button 
                  onClick={() => setShowModal(false)}
                  className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold !rounded-button"
                >
                  Done
                </button>
              </div>
            )}

            {modalType === 'loan-success' && (
              <div className="p-6 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-check-line text-green-600 text-2xl"></i>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Application Submitted!</h3>
                <p className="text-gray-600 text-sm mb-6">
                  Your loan application is under review. We'll contact you within 2 business days.
                </p>
                <button 
                  onClick={() => setShowModal(false)}
                  className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold !rounded-button"
                >
                  Done
                </button>
              </div>
            )}

          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 w-full bg-white border-t border-gray-100">
        <div className="grid grid-cols-4 py-2">
          <Link href="/" className="flex flex-col items-center py-2 px-1">
            <div className="w-6 h-6 flex items-center justify-center mb-1">
              <i className="ri-home-5-line text-gray-400 text-lg"></i>
            </div>
            <span className="text-xs text-gray-400">Home</span>
          </Link>
          <Link href="/accounts" className="flex flex-col items-center py-2 px-1">
            <div className="w-6 h-6 flex items-center justify-center mb-1">
              <i className="ri-bank-card-fill text-blue-600 text-lg"></i>
            </div>
            <span className="text-xs text-blue-600 font-medium">Accounts</span>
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
