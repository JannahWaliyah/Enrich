import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const EnrichPromotions = () => {
  const promotions = [
    {
      id: 1,
      title: 'Enjoy extra 5% off or redeem Points at special rates on your next flight',
      image: 'https://images.pexels.com/photos/2026324/pexels-photo-2026324.jpeg?auto=compress&cs=tinysrgb&w=400&h=240&fit=crop',
      buttonText: 'Book now',
      link: '#'
    },
    {
      id: 2,
      title: 'Get 20% Enrich Points back when you top-up EnrichMoney Points',
      image: 'https://images.pexels.com/photos/259100/pexels-photo-259100.jpeg?auto=compress&cs=tinysrgb&w=400&h=240&fit=crop',
      buttonText: 'Earn now',
      link: '#'
    },
    {
      id: 3,
      title: 'Enjoy 10% Bonus Enrich Points when you convert your credit card points',
      image: 'https://images.pexels.com/photos/1796730/pexels-photo-1796730.jpeg?auto=compress&cs=tinysrgb&w=400&h=240&fit=crop',
      buttonText: 'Convert now',
      link: '#'
    },
    {
      id: 4,
      title: 'Enjoy 2X Bonus Enrich Points when you book via enrichhotels.com',
      image: 'https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=400&h=240&fit=crop',
      buttonText: 'Book now',
      link: '#'
    }
  ];

  return (
    <div className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-blue-900">Enrich Promotions</h2>
          <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">
            See More
          </a>
        </div>
        
        <div className="relative">
          <div className="flex space-x-6 overflow-x-auto pb-4">
            {promotions.map((promotion) => (
              <div key={promotion.id} className="flex-shrink-0 w-80">
                <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img 
                      src={promotion.image} 
                      alt={promotion.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-semibold text-gray-800 mb-4 line-clamp-2 min-h-[3rem]">
                      {promotion.title}
                    </h3>
                    <a 
                      href={promotion.link}
                      className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium transition-colors"
                    >
                      <span>{promotion.buttonText}</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white shadow-lg rounded-full p-3 hover:bg-gray-50 transition-colors">
            <ChevronLeft size={20} className="text-gray-600" />
          </button>
          <button className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white shadow-lg rounded-full p-3 hover:bg-gray-50 transition-colors">
            <ChevronRight size={20} className="text-gray-600" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default EnrichPromotions;