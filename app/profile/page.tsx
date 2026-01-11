
'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Profile() {
  const [showAccountDetails, setShowAccountDetails] = useState(false);

  const profileData = {
    name: 'Nayan Sen',
    phone: '+91 98765 43210',
    email: 'nayan.sen@gmail.com',
    address: 'Sector 15, Noida, Uttar Pradesh 201301',
    memberSince: 'January 2020',
    kycStatus: 'Verified'
  };

  const menuItems = [
    { name: 'Account Settings', icon: 'ri-settings-line', color: 'blue' },
    { name: 'Transaction History', icon: 'ri-history-line', color: 'green' },
    { name: 'Cards Management', icon: 'ri-bank-card-line', color: 'purple' },
    { name: 'Security & Privacy', icon: 'ri-shield-line', color: 'red' },
    { name: 'Notifications', icon: 'ri-notification-line', color: 'yellow' },
    { name: 'Help & Support', icon: 'ri-customer-service-line', color: 'indigo' }
  ];

  const quickStats = [
    { label: 'Total Balance', value: '₹10,47,532', icon: 'ri-wallet-line', color: 'green' },
    { label: 'This Month Spent', value: '₹45,250', icon: 'ri-shopping-cart-line', color: 'red' },
    { label: 'Investment Value', value: '₹4,56,750', icon: 'ri-line-chart-line', color: 'blue' },
    { label: 'Saved This Month', value: '₹2,22,670', icon: 'ri-save-line', color: 'purple' }
  ];

  const colorBgMap = {
    green: 'bg-green-100',
    red: 'bg-red-100',
    blue: 'bg-blue-100',
    purple: 'bg-purple-100',
    indigo: 'bg-indigo-100',
    yellow: 'bg-yellow-100',
    gray: 'bg-gray-100',
    orange: 'bg-orange-100'
  };
  const colorTextMap = {
    green: 'text-green-600',
    red: 'text-red-600',
    blue: 'text-blue-600',
    purple: 'text-purple-600',
    indigo: 'text-indigo-600',
    yellow: 'text-yellow-600',
    gray: 'text-gray-600',
    orange: 'text-orange-600'
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Navigation Bar */}
      <div className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-gray-100 z-50">
        <div className="flex items-center justify-between px-6 py-4">
          <Link href="/" className="w-6 h-6 flex items-center justify-center">
            <i className="ri-arrow-left-line text-gray-600 text-xl"></i>
          </Link>
          <h1 className="text-lg font-semibold text-gray-900">Profile</h1>
          <button className="w-6 h-6 flex items-center justify-center">
            <i className="ri-edit-line text-gray-600 text-xl"></i>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-20 pb-24 px-6">
        {/* Profile Header */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 mb-8 text-white shadow-lg">
          <div className="flex items-center mb-4">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mr-4">
              <span className="text-2xl font-bold">AR</span>
            </div>
            <div>
              <h2 className="text-xl font-bold">{profileData.name}</h2>
              <p className="text-blue-100">{profileData.phone}</p>
              <p className="text-blue-100 text-sm">{profileData.email}</p>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">Member since</p>
              <p className="font-semibold">{profileData.memberSince}</p>
            </div>
            <div className="text-right">
              <p className="text-blue-100 text-sm">KYC Status</p>
              <div className="flex items-center">
                <span className="bg-green-500 text-white px-2 py-1 rounded-full text-xs font-medium mr-1">
                  {profileData.kycStatus}
                </span>
                <i className="ri-verified-badge-line text-green-300"></i>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Financial Overview</h2>
          <div className="grid grid-cols-2 gap-4">
            {quickStats.map((stat, index) => (
              <div key={index} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
                <div className="flex items-center mb-2">
                  <div className={`w-8 h-8 ${colorBgMap[stat.color as keyof typeof colorBgMap]} rounded-full flex items-center justify-center mr-2`}>
                    <i className={`${stat.icon} ${colorTextMap[stat.color as keyof typeof colorTextMap]} text-sm`}></i>
                  </div>
                </div>
                <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
                <p className="font-bold text-gray-900">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Account Information */}
        <div className="bg-white rounded-2xl p-6 mb-8 shadow-sm border border-gray-100">
          <div
            onClick={() => setShowAccountDetails(!showAccountDetails)}
            className="flex items-center justify-between cursor-pointer"
          >
            <h3 className="font-semibold text-gray-900">Account Information</h3>
            <i className={`ri-arrow-${showAccountDetails ? 'up' : 'down'}-s-line text-gray-400`}></i>
          </div>

          {showAccountDetails && (
            <div className="mt-4 space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-500">Full Name</span>
                <span className="font-medium text-gray-900">{profileData.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Phone</span>
                <span className="font-medium text-gray-900">{profileData.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Email</span>
                <span className="font-medium text-gray-900">{profileData.email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Address</span>
                <span className="font-medium text-gray-900 text-right max-w-48">{profileData.address}</span>
              </div>
            </div>
          )}
        </div>

        {/* Menu Options */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Settings</h2>
          <div className="space-y-3">
            <Link href="/profile/settings" className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 cursor-pointer hover:border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                    <i className="ri-settings-line text-blue-600"></i>
                  </div>
                  <span className="font-medium text-gray-900">Account Settings</span>
                </div>
                <i className="ri-arrow-right-s-line text-gray-400"></i>
              </div>
            </Link>

            <Link href="/profile/transaction-history" className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 cursor-pointer hover:border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                    <i className="ri-history-line text-green-600"></i>
                  </div>
                  <span className="font-medium text-gray-900">Transaction History</span>
                </div>
                <i className="ri-arrow-right-s-line text-gray-400"></i>
              </div>
            </Link>

            <Link href="/profile/cards" className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 cursor-pointer hover:border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                    <i className="ri-bank-card-line text-purple-600"></i>
                  </div>
                  <span className="font-medium text-gray-900">Cards Management</span>
                </div>
                <i className="ri-arrow-right-s-line text-gray-400"></i>
              </div>
            </Link>

            <Link href="/profile/security" className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 cursor-pointer hover:border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center mr-3">
                    <i className="ri-shield-line text-red-600"></i>
                  </div>
                  <span className="font-medium text-gray-900">Security & Privacy</span>
                </div>
                <i className="ri-arrow-right-s-line text-gray-400"></i>
              </div>
            </Link>

            <Link href="/profile/notifications" className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 cursor-pointer hover:border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center mr-3">
                    <i className="ri-notification-line text-yellow-600"></i>
                  </div>
                  <span className="font-medium text-gray-900">Notifications</span>
                </div>
                <i className="ri-arrow-right-s-line text-gray-400"></i>
              </div>
            </Link>

            <Link href="/profile/help" className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 cursor-pointer hover:border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center mr-3">
                    <i className="ri-customer-service-line text-indigo-600"></i>
                  </div>
                  <span className="font-medium text-gray-900">Help & Support</span>
                </div>
                <i className="ri-arrow-right-s-line text-gray-400"></i>
              </div>
            </Link>
          </div>
        </div>

        {/* App Information */}
        <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-6 border border-purple-100">
          <div className="text-center">
            <div className="font-[\'Pacifico\'] text-blue-600 text-2xl mb-2">NSI BANK</div>
            <p className="text-gray-600 text-sm mb-4">AI powered banking system</p>
            <div className="flex justify-center space-x-4 text-sm text-gray-500">
              <span>Version 2.1.0</span>
              <span>•</span>
              <span>Terms & Conditions</span>
            </div>
          </div>
        </div>

        {/* Logout Button */}
        <button className="w-full mt-6 bg-red-50 border border-red-200 text-red-600 py-4 px-6 rounded-xl font-semibold !rounded-button">
          Logout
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
              <i className="ri-user-fill text-blue-600 text-lg"></i>
            </div>
            <span className="text-xs text-blue-600 font-medium">Profile</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
