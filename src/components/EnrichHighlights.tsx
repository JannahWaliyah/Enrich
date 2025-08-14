import React from 'react';
import { ArrowRight, Play } from 'lucide-react';

const EnrichHighlights = () => {
  const highlights = [
    {
      id: 1,
      title: 'Join Enrich for free today',
      image: 'https://images.pexels.com/photos/259100/pexels-photo-259100.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&fit=crop',
      bgColor: 'bg-cyan-400',
      link: '#'
    },
    {
      id: 2,
      title: 'Membership Benefits',
      image: 'https://images.pexels.com/photos/1796730/pexels-photo-1796730.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&fit=crop',
      bgColor: 'bg-green-400',
      link: '#'
    },
    {
      id: 3,
      title: 'Earn & Redeem with our Partners',
      image: 'https://images.pexels.com/photos/1098662/pexels-photo-1098662.jpeg?auto=compress&cs=tinysrgb&w=400&h=200&fit=crop',
      bgColor: 'bg-blue-400',
      link: '#'
    }
  ];

  return (
    <div className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold text-blue-900 mb-8">Enrich Highlights</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {highlights.map((highlight) => (
            <div key={highlight.id} className="relative group cursor-pointer">
              <div className={`${highlight.bgColor} rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300`}>
                <div className="aspect-[2/1] relative overflow-hidden">
                  <img 
                    src={highlight.image} 
                    alt={highlight.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-transparent"></div>
                  
                  {/* Play Button */}
                  <div className="absolute top-4 right-4">
                    <div className="w-10 h-10 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors">
                      <Play size={16} className="text-blue-900 ml-1" />
                    </div>
                  </div>

                  {/* Arrow Button */}
                  <div className="absolute bottom-4 right-4">
                    <div className="w-10 h-10 bg-white/80 rounded-full flex items-center justify-center hover:bg-white transition-colors">
                      <ArrowRight size={16} className="text-blue-900" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EnrichHighlights;