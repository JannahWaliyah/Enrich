import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';

const MainCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const slides = [
    {
      id: 1,
      desktopImage: 'https://www.malaysiaairlines.com/content/dam/mas/enrich/enrich-revamp/enrich-money/aug25-bonus-campaign/EnrichMoney-Carousel-Banner-1920x360.jpg',
      mobileImage: 'https://www.malaysiaairlines.com/content/dam/mas/enrich/enrich-revamp/enrich-money/aug25-bonus-campaign/Masthead-750x562%20(50).jpg',
      link: 'https://enrich.malaysiaairlines.com/enrichmoney/promotions/topup-and-get-bonus-points.html',
      alt: 'EnrichMoney Bonus Campaign'
    },
    {
      id: 2,
      desktopImage: 'https://www.malaysiaairlines.com/content/dam/mas/enrich/enrich-revamp/news-information/july25-oneworld/Enrich-Oneworld---Carousel-Banner---1920x360.jpg',
      mobileImage: 'https://www.malaysiaairlines.com/content/dam/mas/enrich/enrich-revamp/news-information/july25-oneworld/Enrich-Oneworld---Carousel-Banner---750x562.jpg',
      link: 'https://enrich.malaysiaairlines.com/enrich/news/oneworld/redemption.html',
      alt: 'Oneworld Redemption'
    },
    {
      id: 3,
      desktopImage: 'https://www.malaysiaairlines.com/content/dam/mas/enrich/enrich-revamp/mh-flight-campaign/aug25-offer/7-aug/Carousel-Priority-1920x360%20(3).jpg',
      mobileImage: 'https://www.malaysiaairlines.com/content/dam/mas/enrich/enrich-revamp/mh-flight-campaign/aug25-offer/7-aug/Priority-750x562_MastheadBanner%20(6).jpg',
      link: 'https://www.malaysiaairlines.com/my/en/promotions/time-for-malaysia-airlines.html',
      alt: 'Malaysia Airlines Promotion'
    },
    {
      id: 4,
      desktopImage: 'https://www.malaysiaairlines.com/content/dam/mas/enrich/enrich-revamp/enrich-hotels/aug25-offer/EH-CarouselBanner-1920x360%20(1).jpg',
      mobileImage: 'https://www.malaysiaairlines.com/content/dam/mas/enrich/enrich-revamp/enrich-hotels/aug25-offer/EH-Masthead-mobile-750x562.jpg',
      link: 'https://www.enrichhotels.com/?utm_source=enrich-campaign-page&utm_medium=banner&utm_campaign=Stay-More-Earn-More-Promo&utm_term=07-2025&utm_content=book-now',
      alt: 'Enrich Hotels Campaign'
    },
    {
      id: 5,
      desktopImage: 'https://www.malaysiaairlines.com/content/dam/mas/enrich/enrich-revamp/enrich-products/aug25-ambank/Carousel-1920x360-withlogo%20(2).jpg',
      mobileImage: 'https://www.malaysiaairlines.com/content/dam/mas/enrich/enrich-revamp/enrich-products/aug25-ambank/Ambank-Masthead-750x562%20(1).jpg',
      link: 'https://enrich.malaysiaairlines.com/enrich/partners/financial-services/co-brand-cards/ambank.html',
      alt: 'AmBank Enrich Credit Card'
    },
    {
      id: 6,
      desktopImage: 'https://www.malaysiaairlines.com/content/dam/mas/enrich/enrich-revamp/enrich-saver/Carousel-1920x360%20(9).jpg',
      mobileImage: 'https://www.malaysiaairlines.com/content/dam/mas/enrich/enrich-revamp/enrich-saver/ES-Masthead-750x562%20(3).jpg',
      link: 'https://enrich.malaysiaairlines.com/enrich/products/enrich-saver/fixed-redemption.html',
      alt: 'Enrich Saver'
    },
    {
      id: 7,
      desktopImage: 'https://www.malaysiaairlines.com/content/dam/mas/enrich/enrich-revamp/enrich-xperiences/may2025-banner/EH-Carousel-Banner_1920x360%20(8).jpg',
      mobileImage: 'https://www.malaysiaairlines.com/content/dam/mas/enrich/enrich-revamp/enrich-xperiences/may2025-banner/Masthead-750x562%20(45).jpg',
      link: 'https://enrichexperience.malaysiaairlines.com/',
      alt: 'Enrich Xperience'
    }
  ];

  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [isPlaying, slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <div className="relative w-full">
      {/* Pause/Play Button */}
      <button
        onClick={() => setIsPlaying(!isPlaying)}
        className="absolute top-4 left-4 z-30 bg-black/50 text-white p-3 rounded-full hover:bg-black/70 transition-colors"
      >
        {isPlaying ? <Pause size={20} /> : <Play size={20} />}
      </button>

      {/* Slides Container */}
      <div className="relative h-[50vh] md:h-[60vh] lg:h-[70vh] overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-500 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <a href={slide.link} className="block h-full">
              <picture>
                <source 
                  srcSet={slide.desktopImage} 
                  media="(min-width: 768px)" 
                />
                <img
                  src={slide.mobileImage}
                  alt={slide.alt}
                  className="w-full h-full object-cover"
                />
              </picture>
            </a>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-colors"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/80 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-colors"
      >
        <ChevronRight size={24} />
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentSlide ? 'bg-white' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default MainCarousel;