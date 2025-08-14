import React, { useState } from 'react';
import { ChevronDown, Instagram, Twitter, Facebook, Youtube, ArrowUp } from 'lucide-react';

const Footer = () => {
  const [openSections, setOpenSections] = useState<string[]>([]);

  const toggleSection = (section: string) => {
    setOpenSections(prev => 
      prev.includes(section) 
        ? prev.filter(s => s !== section)
        : [...prev, section]
    );
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white">
      {/* Back to Top */}
      <div className="text-center py-4 border-b border-gray-200">
        <button 
          onClick={scrollToTop}
          className="inline-flex flex-col items-center space-y-1 text-blue-600 hover:text-blue-700 transition-colors"
        >
          <ArrowUp size={24} />
          <span className="text-sm">Top</span>
        </button>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Mobile Accordion Layout */}
        <div className="lg:hidden space-y-4">
          {/* Corporate Info */}
          <div>
            <button
              onClick={() => toggleSection('corporate')}
              className="w-full flex items-center justify-between py-3 text-left font-semibold text-cyan-500"
            >
              Corporate Info
              <ChevronDown 
                size={20} 
                className={`transform transition-transform ${
                  openSections.includes('corporate') ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openSections.includes('corporate') && (
              <div className="pl-4 space-y-2">
                <a href="#" className="block py-1 text-gray-600 hover:text-blue-600">Malaysia Aviation Group</a>
                <a href="#" className="block py-1 text-gray-600 hover:text-blue-600">Corporate Governance</a>
                <a href="#" className="block py-1 text-gray-600 hover:text-blue-600">MAB Academy</a>
                <a href="#" className="block py-1 text-gray-600 hover:text-blue-600">Leadership</a>
                <a href="#" className="block py-1 text-gray-600 hover:text-blue-600">Invitation to Tenders</a>
                <a href="#" className="block py-1 text-gray-600 hover:text-blue-600">Awards</a>
                <a href="#" className="block py-1 text-gray-600 hover:text-blue-600">Careers</a>
                <a href="#" className="block py-1 text-gray-600 hover:text-blue-600">News Releases</a>
                <a href="#" className="block py-1 text-gray-600 hover:text-blue-600">About Us</a>
                <a href="#" className="block py-1 text-gray-600 hover:text-blue-600">Contact Us</a>
              </div>
            )}
          </div>

          {/* Commercial Services */}
          <div>
            <button
              onClick={() => toggleSection('commercial')}
              className="w-full flex items-center justify-between py-3 text-left font-semibold text-cyan-500"
            >
              Commercial Services
              <ChevronDown 
                size={20} 
                className={`transform transition-transform ${
                  openSections.includes('commercial') ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openSections.includes('commercial') && (
              <div className="pl-4 space-y-2">
                <a href="#" className="block py-1 text-gray-600 hover:text-blue-600">MHcorporate</a>
                <a href="#" className="block py-1 text-gray-600 hover:text-blue-600">Government Travel</a>
                <a href="#" className="block py-1 text-gray-600 hover:text-blue-600">Flight Simulator</a>
                <a href="#" className="block py-1 text-gray-600 hover:text-blue-600">Charter Services</a>
                <a href="#" className="block py-1 text-gray-600 hover:text-blue-600">MHexplorer</a>
                <a href="#" className="block py-1 text-gray-600 hover:text-blue-600">AMAL</a>
                <a href="#" className="block py-1 text-gray-600 hover:text-blue-600">Enrich BizConnect</a>
              </div>
            )}
          </div>

          {/* Exercise your rights */}
          <div>
            <button
              onClick={() => toggleSection('rights')}
              className="w-full flex items-center justify-between py-3 text-left font-semibold text-cyan-500"
            >
              Exercise your rights
              <ChevronDown 
                size={20} 
                className={`transform transition-transform ${
                  openSections.includes('rights') ? 'rotate-180' : ''
                }`}
              />
            </button>
            {openSections.includes('rights') && (
              <div className="pl-4 space-y-2">
                <a href="#" className="block">
                  <img 
                    src="https://images.pexels.com/photos/147413/twitter-facebook-together-exchange-of-information-147413.jpeg?auto=compress&cs=tinysrgb&w=120&h=60&fit=crop" 
                    alt="MAVCOM" 
                    className="h-12"
                  />
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Desktop Grid Layout */}
        <div className="hidden lg:grid lg:grid-cols-4 gap-8">
          {/* Corporate Info */}
          <div>
            <h3 className="font-semibold mb-4 text-cyan-500">Corporate Info</h3>
            <div className="space-y-2">
              <a href="#" className="block text-gray-600 hover:text-blue-600 transition-colors">Malaysia Aviation Group</a>
              <a href="#" className="block text-gray-600 hover:text-blue-600 transition-colors">Corporate Governance</a>
              <a href="#" className="block text-gray-600 hover:text-blue-600 transition-colors">MAB Academy</a>
              <a href="#" className="block text-gray-600 hover:text-blue-600 transition-colors">Leadership</a>
              <a href="#" className="block text-gray-600 hover:text-blue-600 transition-colors">Invitation to Tenders</a>
              <a href="#" className="block text-gray-600 hover:text-blue-600 transition-colors">Awards</a>
              <a href="#" className="block text-gray-600 hover:text-blue-600 transition-colors">Careers</a>
              <a href="#" className="block text-gray-600 hover:text-blue-600 transition-colors">News Releases</a>
              <a href="#" className="block text-gray-600 hover:text-blue-600 transition-colors">About Us</a>
              <a href="#" className="block text-gray-600 hover:text-blue-600 transition-colors">Contact Us</a>
            </div>
          </div>

          {/* Commercial Services */}
          <div>
            <h3 className="font-semibold mb-4 text-cyan-500">Commercial Services</h3>
            <div className="space-y-2">
              <a href="#" className="block text-gray-600 hover:text-blue-600 transition-colors">MHcorporate</a>
              <a href="#" className="block text-gray-600 hover:text-blue-600 transition-colors">Government Travel</a>
              <a href="#" className="block text-gray-600 hover:text-blue-600 transition-colors">Flight Simulator</a>
              <a href="#" className="block text-gray-600 hover:text-blue-600 transition-colors">Charter Services</a>
              <a href="#" className="block text-gray-600 hover:text-blue-600 transition-colors">MHexplorer</a>
              <a href="#" className="block text-gray-600 hover:text-blue-600 transition-colors">AMAL</a>
              <a href="#" className="block text-gray-600 hover:text-blue-600 transition-colors">Enrich BizConnect</a>
            </div>
          </div>

          {/* Empty column for spacing */}
          <div></div>

          {/* Exercise Your Rights */}
          <div>
            <h3 className="font-semibold mb-4 text-cyan-500">Exercise your rights</h3>
            <a href="#" className="inline-block">
              <img 
                src="https://images.pexels.com/photos/147413/twitter-facebook-together-exchange-of-information-147413.jpeg?auto=compress&cs=tinysrgb&w=120&h=60&fit=crop" 
                alt="MAVCOM" 
                className="h-12"
              />
            </a>
          </div>
        </div>

        {/* Partner Logos and Social Media */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Partner Logos */}
            <div className="flex items-center justify-center lg:justify-start space-x-6">
              <div className="bg-white text-blue-900 px-3 py-1 rounded font-bold text-lg">
                Enrich
              </div>
              <div className="text-green-600 font-bold">MASwings</div>
              <div className="text-orange-500 font-bold">firefly</div>
            </div>

            {/* Social Media */}
            <div className="flex items-center justify-center lg:justify-end space-x-4">
              <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
                <Youtube size={24} />
              </a>
              <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
                <Twitter size={24} />
              </a>
              <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">
                <Instagram size={24} />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright and Legal Links */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <div className="text-center lg:text-left">
            <p className="text-gray-600 text-sm mb-4">
              © Malaysia Airlines Berhad Reg. No. 201401040794 (1116944-X)
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 text-sm">
              <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Legal</a>
              <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Privacy Policy</a>
              <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Accessibility</a>
              <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Terms and Conditions</a>
              <a href="#" className="text-gray-600 hover:text-blue-600 transition-colors">Sales and Service Tax</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;