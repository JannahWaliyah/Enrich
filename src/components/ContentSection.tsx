import React from 'react';

const ContentSection = () => {
  return (
    <div className="py-16 bg-white">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl lg:text-5xl font-bold text-blue-900 mb-4">
          Extraordinary Experiences Await
        </h1>
        <h2 className="text-2xl lg:text-3xl font-semibold text-blue-900 mb-8">
          Live a Life Enriched
        </h2>
        
        <div className="max-w-4xl mx-auto mb-8">
          <p className="text-lg text-gray-700 leading-relaxed">
            Join Enrich, the award-winning Travel & Lifestyle Loyalty Programme of Malaysia Airlines, 
            it's free and you get to enjoy exclusive privileges, rewards, plus more. Earn Enrich Points 
            with us, oneworld® member airlines, our global network and lifestyle partners for exceptional 
            perks and benefits. Redeem rewards with your Enrich Points for an extensive range of experiences: 
            flights, seat upgrades, retail items, access to Malaysia Airlines Golden Lounges, hotel stays, 
            dining and more.
          </p>
        </div>
        
        <p className="text-lg text-gray-700 mb-8">
          Not an Enrich member yet? 
          <a href="#" className="text-blue-600 hover:text-blue-700 font-semibold ml-1">
            Sign up now
          </a> to enjoy travel and lifestyle privileges.
        </p>
        
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors duration-200 transform hover:scale-105">
          Sign up now for free
        </button>
      </div>
    </div>
  );
};

export default ContentSection;