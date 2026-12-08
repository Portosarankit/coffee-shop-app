import React from 'react';
import { HeroSection } from '../components/landing/HeroSection';
import { BrandStorySection } from '../components/landing/BrandStorySection';
import { StoreInfoSection } from '../components/landing/StoreInfoSection';
import { MenuPage } from './MenuPage';

export const LandingPage: React.FC = () => {
  const handleScrollToMenu = () => {
    const el = document.getElementById('menu-showcase-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToStory = () => {
    const el = document.getElementById('brand-story-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full flex flex-col min-h-screen bg-[#F7F3EE]">
      {/* 1. Expansive Hero Banner */}
      <HeroSection onOrderNow={handleScrollToMenu} onOurStory={handleScrollToStory} />

      {/* 2. Brand Story & Core Value Section ("เวลาของทุกคนมีค่า") */}
      <div id="brand-story-section">
        <BrandStorySection />
      </div>

      {/* 3. Menu & Ordering Section */}
      <div id="menu-showcase-section">
        <MenuPage />
      </div>

      {/* 4. Pickup Store Info Section */}
      <StoreInfoSection />
    </div>
  );
};
