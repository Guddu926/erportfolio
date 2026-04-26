'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ServicesSection from '@/components/ServicesSection';
import StatisticsSection from '@/components/StatisticsSection';
import QuoteModal from '@/components/QuoteModal';
import PortfolioSection from '@/components/PortfolioSection';
import ClientsSection from '@/components/ClientsSection';
import ContactSection from '@/components/ContactSection';
import LocationSection from '@/components/LocationSection';
import Footer from '@/components/Footer';
export default function Home() {
  const [isQuoteModalVisible, setIsQuoteModalVisible] = useState(false);

  return (
    <>
      <Header onRequestQuote={() => setIsQuoteModalVisible(true)} />
      <HeroSection onRequestQuote={() => setIsQuoteModalVisible(true)} />
      <AboutSection onRequestQuote={() => setIsQuoteModalVisible(true)} />
      <ServicesSection onRequestQuote={() => setIsQuoteModalVisible(true)} />
      <StatisticsSection />
      <PortfolioSection />
      <ClientsSection />
      <ContactSection />
      <LocationSection />
      <Footer />
      <QuoteModal 
        visible={isQuoteModalVisible} 
        onClose={() => setIsQuoteModalVisible(false)} 
      />
    </>
  );
}