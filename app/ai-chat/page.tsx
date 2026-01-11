
'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function AIChat() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi Nayan Sen! I'm your AI banking assistant. I can help you with transactions, budgeting, investment advice, and more. What would you like to know?",
      isAI: true,
      timestamp: "Just now"
    }
  ]);
  const [inputText, setInputText] = useState('');

  const quickQuestions = [
    "What's my spending this month?",
    "Show my savings goal progress", 
    "When is my next bill due?",
    "Investment recommendations"
  ];

  const handleSendMessage = () => {
    if (inputText.trim()) {
      const newMessage = {
        id: messages.length + 1,
        text: inputText,
        isAI: false,
        timestamp: "Just now"
      };
      
      setMessages([...messages, newMessage]);
      setInputText('');
      
      // Simulate AI response
      setTimeout(() => {
        const aiResponse = {
          id: messages.length + 2,
          text: "I understand you're asking about your finances. Based on your account data, I can provide detailed insights. Would you like me to analyze your spending patterns or help with a specific financial goal?",
          isAI: true,
          timestamp: "Just now"
        };
        setMessages(prev => [...prev, aiResponse]);
      }, 1000);
    }
  };

  const handleQuickQuestion = (question: string) => {
    setInputText(question);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="fixed top-0 w-full bg-white border-b border-gray-100 z-50">
        <div className="flex items-center px-6 py-4">
          <Link href="/" className="mr-4">
            <div className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-gray-600 text-xl"></i>
            </div>
          </Link>
          <div className="flex items-center">
            <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center mr-3">
              <i className="ri-robot-line text-white"></i>
            </div>
            <div>
              <h1 className="font-semibold text-gray-900">AI Assistant</h1>
              <p className="text-sm text-green-500">Online</p>
            </div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="pt-20 pb-32 px-6">
        <div className="space-y-4">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.isAI ? 'justify-start' : 'justify-end'}`}>
              <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                message.isAI 
                  ? 'bg-white text-gray-900 shadow-sm border border-gray-100' 
                  : 'bg-blue-600 text-white'
              }`}>
                <p className="text-sm">{message.text}</p>
                <p className={`text-xs mt-1 ${message.isAI ? 'text-gray-500' : 'text-blue-100'}`}>
                  {message.timestamp}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Questions */}
        {messages.length === 1 && (
          <div className="mt-8">
            <h3 className="text-sm font-medium text-gray-700 mb-3">Quick questions:</h3>
            <div className="space-y-2">
              {quickQuestions.map((question, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickQuestion(question)}
                  className="w-full text-left bg-white rounded-xl p-3 text-sm text-gray-700 border border-gray-100 !rounded-button"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="fixed bottom-0 w-full bg-white border-t border-gray-100 p-4">
        <div className="flex items-center space-x-3">
          <div className="flex-1 relative">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask me anything about your finances..."
              className="w-full bg-gray-50 rounded-full px-4 py-3 pr-12 text-sm border-none focus:ring-2 focus:ring-blue-500 focus:bg-white"
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            />
            <div className="absolute right-3 top-1/2 transform -translate-y-1/2 w-6 h-6 flex items-center justify-center">
              <i className="ri-attachment-line text-gray-400"></i>
            </div>
          </div>
          <button
            onClick={handleSendMessage}
            className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center !rounded-button"
          >
            <i className="ri-send-plane-fill text-white"></i>
          </button>
        </div>
      </div>
    </div>
  );
}
