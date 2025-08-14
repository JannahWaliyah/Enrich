import React, { useState } from 'react';
import { X } from 'lucide-react';

const AlertBanner = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="bg-yellow-100 text-yellow-800 px-4 py-2 text-sm border-b">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="text-red-600">⚠</span>
          <span className="font-semibold">Important Notice:</span>
          <span>There will be revision to our AmBank Enrich Visa Credit Cards Terms and Conditions effective from 1 August 2025</span>
          <a href="#" className="text-blue-600 underline hover:no-underline">Read more</a>
        </div>
        <button 
          onClick={() => setIsVisible(false)}
          className="text-yellow-600 hover:text-yellow-800"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
};

export default AlertBanner;