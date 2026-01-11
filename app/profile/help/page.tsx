'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function HelpSupport() {
  const [selectedFAQ, setSelectedFAQ] = useState(null);
  const [supportTicket, setSupportTicket] = useState({
    subject: '',
    description: '',
    priority: 'medium'
  });
  const [showTicketForm, setShowTicketForm] = useState(false);

  const quickActions = [
    {
      title: 'Call Support',
      description: '24/7 Phone Support',
      icon: 'ri-phone-line',
      color: 'green',
      action: () => alert('Calling support: 1800-123-4567')
    },
    {
      title: 'Live Chat',
      description: 'Instant help available',
      icon: 'ri-message-line',
      color: 'blue',
      action: () => alert('Live chat will open in new window')
    },
    {
      title: 'Email Support',
      description: 'Get detailed help',
      icon: 'ri-mail-line',
      color: 'purple',
      action: () => setShowTicketForm(true)
    },
    {
      title: 'Visit Branch',
      description: 'Find nearest branch',
      icon: 'ri-map-pin-line',
      color: 'orange',
      action: () => alert('Opening branch locator...')
    }
  ];

  const faqs = [
    {
      id: 1,
      question: 'How do I transfer money to another account?',
      answer: 'Go to Transfer section, select recipient account, enter amount and confirm with PIN. Money will be transferred instantly within NSI BANK accounts.'
    },
    {
      id: 2,
      question: 'What should I do if my card is lost or stolen?',
      answer: 'Immediately block your card from Cards Management section or call our 24/7 helpline. You can also report it through the app and request a replacement card.'
    },
    {
      id: 3,
      question: 'How can I increase my daily transaction limit?',
      answer: 'You can request limit increase through Cards Management → Set Daily Limit or visit your nearest branch with valid ID proof.'
    },
    {
      id: 4,
      question: 'Why is my transaction failing?',
      answer: 'Transaction failures can occur due to insufficient balance, daily limit exceeded, network issues, or recipient account issues. Check your balance and limits first.'
    },
    {
      id: 5,
      question: 'How do I start investing?',
      answer: 'Visit the Investments section, browse recommended funds, select investment amount and complete KYC if required. You can start with as little as ₹1000.'
    },
    {
      id: 6,
      question: 'Is my money safe with NSI BANK?',
      answer: 'Yes, all deposits are insured up to ₹5 lakhs by DICGC. We use bank-grade security with encryption and multi-factor authentication.'
    }
  ];

  const handleSubmitTicket = () => {
    if (!supportTicket.subject || !supportTicket.description) {
      alert('Please fill all required fields');
      return;
    }
    alert('Support ticket submitted successfully! You will receive a confirmation email shortly.');
    setSupportTicket({ subject: '', description: '', priority: 'medium' });
    setShowTicketForm(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Navigation Bar */}
      <div className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-gray-100 z-50">
        <div className="flex items-center justify-between px-6 py-4">
          <Link href="/profile" className="w-6 h-6 flex items-center justify-center">
            <i className="ri-arrow-left-line text-gray-600 text-xl"></i>
          </Link>
          <h1 className="text-lg font-semibold text-gray-900">Help & Support</h1>
          <div className="w-6 h-6 flex items-center justify-center">
            <i className="ri-search-line text-gray-600 text-xl"></i>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-20 pb-24 px-6">
        {/* Support Banner */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 mb-8 text-white">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-4">
              <i className="ri-customer-service-fill text-2xl"></i>
            </div>
            <div>
              <h2 className="text-xl font-bold">Need Help?</h2>
              <p className="text-blue-100">We're here to assist you 24/7</p>
            </div>
          </div>
          <p className="text-sm text-blue-100">Average response time: 2 minutes</p>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Get Instant Help</h3>
          <div className="grid grid-cols-2 gap-4">
            {quickActions.map((action, index) => (
              <button
                key={index}
                onClick={action.action}
                className="p-4 bg-white rounded-xl shadow-sm border border-gray-100 text-left !rounded-button"
              >
                <div className={`w-12 h-12 bg-${action.color}-100 rounded-full flex items-center justify-center mb-3`}>
                  <i className={`${action.icon} text-${action.color}-600 text-xl`}></i>
                </div>
                <p className="font-medium text-gray-900">{action.title}</p>
                <p className="text-sm text-gray-600">{action.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* FAQs */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Frequently Asked Questions</h3>
          
          <div className="space-y-3">
            {faqs.map((faq) => (
              <div key={faq.id} className="border border-gray-100 rounded-xl overflow-hidden">
                <button
                  onClick={() => setSelectedFAQ(selectedFAQ === faq.id ? null : faq.id)}
                  className="w-full p-4 text-left flex items-center justify-between bg-gray-50 hover:bg-gray-100 transition-colors !rounded-button"
                >
                  <span className="font-medium text-gray-900">{faq.question}</span>
                  <i className={`ri-arrow-${selectedFAQ === faq.id ? 'up' : 'down'}-s-line text-gray-400`}></i>
                </button>
                {selectedFAQ === faq.id && (
                  <div className="p-4 bg-white border-t border-gray-100">
                    <p className="text-gray-700 text-sm leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* App Information */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">App Information</h3>
          
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-gray-600">App Version</span>
              <span className="font-medium text-gray-900">2.1.0</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Last Updated</span>
              <span className="font-medium text-gray-900">Dec 15, 2024</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Customer ID</span>
              <span className="font-medium text-gray-900">NSI123456789</span>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-gray-100 space-y-3">
            <button className="w-full text-left p-3 bg-blue-50 rounded-xl text-blue-600 !rounded-button">
              <i className="ri-file-text-line mr-3"></i>
              Terms & Conditions
            </button>
            <button className="w-full text-left p-3 bg-green-50 rounded-xl text-green-600 !rounded-button">
              <i className="ri-shield-line mr-3"></i>
              Privacy Policy
            </button>
            <button className="w-full text-left p-3 bg-purple-50 rounded-xl text-purple-600 !rounded-button">
              <i className="ri-star-line mr-3"></i>
              Rate Our App
            </button>
          </div>
        </div>
      </div>

      {/* Support Ticket Modal */}
      {showTicketForm && (
        <div className="fixed inset-0 bg-black/50 flex items-end z-50">
          <div className="w-full bg-white rounded-t-2xl p-6 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold">Submit Support Ticket</h3>
              <button 
                onClick={() => setShowTicketForm(false)}
                className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
              >
                <i className="ri-close-line text-gray-600"></i>
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subject *</label>
                <input
                  type="text"
                  value={supportTicket.subject}
                  onChange={(e) => setSupportTicket({...supportTicket, subject: e.target.value})}
                  placeholder="Brief description of your issue"
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                <select
                  value={supportTicket.priority}
                  onChange={(e) => setSupportTicket({...supportTicket, priority: e.target.value})}
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
                <textarea
                  value={supportTicket.description}
                  onChange={(e) => setSupportTicket({...supportTicket, description: e.target.value})}
                  placeholder="Please provide detailed information about your issue..."
                  rows={4}
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowTicketForm(false)}
                  className="flex-1 py-3 px-4 border border-gray-300 text-gray-700 rounded-xl font-medium !rounded-button"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmitTicket}
                  className="flex-1 py-3 px-4 bg-blue-600 text-white rounded-xl font-medium !rounded-button"
                >
                  Submit Ticket
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}