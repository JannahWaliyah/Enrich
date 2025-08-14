import React, { useState } from 'react';
import { Search, User, ChevronDown, Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isCountryMenuOpen, setIsCountryMenuOpen] = useState(false);

  return (
    <header className="bg-blue-900 text-white relative">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <div className="bg-white text-blue-900 px-3 py-1 rounded font-bold text-lg">
                Enrich
              </div>
              <div className="text-xs">by</div>
            </div>
            <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">oneworld</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <a href="#" className="hover:underline transition-all duration-200">About us</a>
            <a href="#" className="hover:underline transition-all duration-200">Partners</a>
            <a href="#" className="hover:underline transition-all duration-200">Products</a>
            <a href="#" className="hover:underline transition-all duration-200">Promotions</a>
            <a href="#" className="hover:underline transition-all duration-200">News</a>
            <a href="#" className="hover:underline transition-all duration-200">For Business</a>
            <span className="text-gray-300">|</span>
            <a href="#" className="hover:underline transition-all duration-200">Malaysia Airlines</a>
          </nav>

          {/* Right Side Controls */}
          <div className="flex items-center space-x-4">
            {/* Search */}
            <button className="hover:bg-blue-700 p-2 rounded-lg transition-colors">
              <Search size={20} />
            </button>

            {/* Country Selector */}
            <div className="relative">
              <button 
                onClick={() => setIsCountryMenuOpen(!isCountryMenuOpen)}
                className="flex items-center space-x-2 hover:bg-blue-700 p-2 rounded-lg transition-colors"
              >
                <div className="w-6 h-4 bg-red-500 rounded"></div>
                <span className="text-sm">En</span>
                <ChevronDown size={16} />
              </button>
              
              {isCountryMenuOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white text-gray-800 rounded-lg shadow-lg z-50">
                  <div className="p-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Country / Region</label>
                        <select className="w-full border rounded px-3 py-2">
                          <option>Malaysia</option>
                          <option>Singapore</option>
                          <option>Thailand</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Language</label>
                        <select className="w-full border rounded px-3 py-2">
                          <option>English</option>
                          <option>Bahasa Malaysia</option>
                        </select>
                      </div>
                    </div>
                    <button className="w-full bg-blue-600 text-white py-2 rounded mt-4 hover:bg-blue-700 transition-colors">
                      Select
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Login/Signup */}
            <div className="hidden lg:flex items-center space-x-2">
              <button className="text-white hover:underline">Log In / Sign Up</button>
            </div>

            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden hover:bg-blue-700 p-2 rounded-lg transition-colors"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden fixed inset-0 bg-blue-900 z-40 p-4">
            <div className="flex justify-between items-center mb-8">
              <div className="flex items-center space-x-2">
                <div className="bg-white text-blue-900 px-3 py-1 rounded font-bold text-lg">
                  Enrich
                </div>
              </div>
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="text-white hover:bg-blue-700 p-2 rounded-lg"
              >
                <X size={24} />
              </button>
            </div>
            <nav className="space-y-6">
              <a href="#" className="block text-xl hover:text-blue-200">About us</a>
              <a href="#" className="block text-xl hover:text-blue-200">Partners</a>
              <a href="#" className="block text-xl hover:text-blue-200">Products</a>
              <a href="#" className="block text-xl hover:text-blue-200">Promotions</a>
              <a href="#" className="block text-xl hover:text-blue-200">News</a>
              <a href="#" className="block text-xl hover:text-blue-200">For Business</a>
              <a href="#" className="block text-xl hover:text-blue-200">Malaysia Airlines</a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;