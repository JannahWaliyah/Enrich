import React from 'react';
import { Smartphone } from 'lucide-react';

const AppDownload = () => {
  return (
    <div className="bg-gray-100 py-12">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between bg-white rounded-lg p-8 shadow-xl">
          <div className="flex items-center space-x-6">
            <div className="flex-shrink-0">
              <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center">
                <Smartphone className="text-white" size={32} />
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                An App for all your travel and lifestyle needs.
              </h3>
              <p className="text-gray-600">
                Access Enrich anytime, anywhere. Download now.
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <a href="#" className="hover:opacity-80 transition-opacity">
              <div className="bg-black text-white px-4 py-2 rounded-lg flex items-center space-x-2">
                <span className="text-sm">Download on the</span>
                <span className="font-bold">App Store</span>
              </div>
            </a>
            <a href="#" className="hover:opacity-80 transition-opacity">
              <div className="bg-black text-white px-4 py-2 rounded-lg flex items-center space-x-2">
                <span className="text-sm">GET IT ON</span>
                <span className="font-bold">Google Play</span>
              </div>
            </a>
            <a href="#" className="hover:opacity-80 transition-opacity">
              <div className="bg-black text-white px-4 py-2 rounded-lg flex items-center space-x-2">
                <span className="text-sm">EXPLORE IT ON</span>
                <span className="font-bold">AppGallery</span>
              </div>
            </a>
          </div>
          
          <div className="hidden lg:block">
            <img 
              src="https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=200&h=150&fit=crop" 
              alt="Mobile App Preview" 
              className="h-32"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppDownload;