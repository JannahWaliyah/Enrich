import React from 'react';
import AlertBanner from './components/AlertBanner';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import NavigationTabs from './components/NavigationTabs';
import EnrichHighlights from './components/EnrichHighlights';
import ContentSection from './components/ContentSection';
import MainCarousel from './components/MainCarousel';
import MembershipTiers from './components/MembershipTiers';
import NewsProducts from './components/NewsProducts';
import EnrichPromotions from './components/EnrichPromotions';
import AppDownload from './components/AppDownload';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <AlertBanner />
      <Header />
      <HeroSection />
      <NavigationTabs />
      <EnrichHighlights />
      <ContentSection />
      <MainCarousel />
      <MembershipTiers />
      <NewsProducts />
      <EnrichPromotions />
      <AppDownload />
      <Footer />
    </div>
  );
}

export default App;