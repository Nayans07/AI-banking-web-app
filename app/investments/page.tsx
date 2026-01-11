'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Investments() {
  const [selectedTab, setSelectedTab] = useState('portfolio');
  const [investments, setInvestments] = useState([]);
  const [portfolioData, setPortfolioData] = useState({
    totalValue: 456750.80,
    totalInvested: 420000,
    totalGains: 36750.80,
    gainsPercentage: 8.75
  });

  // SIP Modal states
  const [showSIPModal, setShowSIPModal] = useState(false);
  const [sipData, setSipData] = useState({
    fund: '',
    amount: '',
    frequency: 'monthly',
    date: '1',
    duration: '12'
  });

  // One Time Investment Modal states
  const [showInvestModal, setShowInvestModal] = useState(false);
  const [investData, setInvestData] = useState({
    fund: '',
    amount: '',
    type: 'lumpsum'
  });

  // Load investments from localStorage or set defaults
  useEffect(() => {
    const savedInvestments = localStorage.getItem('investments');
    if (savedInvestments) {
      const parsedInvestments = JSON.parse(savedInvestments);
      setInvestments(parsedInvestments);
      
      // Recalculate portfolio data
      const totalInvested = parsedInvestments.reduce((sum, inv) => sum + inv.invested, 0);
      const totalValue = parsedInvestments.reduce((sum, inv) => sum + inv.current, 0);
      const totalGains = totalValue - totalInvested;
      const gainsPercentage = totalInvested > 0 ? (totalGains / totalInvested) * 100 : 0;
      
      setPortfolioData({
        totalValue,
        totalInvested,
        totalGains,
        gainsPercentage
      });
    } else {
      const defaultInvestments = [
        {
          id: 1,
          name: 'SBI Bluechip Fund',
          type: 'Mutual Fund',
          invested: 85000,
          current: 92500,
          returns: 8.82,
          units: 1250.45
        },
        {
          id: 2,
          name: 'HDFC Top 50 Fund',
          type: 'Mutual Fund', 
          invested: 65000,
          current: 71200,
          returns: 9.54,
          units: 980.32
        },
        {
          id: 3,
          name: 'Adani Industries',
          type: 'Equity',
          invested: 120000,
          current: 128400,
          returns: 7.0,
          units: 52
        },
        {
          id: 4,
          name: 'Gold ETF',
          type: 'ETF',
          invested: 95000,
          current: 98650,
          returns: 3.84,
          units: 185.5
        },
        {
          id: 5,
          name: 'PPF Account',
          type: 'Tax Saving',
          invested: 55000,
          current: 66000,
          returns: 20.0,
          units: 1
        }
      ];
      setInvestments(defaultInvestments);
      localStorage.setItem('investments', JSON.stringify(defaultInvestments));
    }
  }, []);

  const recommendations = [
    {
      name: 'Yes Small Cap Fund',
      type: 'Mutual Fund',
      risk: 'High',
      expectedReturn: '12-15%',
      minInvestment: 5000
    },
    {
      name: 'BOI Pru Balanced Fund',
      type: 'Hybrid Fund',
      risk: 'Medium',
      expectedReturn: '8-12%',
      minInvestment: 1000
    },
    {
      name: 'NSE IT Index',
      type: 'Index Fund',
      risk: 'Medium',
      expectedReturn: '10-14%',
      minInvestment: 5000
    }
  ];

  const availableFunds = [
    'SBI Bluechip Fund',
    'HDFC Top 50 Fund',
    'Yes Small Cap Fund',
    'BOI Pru Balanced Fund',
    'NSE IT Index',
    'Kotak Emerging Equity',
    'Mirae Asset Large Cap'
  ];

  const handleInvestNow = (recommendation) => {
    // Simulate investing minimum amount in the recommended fund
    const newInvestment = {
      id: investments.length + 1,
      name: recommendation.name,
      type: recommendation.type,
      invested: recommendation.minInvestment,
      current: recommendation.minInvestment, // Starting value same as invested
      returns: 0,
      units: recommendation.minInvestment / 100 // Assume ₹100 per unit
    };

    const updatedInvestments = [...investments, newInvestment];
    setInvestments(updatedInvestments);
    localStorage.setItem('investments', JSON.stringify(updatedInvestments));

    // Update portfolio data
    updatePortfolioData(updatedInvestments);
    alert(`Successfully invested ₹${recommendation.minInvestment.toLocaleString('en-IN')} in ${recommendation.name}!`);
  };

  const handleSIPSubmit = () => {
    if (!sipData.fund || !sipData.amount) {
      alert('Please fill all required fields');
      return;
    }

    const amount = parseFloat(sipData.amount);
    if (amount < 500) {
      alert('Minimum SIP amount is ₹500');
      return;
    }

    // Save SIP to localStorage
    const savedSIPs = JSON.parse(localStorage.getItem('activeSIPs') || '[]');
    const newSIP = {
      id: savedSIPs.length + 1,
      fund: sipData.fund,
      amount: amount,
      frequency: sipData.frequency,
      date: sipData.date,
      duration: sipData.duration,
      startDate: new Date().toISOString(),
      status: 'Active'
    };
    
    savedSIPs.push(newSIP);
    localStorage.setItem('activeSIPs', JSON.stringify(savedSIPs));

    // Also add initial investment to portfolio
    const newInvestment = {
      id: investments.length + 1,
      name: sipData.fund,
      type: 'Mutual Fund (SIP)',
      invested: amount,
      current: amount,
      returns: 0,
      units: amount / 100
    };

    const updatedInvestments = [...investments, newInvestment];
    setInvestments(updatedInvestments);
    localStorage.setItem('investments', JSON.stringify(updatedInvestments));
    updatePortfolioData(updatedInvestments);

    alert(`SIP started successfully! ₹${amount.toLocaleString('en-IN')} will be invested ${sipData.frequency} in ${sipData.fund}`);
    setSipData({ fund: '', amount: '', frequency: 'monthly', date: '1', duration: '12' });
    setShowSIPModal(false);
  };

  const handleOneTimeInvestment = () => {
    if (!investData.fund || !investData.amount) {
      alert('Please fill all required fields');
      return;
    }

    const amount = parseFloat(investData.amount);
    if (amount < 1000) {
      alert('Minimum investment amount is ₹1,000');
      return;
    }

    // Check if fund already exists in portfolio
    const existingInvestmentIndex = investments.findIndex(inv => inv.name === investData.fund);
    let updatedInvestments;

    if (existingInvestmentIndex >= 0) {
      // Add to existing investment
      updatedInvestments = [...investments];
      updatedInvestments[existingInvestmentIndex].invested += amount;
      updatedInvestments[existingInvestmentIndex].current += amount;
      updatedInvestments[existingInvestmentIndex].units += amount / 100;
    } else {
      // Create new investment
      const newInvestment = {
        id: investments.length + 1,
        name: investData.fund,
        type: 'Mutual Fund',
        invested: amount,
        current: amount,
        returns: 0,
        units: amount / 100
      };
      updatedInvestments = [...investments, newInvestment];
    }

    setInvestments(updatedInvestments);
    localStorage.setItem('investments', JSON.stringify(updatedInvestments));
    updatePortfolioData(updatedInvestments);

    // Save transaction
    const transactions = JSON.parse(localStorage.getItem('transactions') || '[]');
    transactions.unshift({
      id: transactions.length + 1,
      type: 'Debit',
      description: `Investment in ${investData.fund}`,
      amount: amount,
      date: new Date().toISOString(),
      icon: 'ri-line-chart-line',
      account: 'Primary Account',
      note: 'Investment Purchase'
    });
    localStorage.setItem('transactions', JSON.stringify(transactions));

    alert(`Successfully invested ₹${amount.toLocaleString('en-IN')} in ${investData.fund}!`);
    setInvestData({ fund: '', amount: '', type: 'lumpsum' });
    setShowInvestModal(false);
  };

  const updatePortfolioData = (updatedInvestments) => {
    const totalInvested = updatedInvestments.reduce((sum, inv) => sum + inv.invested, 0);
    const totalValue = updatedInvestments.reduce((sum, inv) => sum + inv.current, 0);
    const totalGains = totalValue - totalInvested;
    const gainsPercentage = totalInvested > 0 ? (totalGains / totalInvested) * 100 : 0;
    
    setPortfolioData({
      totalValue,
      totalInvested,
      totalGains,
      gainsPercentage
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Navigation Bar */}
      <div className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-gray-100 z-50">
        <div className="flex items-center justify-between px-6 py-4">
          <Link href="/" className="w-6 h-6 flex items-center justify-center">
            <i className="ri-arrow-left-line text-gray-600 text-xl"></i>
          </Link>
          <h1 className="text-lg font-semibold text-gray-900">Investments</h1>
          <div className="w-6 h-6 flex items-center justify-center">
            <i className="ri-notification-line text-gray-600 text-xl"></i>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-20 pb-24 px-6">
        {/* Portfolio Summary */}
        <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl p-6 mb-8 text-white shadow-lg">
          <div className="text-center mb-4">
            <p className="text-green-100 text-sm">Total Portfolio Value</p>
            <p className="text-3xl font-bold">₹{portfolioData.totalValue.toLocaleString('en-IN')}</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <p className="text-green-100 text-sm">Invested</p>
              <p className="text-lg font-semibold">₹{portfolioData.totalInvested.toLocaleString('en-IN')}</p>
            </div>
            <div className="text-center">
              <p className="text-green-100 text-sm">Total Gains</p>
              <p className={`text-lg font-semibold ${portfolioData.totalGains >= 0 ? 'text-green-200' : 'text-red-200'}`}>
                {portfolioData.totalGains >= 0 ? '+' : ''}₹{portfolioData.totalGains.toLocaleString('en-IN')}
              </p>
            </div>
          </div>
          <div className="mt-4 text-center">
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
              portfolioData.gainsPercentage >= 0 ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
            }`}>
              {portfolioData.gainsPercentage >= 0 ? '+' : ''}{portfolioData.gainsPercentage.toFixed(2)}% Returns
            </span>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex mb-6">
          <button
            onClick={() => setSelectedTab('portfolio')}
            className={`flex-1 py-3 px-4 rounded-full mr-2 font-medium text-sm transition-all !rounded-button ${
              selectedTab === 'portfolio'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600'
            }`}
          >
            My Portfolio
          </button>
          <button
            onClick={() => setSelectedTab('recommendations')}
            className={`flex-1 py-3 px-4 rounded-full font-medium text-sm transition-all !rounded-button ${
              selectedTab === 'recommendations'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600'
            }`}
          >
            Recommendations
          </button>
        </div>

        {selectedTab === 'portfolio' ? (
          <>
            {/* Current Investments */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Your Investments</h2>
                <button className="text-blue-600 text-sm font-medium">View All</button>
              </div>
              <div className="space-y-3">
                {investments.map((investment) => (
                  <div key={investment.id} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="font-semibold text-gray-900">{investment.name}</p>
                        <p className="text-sm text-gray-500">{investment.type}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">₹{investment.current.toLocaleString('en-IN')}</p>
                        <p className={`text-sm font-medium ${(investment.current - investment.invested) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {(investment.current - investment.invested) >= 0 ? '+' : ''}₹{(investment.current - investment.invested).toLocaleString('en-IN')}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>Invested: ₹{investment.invested.toLocaleString('en-IN')}</span>
                      <span className={`font-medium ${investment.returns >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                        {investment.returns >= 0 ? '+' : ''}{investment.returns}%
                      </span>
                    </div>
                    <div className="mt-2 w-full bg-gray-200 rounded-full h-1">
                      <div 
                        className={`h-1 rounded-full ${investment.returns >= 0 ? 'bg-green-500' : 'bg-red-500'}`}
                        style={{ width: `${Math.min(Math.abs(investment.returns) * 5, 100)}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Investment Actions */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <button 
                onClick={() => setShowSIPModal(true)}
                className="bg-blue-600 text-white py-4 px-6 rounded-xl font-semibold !rounded-button"
              >
                Start SIP
              </button>
              <button 
                onClick={() => setShowInvestModal(true)}
                className="bg-white border-2 border-blue-600 text-blue-600 py-4 px-6 rounded-xl font-semibold !rounded-button"
              >
                One Time Investment
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Investment Recommendations */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Recommended for You</h2>
              <div className="space-y-4">
                {recommendations.map((rec, index) => (
                  <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="font-semibold text-gray-900">{rec.name}</p>
                        <p className="text-sm text-gray-500">{rec.type}</p>
                      </div>
                      <div className="text-right">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          rec.risk === 'High' ? 'bg-red-100 text-red-700' :
                          rec.risk === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-green-100 text-green-700'
                        }`}>
                          {rec.risk} Risk
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <p className="text-sm text-gray-500">Expected Return</p>
                        <p className="font-semibold text-green-600">{rec.expectedReturn}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500">Min. Investment</p>
                        <p className="font-semibold text-gray-900">₹{rec.minInvestment.toLocaleString('en-IN')}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleInvestNow(rec)}
                      className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white py-3 rounded-xl font-medium !rounded-button"
                    >
                      Invest Now
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Investment Goal */}
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-6 border border-purple-100">
          <div className="flex items-center mb-3">
            <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3">
              <i className="ri-target-line text-purple-600"></i>
            </div>
            <h3 className="font-semibold text-gray-900">Investment Goal</h3>
          </div>
          <p className="text-gray-700 text-sm mb-4">Target: ₹10,00,000 by Dec 2025 | Progress: {((portfolioData.totalValue / 1000000) * 100).toFixed(1)}%</p>
          <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
            <div className="bg-gradient-to-r from-purple-500 to-blue-500 h-2 rounded-full" style={{ width: `${Math.min((portfolioData.totalValue / 1000000) * 100, 100)}%` }}></div>
          </div>
          <button className="text-purple-600 font-medium text-sm !rounded-button">Update Goal</button>
        </div>
      </div>

      {/* SIP Modal */}
      {showSIPModal && (
        <div className="fixed inset-0 bg-black/50 flex items-end z-50">
          <div className="w-full bg-white rounded-t-2xl p-6 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold">Start SIP</h3>
              <button 
                onClick={() => setShowSIPModal(false)}
                className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
              >
                <i className="ri-close-line text-gray-600"></i>
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Fund *</label>
                <select
                  value={sipData.fund}
                  onChange={(e) => setSipData({...sipData, fund: e.target.value})}
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Choose a fund</option>
                  {availableFunds.map(fund => (
                    <option key={fund} value={fund}>{fund}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Monthly Amount *</label>
                <input
                  type="number"
                  value={sipData.amount}
                  onChange={(e) => setSipData({...sipData, amount: e.target.value})}
                  placeholder="Minimum ₹500"
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Frequency</label>
                <select
                  value={sipData.frequency}
                  onChange={(e) => setSipData({...sipData, frequency: e.target.value})}
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="monthly">Monthly</option>
                  <option value="quarterly">Quarterly</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Investment Date</label>
                <select
                  value={sipData.date}
                  onChange={(e) => setSipData({...sipData, date: e.target.value})}
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {Array.from({length: 28}, (_, i) => (
                    <option key={i+1} value={i+1}>{i+1}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Duration (Months)</label>
                <select
                  value={sipData.duration}
                  onChange={(e) => setSipData({...sipData, duration: e.target.value})}
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="12">12 Months</option>
                  <option value="24">24 Months</option>
                  <option value="36">36 Months</option>
                  <option value="60">60 Months</option>
                </select>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowSIPModal(false)}
                  className="flex-1 py-3 px-4 border border-gray-300 text-gray-700 rounded-xl font-medium !rounded-button"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSIPSubmit}
                  className="flex-1 py-3 px-4 bg-blue-600 text-white rounded-xl font-medium !rounded-button"
                >
                  Start SIP
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* One Time Investment Modal */}
      {showInvestModal && (
        <div className="fixed inset-0 bg-black/50 flex items-end z-50">
          <div className="w-full bg-white rounded-t-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold">One Time Investment</h3>
              <button 
                onClick={() => setShowInvestModal(false)}
                className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
              >
                <i className="ri-close-line text-gray-600"></i>
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Select Fund *</label>
                <select
                  value={investData.fund}
                  onChange={(e) => setInvestData({...investData, fund: e.target.value})}
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Choose a fund</option>
                  {availableFunds.map(fund => (
                    <option key={fund} value={fund}>{fund}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Investment Amount *</label>
                <input
                  type="number"
                  value={investData.amount}
                  onChange={(e) => setInvestData({...investData, amount: e.target.value})}
                  placeholder="Minimum ₹1,000"
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowInvestModal(false)}
                  className="flex-1 py-3 px-4 border border-gray-300 text-gray-700 rounded-xl font-medium !rounded-button"
                >
                  Cancel
                </button>
                <button
                  onClick={handleOneTimeInvestment}
                  className="flex-1 py-3 px-4 bg-blue-600 text-white rounded-xl font-medium !rounded-button"
                >
                  Invest Now
                </button>
              </div>
            </div>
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
              <i className="ri-bank-card-line text-gray-400 text-lg"></i>
            </div>
            <span className="text-xs text-gray-400">Accounts</span>
          </Link>
          <Link href="/investments" className="flex flex-col items-center py-2 px-1">
            <div className="w-6 h-6 flex items-center justify-center mb-1">
              <i className="ri-line-chart-fill text-blue-600 text-lg"></i>
            </div>
            <span className="text-xs text-blue-600 font-medium">Invest</span>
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