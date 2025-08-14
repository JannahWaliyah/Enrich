import React, { useState } from 'react';
import { Plane, MapPin, Hotel, Gift, CreditCard, ArrowUpCircle, MoreHorizontal } from 'lucide-react';

const NavigationTabs = () => {
  const [activeTab, setActiveTab] = useState('flights');

  const tabs = [
    { id: 'flights', label: 'Purchase Flights', icon: Plane },
    { id: 'redeem', label: 'Redeem Flights', icon: Gift },
    { id: 'hotels', label: 'Enrich Hotels', icon: Hotel },
    { id: 'experience', label: 'Enrich Xperience', icon: MapPin },
    { id: 'money', label: 'EnrichMoney', icon: CreditCard },
    { id: 'checkin', label: 'Check-in', icon: Plane },
    { id: 'more', label: 'More', icon: MoreHorizontal, isRed: true },
  ];

  return (
    <div className="bg-white border-b border-gray-200">
      <div className="container mx-auto px-4">
        <nav className="flex space-x-8 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 px-2 border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-blue-600 hover:border-blue-300'
                } ${tab.isRed ? 'text-red-600' : ''}`}
              >
                <Icon size={18} />
                <span className="font-medium">{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default NavigationTabs;