
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function PayBills() {
  const [selectedCategory, setSelectedCategory] = useState('');
  const [amount, setAmount] = useState('');
  const [selectedBiller, setSelectedBiller] = useState('');
  const [selectedAccount, setSelectedAccount] = useState('primary');
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentComplete, setPaymentComplete] = useState(false);
  const [accounts, setAccounts] = useState([]);
  const router = useRouter();

  // Load accounts on component mount
  useEffect(() => {
    const defaultAccounts = [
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
    
    const savedAccounts = localStorage.getItem('accountBalances');
    if (savedAccounts) {
      setAccounts(JSON.parse(savedAccounts));
    } else {
      setAccounts(defaultAccounts);
      localStorage.setItem('accountBalances', JSON.stringify(defaultAccounts));
    }
  }, []);

  const billCategories = [
    { id: 'electricity', name: 'Electricity', icon: 'ri-flashlight-line', color: 'yellow' },
    { id: 'water', name: 'Water', icon: 'ri-drop-line', color: 'blue' },
    { id: 'gas', name: 'Gas', icon: 'ri-fire-line', color: 'orange' },
    { id: 'internet', name: 'Internet', icon: 'ri-wifi-line', color: 'purple' },
    { id: 'phone', name: 'Phone', icon: 'ri-phone-line', color: 'green' },
    { id: 'insurance', name: 'Insurance', icon: 'ri-shield-line', color: 'red' }
  ];

  const recentBills = [
    { name: 'BSES Electricity', amount: 2850, dueDate: 'Dec 25', category: 'electricity' },
    { name: 'Jio Fiber', amount: 999, dueDate: 'Dec 28', category: 'internet' },
    { name: 'Airtel Mobile', amount: 599, dueDate: 'Jan 2', category: 'phone' },
    { name: 'Indane Gas', amount: 1100, dueDate: 'Jan 5', category: 'gas' }
  ];

  const handlePayBill = () => {
    const billAmount = selectedBiller 
      ? recentBills.find(b => b.name === selectedBiller)?.amount 
      : parseFloat(amount);
    
    if (!billAmount || billAmount <= 0) return;
    
    const selectedAcc = accounts.find(acc => acc.id === selectedAccount);
    if (selectedAcc && billAmount <= selectedAcc.balance) {
      setShowConfirmation(true);
    } else {
      alert('Insufficient balance in selected account');
    }
  };

  const confirmPayment = async () => {
    setIsProcessing(true);
    
    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const billAmount = selectedBiller 
      ? recentBills.find(b => b.name === selectedBiller)?.amount 
      : parseFloat(amount);
    
    const billerName = selectedBiller || 'Bill Payment';
    
    // Update account balance
    const selectedAcc = accounts.find(acc => acc.id === selectedAccount);
    if (selectedAcc) {
      const updatedAccounts = accounts.map(acc => {
        if (acc.id === selectedAccount) {
          return { ...acc, balance: acc.balance - billAmount };
        }
        return acc;
      });
      setAccounts(updatedAccounts);
      localStorage.setItem('accountBalances', JSON.stringify(updatedAccounts));
      
      // Add transaction to history
      const newTransaction = {
        id: Date.now(),
        type: 'Debit',
        description: `Bill Payment - ${billerName}`,
        amount: billAmount,
        date: new Date().toISOString(),
        note: selectedCategory ? `Category: ${selectedCategory}` : '',
        account: selectedAcc.type,
        icon: 'ri-bill-line'
      };
      
      const existingTransactions = JSON.parse(localStorage.getItem('transactions') || '[]');
      existingTransactions.unshift(newTransaction);
      localStorage.setItem('transactions', JSON.stringify(existingTransactions));
    }
    
    setIsProcessing(false);
    setPaymentComplete(true);
    
    // Auto redirect after 3 seconds
    setTimeout(() => {
      router.push('/');
    }, 3000);
  };

  if (paymentComplete) {
    const billAmount = selectedBiller 
      ? recentBills.find(b => b.name === selectedBiller)?.amount 
      : parseFloat(amount);
    const billerName = selectedBiller || 'Bill Payment';
    
    return (
      <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex items-center justify-center px-6">
        <div className="text-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <i className="ri-check-line text-green-600 text-3xl"></i>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful!</h1>
          <p className="text-gray-600 mb-4">₹{billAmount} paid to {billerName}</p>
          <p className="text-sm text-gray-500 mb-6">Transaction ID: BP{Date.now()}</p>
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
    const billAmount = selectedBiller 
      ? recentBills.find(b => b.name === selectedBiller)?.amount 
      : parseFloat(amount);
    const billerName = selectedBiller || 'Bill Payment';
    const selectedAcc = accounts.find(acc => acc.id === selectedAccount);
    
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
        <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-lg">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-bill-line text-blue-600 text-2xl"></i>
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Confirm Payment</h2>
            <p className="text-gray-600">Review your bill payment details</p>
          </div>

          <div className="space-y-4 mb-6">
            <div className="flex justify-between">
              <span className="text-gray-600">Amount</span>
              <span className="font-semibold text-gray-900">₹{billAmount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Pay To</span>
              <span className="font-semibold text-gray-900">{billerName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">From</span>
              <span className="font-semibold text-gray-900">{selectedAcc?.type}</span>
            </div>
            {selectedCategory && (
              <div className="flex justify-between">
                <span className="text-gray-600">Category</span>
                <span className="font-semibold text-gray-900 capitalize">{selectedCategory}</span>
              </div>
            )}
            <div className="border-t pt-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Available Balance</span>
                <span className="text-green-600 font-semibold">₹{selectedAcc?.balance.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Balance After Payment</span>
                <span className="text-blue-600 font-semibold">₹{(selectedAcc?.balance - billAmount).toLocaleString('en-IN')}</span>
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
              onClick={confirmPayment}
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
  const currentAmount = selectedBiller 
    ? recentBills.find(b => b.name === selectedBiller)?.amount.toString() || ''
    : amount;

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Navigation Bar */}
      <div className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-gray-100 z-50">
        <div className="flex items-center justify-between px-6 py-4">
          <Link href="/" className="w-6 h-6 flex items-center justify-center">
            <i className="ri-arrow-left-line text-gray-600 text-xl"></i>
          </Link>
          <h1 className="text-lg font-semibold text-gray-900">Pay Bills</h1>
          <div className="w-6 h-6"></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-20 pb-24 px-6">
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

        {/* Bill Categories */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Categories</h2>
          <div className="grid grid-cols-3 gap-4">
            {billCategories.map((category) => (
              <div
                key={category.id}
                onClick={() => {
                  setSelectedCategory(category.id);
                  setSelectedBiller(''); // Clear selected biller when category changes
                }}
                className={`bg-white rounded-2xl p-4 shadow-sm border text-center cursor-pointer transition-all ${
                  selectedCategory === category.id 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-100 hover:border-gray-200'
                }`}
              >
                <div className={`w-12 h-12 bg-${category.color}-100 rounded-xl flex items-center justify-center mx-auto mb-3`}>
                  <i className={`${category.icon} text-${category.color}-600 text-xl`}></i>
                </div>
                <p className="font-medium text-gray-900 text-sm">{category.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Pay Amount - Only show if no biller selected */}
        {!selectedBiller && (
          <div className="bg-white rounded-2xl p-6 mb-8 shadow-sm border border-gray-100">
            <h3 className="font-semibold text-gray-900 mb-4">Enter Amount</h3>
            <div className="relative">
              <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 font-medium">₹</span>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0"
                className="w-full pl-8 pr-4 py-4 bg-gray-50 rounded-xl border-none text-lg font-semibold text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="grid grid-cols-4 gap-3 mt-4">
              {[500, 1000, 2000, 5000].map((preset) => (
                <button
                  key={preset}
                  onClick={() => setAmount(preset.toString())}
                  className="py-2 px-3 bg-blue-50 text-blue-600 rounded-lg font-medium text-sm !rounded-button"
                >
                  ₹{preset}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Recent Bills */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Recent Bills</h2>
            <button className="text-blue-600 text-sm font-medium">View All</button>
          </div>
          <div className="space-y-3">
            {recentBills.map((bill, index) => (
              <div
                key={index}
                onClick={() => {
                  setSelectedBiller(bill.name);
                  setSelectedCategory(bill.category);
                  setAmount(''); // Clear manual amount when biller is selected
                }}
                className={`bg-white rounded-xl p-4 shadow-sm border cursor-pointer transition-all ${
                  selectedBiller === bill.name 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-100'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                      <i className="ri-bill-line text-blue-600"></i>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{bill.name}</p>
                      <p className="text-sm text-gray-500">Due: {bill.dueDate}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-gray-900 font-semibold">₹{bill.amount.toLocaleString('en-IN')}</span>
                    <p className="text-xs text-orange-600">Pending</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pay Button */}
        <button
          onClick={handlePayBill}
          disabled={(!amount && !selectedBiller) || (selectedAcc && parseFloat(currentAmount) > selectedAcc.balance)}
          className={`w-full py-4 px-6 rounded-xl font-semibold text-lg !rounded-button ${
            (amount || selectedBiller) && selectedAcc && parseFloat(currentAmount) <= selectedAcc.balance
              ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:from-blue-600 hover:to-purple-600'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          Pay Bill {currentAmount ? `₹${parseFloat(currentAmount).toLocaleString('en-IN')}` : ''}
        </button>
      </div>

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
