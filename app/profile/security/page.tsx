'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function SecurityPrivacy() {
  const [biometricEnabled, setBiometricEnabled] = useState(true);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [locationEnabled, setLocationEnabled] = useState(false);
  const [dataCollection, setDataCollection] = useState(true);

  const [showChangePassword, setShowChangePassword] = useState(false);
  const [passwordData, setPasswordData] = useState({
    current: '',
    new: '',
    confirm: ''
  });

  const handlePasswordChange = () => {
    if (passwordData.new !== passwordData.confirm) {
      alert('New passwords do not match!');
      return;
    }
    if (passwordData.new.length < 6) {
      alert('Password must be at least 6 characters long!');
      return;
    }
    alert('Password changed successfully!');
    setPasswordData({ current: '', new: '', confirm: '' });
    setShowChangePassword(false);
  };

  const securityFeatures = [
    {
      title: 'Two-Factor Authentication',
      description: 'Add extra layer of security',
      icon: 'ri-shield-check-line',
      status: 'Enabled',
      color: 'green'
    },
    {
      title: 'Biometric Login',
      description: 'Use fingerprint or face ID',
      icon: 'ri-fingerprint-line',
      status: biometricEnabled ? 'Enabled' : 'Disabled',
      color: biometricEnabled ? 'green' : 'gray',
      toggle: true,
      value: biometricEnabled,
      onChange: setBiometricEnabled
    },
    {
      title: 'Login Notifications',
      description: 'Get notified of new logins',
      icon: 'ri-notification-badge-line',
      status: notificationsEnabled ? 'Enabled' : 'Disabled',
      color: notificationsEnabled ? 'green' : 'gray',
      toggle: true,
      value: notificationsEnabled,
      onChange: setNotificationsEnabled
    }
  ];

  const privacySettings = [
    {
      title: 'Location Services',
      description: 'Use location for better services',
      icon: 'ri-map-pin-line',
      status: locationEnabled ? 'Enabled' : 'Disabled',
      color: locationEnabled ? 'green' : 'gray',
      toggle: true,
      value: locationEnabled,
      onChange: setLocationEnabled
    },
    {
      title: 'Data Collection',
      description: 'Help improve our services',
      icon: 'ri-database-line',
      status: dataCollection ? 'Enabled' : 'Disabled',
      color: dataCollection ? 'green' : 'gray',
      toggle: true,
      value: dataCollection,
      onChange: setDataCollection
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
          <h1 className="text-lg font-semibold text-gray-900">Security & Privacy</h1>
          <div className="w-6 h-6"></div>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-20 pb-24 px-6">
        {/* Security Score */}
        <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-2xl p-6 mb-8 text-white">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold">Security Score</h2>
              <p className="text-green-100 text-sm">Your account is well protected</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">85%</div>
              <div className="text-sm text-green-100">Excellent</div>
            </div>
          </div>
          <div className="w-full bg-white/20 rounded-full h-2">
            <div className="bg-white h-2 rounded-full" style={{ width: '85%' }}></div>
          </div>
        </div>

        {/* Password Section */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Password & Authentication</h3>
          
          <div className="space-y-4">
            <button 
              onClick={() => setShowChangePassword(!showChangePassword)}
              className="w-full flex items-center justify-between p-4 bg-blue-50 rounded-xl text-blue-600 !rounded-button"
            >
              <div className="flex items-center">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                  <i className="ri-lock-password-line"></i>
                </div>
                <div className="text-left">
                  <p className="font-medium">Change Password</p>
                  <p className="text-sm opacity-80">Last changed 3 months ago</p>
                </div>
              </div>
              <i className={`ri-arrow-${showChangePassword ? 'up' : 'down'}-s-line`}></i>
            </button>

            {showChangePassword && (
              <div className="p-4 bg-gray-50 rounded-xl space-y-3">
                <input
                  type="password"
                  placeholder="Current Password"
                  value={passwordData.current}
                  onChange={(e) => setPasswordData({...passwordData, current: e.target.value})}
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <input
                  type="password"
                  placeholder="New Password"
                  value={passwordData.new}
                  onChange={(e) => setPasswordData({...passwordData, new: e.target.value})}
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <input
                  type="password"
                  placeholder="Confirm New Password"
                  value={passwordData.confirm}
                  onChange={(e) => setPasswordData({...passwordData, confirm: e.target.value})}
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <div className="flex gap-3">
                  <button 
                    onClick={() => setShowChangePassword(false)}
                    className="flex-1 py-2 px-4 border border-gray-300 text-gray-700 rounded-xl font-medium !rounded-button"
                  >
                    Cancel
                  </button>
                  <button 
                    onClick={handlePasswordChange}
                    className="flex-1 py-2 px-4 bg-blue-600 text-white rounded-xl font-medium !rounded-button"
                  >
                    Update
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Security Features */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Security Features</h3>
          
          <div className="space-y-4">
            {securityFeatures.map((feature, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center">
                  <div className={`w-10 h-10 bg-${feature.color}-100 rounded-full flex items-center justify-center mr-3`}>
                    <i className={`${feature.icon} text-${feature.color}-600`}></i>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{feature.title}</p>
                    <p className="text-sm text-gray-600">{feature.description}</p>
                  </div>
                </div>
                
                {feature.toggle ? (
                  <button 
                    onClick={() => feature.onChange(!feature.value)}
                    className={`w-12 h-6 rounded-full relative transition-all ${
                      feature.value ? 'bg-green-500' : 'bg-gray-300'
                    }`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all ${
                      feature.value ? 'right-0.5' : 'left-0.5'
                    }`}></div>
                  </button>
                ) : (
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    feature.color === 'green' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                  }`}>
                    {feature.status}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Privacy Settings */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Privacy Settings</h3>
          
          <div className="space-y-4">
            {privacySettings.map((setting, index) => (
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
                    setting.value ? 'bg-blue-500' : 'bg-gray-300'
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

        {/* Data Management */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Data Management</h3>
          
          <div className="space-y-3">
            <button className="w-full flex items-center p-4 bg-blue-50 rounded-xl text-blue-600 !rounded-button">
              <i className="ri-download-line mr-3"></i>
              Download My Data
            </button>

            <button className="w-full flex items-center p-4 bg-yellow-50 rounded-xl text-yellow-600 !rounded-button">
              <i className="ri-delete-bin-line mr-3"></i>
              Delete Account
            </button>

            <button className="w-full flex items-center p-4 bg-green-50 rounded-xl text-green-600 !rounded-button">
              <i className="ri-file-text-line mr-3"></i>
              Privacy Policy
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}