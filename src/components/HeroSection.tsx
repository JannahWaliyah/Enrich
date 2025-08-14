import React from 'react';

const HeroSection = () => {
  return (
    <div className="relative">
      {/* Hero Background */}
      <div 
        className="h-[500px] bg-cover bg-center relative"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1430676/pexels-photo-1430676.jpeg?auto=compress&cs=tinysrgb&w=1920&h=500&fit=crop)'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/30 to-transparent"></div>
        
        {/* Hero Content */}
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl">
              <h1 className="text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
                A world of travel.
              </h1>
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-8 leading-tight">
                A life of rewards.
              </h2>
            </div>
          </div>
        </div>

        {/* Login Banner */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-lg">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-gray-700">
                  Log in to your Enrich account to enjoy 5% off flights, personalized offers, and more. Not a member?{' '}
                  <a href="#" className="text-blue-600 font-semibold hover:underline">Sign up now</a>
                </p>
              </div>
              <button className="bg-blue-900 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-800 transition-colors ml-4">
                LOG IN
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;