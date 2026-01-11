'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function AccountSettings() {
  const [personalInfo, setPersonalInfo] = useState({
    fullName: 'Nayan Sen',
    email: 'nayan.sen@gmail.com',
    phone: '+91 98765 43210',
    dateOfBirth: '1993-00-07',
    address: 'Sector 15, Noida, Uttar Pradesh 201301'
  });

  const [isEditing, setIsEditing] = useState(false);
  const [tempInfo, setTempInfo] = useState({...personalInfo});

  const handleSave = () => {
    setPersonalInfo(tempInfo);
    setIsEditing(false);
    // Here you would typically save to backend
    alert('Profile updated successfully!');
  };

  const handleCancel = () => {
    setTempInfo({...personalInfo});
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Navigation Bar */}
      <div className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-gray-100 z-50">
        <div className="flex items-center justify-between px-6 py-4">
          <Link href="/profile" className="w-6 h-6 flex items-center justify-center">
            <i className="ri-arrow-left-line text-gray-600 text-xl"></i>
          </Link>
          <h1 className="text-lg font-semibold text-gray-900">Account Settings</h1>
          <button 
            onClick={() => setIsEditing(!isEditing)}
            className="w-6 h-6 flex items-center justify-center"
          >
            <i className={`${isEditing ? 'ri-close-line' : 'ri-edit-line'} text-gray-600 text-xl`}></i>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-20 pb-24 px-6">
        {/* Personal Information */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Personal Information</h2>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
              {isEditing ? (
                <input
                  type="text"
                  value={tempInfo.fullName}
                  onChange={(e) => setTempInfo({...tempInfo, fullName: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-blue-500"
                />
              ) : (
                <p className="px-4 py-3 bg-gray-50 rounded-xl text-gray-900">{personalInfo.fullName}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
              {isEditing ? (
                <input
                  type="email"
                  value={tempInfo.email}
                  onChange={(e) => setTempInfo({...tempInfo, email: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-blue-500"
                />
              ) : (
                <p className="px-4 py-3 bg-gray-50 rounded-xl text-gray-900">{personalInfo.email}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
              {isEditing ? (
                <input
                  type="tel"
                  value={tempInfo.phone}
                  onChange={(e) => setTempInfo({...tempInfo, phone: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-blue-500"
                />
              ) : (
                <p className="px-4 py-3 bg-gray-50 rounded-xl text-gray-900">{personalInfo.phone}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth</label>
              {isEditing ? (
                <input
                  type="date"
                  value={tempInfo.dateOfBirth}
                  onChange={(e) => setTempInfo({...tempInfo, dateOfBirth: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-blue-500"
                />
              ) : (
                <p className="px-4 py-3 bg-gray-50 rounded-xl text-gray-900">{new Date(personalInfo.dateOfBirth).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
              {isEditing ? (
                <textarea
                  value={tempInfo.address}
                  onChange={(e) => setTempInfo({...tempInfo, address: e.target.value})}
                  rows={3}
                  className="w-full px-4 py-3 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              ) : (
                <p className="px-4 py-3 bg-gray-50 rounded-xl text-gray-900">{personalInfo.address}</p>
              )}
            </div>
          </div>

          {isEditing && (
            <div className="flex gap-3 mt-6">
              <button
                onClick={handleCancel}
                className="flex-1 py-3 px-4 border border-gray-300 text-gray-700 rounded-xl font-semibold !rounded-button"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="flex-1 py-3 px-4 bg-blue-600 text-white rounded-xl font-semibold !rounded-button"
              >
                Save Changes
              </button>
            </div>
          )}
        </div>

        {/* Security Settings */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Security Settings</h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div>
                <p className="font-medium text-gray-900">Change Password</p>
                <p className="text-sm text-gray-600">Update your login password</p>
              </div>
              <i className="ri-arrow-right-s-line text-gray-400"></i>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div>
                <p className="font-medium text-gray-900">Two-Factor Authentication</p>
                <p className="text-sm text-gray-600">Add extra security to your account</p>
              </div>
              <div className="flex items-center">
                <span className="text-sm text-green-600 mr-2">Enabled</span>
                <div className="w-12 h-6 bg-green-500 rounded-full relative">
                  <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 right-0.5"></div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div>
                <p className="font-medium text-gray-900">PIN Change</p>
                <p className="text-sm text-gray-600">Change your transaction PIN</p>
              </div>
              <i className="ri-arrow-right-s-line text-gray-400"></i>
            </div>
          </div>
        </div>

        {/* Preferences */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Preferences</h2>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div>
                <p className="font-medium text-gray-900">Language</p>
                <p className="text-sm text-gray-600">English</p>
              </div>
              <i className="ri-arrow-right-s-line text-gray-400"></i>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div>
                <p className="font-medium text-gray-900">Currency</p>
                <p className="text-sm text-gray-600">Indian Rupee (₹)</p>
              </div>
              <i className="ri-arrow-right-s-line text-gray-400"></i>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div>
                <p className="font-medium text-gray-900">Dark Mode</p>
                <p className="text-sm text-gray-600">Switch to dark theme</p>
              </div>
              <div className="w-12 h-6 bg-gray-300 rounded-full relative">
                <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 left-0.5"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}