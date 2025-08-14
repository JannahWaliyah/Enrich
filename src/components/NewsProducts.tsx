import React from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

const NewsProducts = () => {
  const products = [
    {
      id: 1,
      title: 'Discover the new features of AmBank Enrich Visa Credit Cards.',
      image: 'https://images.pexels.com/photos/259100/pexels-photo-259100.jpeg?auto=compress&cs=tinysrgb&w=400&h=240&fit=crop',
      buttonText: 'Apply now',
      link: '#'
    },
    {
      id: 2,
      title: 'Unlock more perks plus 10% off your first redemption',
      image: 'https://images.pexels.com/photos/1796730/pexels-photo-1796730.jpeg?auto=compress&cs=tinysrgb&w=400&h=240&fit=crop',
      buttonText: 'Find out more',
      link: '#'
    },
    {
      id: 3,
      title: 'Get up to 15,000 Enrich Points when you book stays in enrichhotels.com',
      image: 'https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=400&h=240&fit=crop',
      buttonText: 'Book now',
      link: '#'
    },
    {
      id: 4,
      title: 'Experience convenience and more amazing perks with Points Pool',
      image: 'https://images.pexels.com/photos/269077/pexels-photo-269077.jpeg?auto=compress&cs=tinysrgb&w=400&h=240&fit=crop',
      buttonText: 'Find out more',
      link: '#'
    },
    {
      id: 5,
      title: 'Earn Enrich Points when you book travel experiences on Journify',
      image: 'https://images.pexels.com/photos/1010657/pexels-photo-1010657.jpeg?auto=compress&cs=tinysrgb&w=400&h=240&fit=crop',
      buttonText: 'Shop now',
      link: '#'
    }
  ];

  return (
    <div className="py-12 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold text-blue-900 mb-8">News & Products</h2>
        
        <div className="relative">
          <div className="flex space-x-6 overflow-x-auto pb-4">
            {products.map((product) => (
              <div key={product.id} className="flex-shrink-0 w-80">
                <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img 
                      src={product.image} 
                      alt={product.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-semibold text-gray-800 mb-4 line-clamp-2 min-h-[3rem]">
                      {product.title}
                    </h3>
                    <a 
                      href={product.link}
                      className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium transition-colors"
                    >
                      <span>{product.buttonText}</span>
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

export default NewsProducts;