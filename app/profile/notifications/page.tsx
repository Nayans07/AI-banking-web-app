'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Notifications() {
  const [pushNotifications, setPushNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);

  const [transactionAlerts, setTransactionAlerts] = useState(true);
  const [billReminders, setBillReminders] = useState(true);
  const [investmentUpdates, setInvestmentUpdates] = useState(true);
  const [promotionalOffers, setPromotionalOffers] = useState(false);
  const [securityAlerts, setSecurityAlerts] = useState(true);

  const notificationSettings = [
    {
      title: 'Transaction Alerts',
      description: 'Get notified of all transactions',
      value: transactionAlerts,
      onChange: setTransactionAlerts,
      icon: 'ri-exchange-line',
      color: 'blue'
    },
    {
      title: 'Bill Reminders',
      description: 'Reminders for upcoming bills',
      value: billReminders,
      onChange: setBillReminders,
      icon: 'ri-bill-line',
      color: 'green'
    },
    {
      title: 'Investment Updates',
      description: 'Portfolio performance updates',
      value: investmentUpdates,
      onChange: setInvestmentUpdates,
      icon: 'ri-line-chart-line',
      color: 'purple'
    },
    {
      title: 'Promotional Offers',
      description: 'Special deals and offers',
      value: promotionalOffers,
      onChange: setPromotionalOffers,
      icon: 'ri-gift-line',
      color: 'orange'
    },
    {
      title: 'Security Alerts',
      description: 'Login and security notifications',
      value: securityAlerts,
      onChange: setSecurityAlerts,
      icon: 'ri-shield-line',
      color: 'red'
    }
  ];

  const recentNotifications = [
    {
      id: 1,
      title: 'Transaction Alert',
      message: 'Debited ₹2,500 from Primary Account',
      time: '2 minutes ago',
      icon: 'ri-arrow-up-line',
      color: 'red',
      read: false
    },
    {
      id: 2,
      title: 'Investment Update',
      message: 'Your portfolio gained ₹1,250 today',
      time: '1 hour ago',
      icon: 'ri-trending-up-line',
      color: 'green',
      read: false
    },
    {
      id: 3,
      title: 'Bill Reminder',
      message: 'Electricity bill due tomorrow',
      time: '3 hours ago',
      icon: 'ri-bill-line',
      color: 'orange',
      read: true
    },
    {
      id: 4,
      title: 'Security Alert',
      message: 'New device login detected',
      time: '1 day ago',
      icon: 'ri-shield-line',
      color: 'red',
      read: true
    }
  ];

  const deliveryMethods = [
    {
      name: 'Push Notifications',
      description: 'Instant notifications on your device',
      value: pushNotifications,
      onChange: setPushNotifications,
      icon: 'ri-notification-line'
    },
    {
      name: 'Email Notifications',
      description: 'Receive updates via email',
      value: emailNotifications,
      onChange: setEmailNotifications,
      icon: 'ri-mail-line'
    },
    {
      name: 'SMS Notifications',
      description: 'Text messages for critical alerts',
      value: smsNotifications,
      onChange: setSmsNotifications,
      icon: 'ri-message-line'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Navigation Bar */}
      <div className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-gray-100 z-50">
        <div className="flex items-center justify-between px-6 py-4">
          <Link href="/profile" className="w-6 h-6 flex items-center justify-center">
            <i className="ri-arrow-left-line text-gray-600 text-xl"></i>
          </Link>
          <h1 className="text-lg font-semibold text-gray-900">Notifications</h1>
          <button className="w-6 h-6 flex items-center justify-center">
            <i className="ri-settings-line text-gray-600 text-xl"></i>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-20 pb-24 px-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
            <p className="text-2xl font-bold text-blue-600">{recentNotifications.filter(n => !n.read).length}</p>
            <p className="text-xs text-gray-500">Unread</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
            <p className="text-2xl font-bold text-green-600">{notificationSettings.filter(n => n.value).length}</p>
            <p className="text-xs text-gray-500">Active</p>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-sm border border-gray-100">
            <p className="text-2xl font-bold text-gray-900">{recentNotifications.length}</p>
            <p className="text-xs text-gray-500">Total</p>
          </div>
        </div>

        {/* Recent Notifications */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Recent Notifications</h3>
            <button className="text-blue-600 text-sm font-medium">Mark All Read</button>
          </div>
          
          <div className="space-y-3">
            {recentNotifications.map((notification) => (
              <div key={notification.id} className={`p-4 rounded-xl border ${
                notification.read ? 'bg-gray-50 border-gray-100' : 'bg-blue-50 border-blue-100'
              }`}>
                <div className="flex items-start">
                  <div className={`w-10 h-10 bg-${notification.color}-100 rounded-full flex items-center justify-center mr-3 mt-1`}>
                    <i className={`${notification.icon} text-${notification.color}-600 text-sm`}></i>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-medium text-gray-900">{notification.title}</p>
                        <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                      </div>
                      {!notification.read && (
                        <div className="w-2 h-2 bg-blue-600 rounded-full ml-2 mt-2"></div>
                      )}
                    </div>
                    <p className="text-xs text-gray-400 mt-2">{notification.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Delivery Methods */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Delivery Methods</h3>
          
          <div className="space-y-4">
            {deliveryMethods.map((method, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                    <i className={`${method.icon} text-blue-600`}></i>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{method.name}</p>
                    <p className="text-sm text-gray-600">{method.description}</p>
                  </div>
                </div>
                
                <button 
                  onClick={() => method.onChange(!method.value)}
                  className={`w-12 h-6 rounded-full relative transition-all ${
                    method.value ? 'bg-blue-500' : 'bg-gray-300'
                  }`}
                >
                  <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all ${
                    method.value ? 'right-0.5' : 'left-0.5'
                  }`}></div>
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Notification Types */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Notification Types</h3>
          
          <div className="space-y-4">
            {notificationSettings.map((setting, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center">
                  <div className={`w-10 h-10 bg-${setting.color}-100 rounded-full flex items-center justify-center mr-3`}>
                    <i className={`${setting.icon} text-${setting.color}-600`}></i>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{setting.title}</p>
                    <p className="text-sm text-gray-600">{setting.description}</p>
                  </div>
                </div>
                
                <button 
                  onClick={() => setting.onChange(!setting.value)}
                  className={`w-12 h-6 rounded-full relative transition-all ${
                    setting.value ? `bg-${setting.color}-500` : 'bg-gray-300'
                  }`}
                >
                  <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all ${
                    setting.value ? 'right-0.5' : 'left-0.5'
                  }`}></div>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}