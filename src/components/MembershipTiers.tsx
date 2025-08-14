import React from 'react';
import { ArrowRight } from 'lucide-react';

const MembershipTiers = () => {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center justify-items-center">
          {/* Left Side - Image */}
          <div className="order-2 lg:order-1">
            <div className="relative max-w-xs mx-auto">
              <img 
                src="https://images.pexels.com/photos/259100/pexels-photo-259100.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop" 
                alt="Enrich Credit Cards - Blue, Silver, Gold, Platinum" 
                className="w-full rounded-lg shadow-lg max-w-xs"
              />
              {/* Overlay with card tier labels */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent rounded-lg"></div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl lg:text-4xl font-bold text-blue-900 mb-6 leading-tight text-center">
              Our Tiers: Your gateway to unmatched benefits
            </h2>
            
            <div className="mb-8 text-center">
              <p className="text-gray-700 text-lg leading-relaxed max-w-lg mx-auto">
                Unlock exclusive benefits and personalised perks as you progress through our tiers. 
                From complimentary chauffeur services and access to our luxury lounges, explore travel like never before.
              </p>
            </div>
            
            <div className="text-center">
              <a 
              href="https://enrich.malaysiaairlines.com/enrich/about-enrich/membership.html"
              className="inline-flex items-center space-x-3 bg-blue-900 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-800 transition-colors duration-200 transform hover:scale-105"
              >
              <span>See Tier Benefits</span>
              <ArrowRight size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MembershipTiers;