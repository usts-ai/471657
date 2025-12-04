import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import HeroSection from '../components/HeroSection';
import NewsSection from '../components/NewsSection';
import MatchesSection from '../components/MatchesSection';
import ShopSection from '../components/ShopSection';
import ContactSection from '../components/ContactSection';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <NewsSection />
        <MatchesSection />
        <ShopSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
