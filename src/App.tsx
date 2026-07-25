import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustSection } from './components/TrustSection';
import { ServicesSection } from './components/ServicesSection';
import { WhyChooseUs } from './components/WhyChooseUs';
import { BeforeAfterShowcase } from './components/BeforeAfterShowcase';
import { Testimonials } from './components/Testimonials';
import { ProcessSection } from './components/ProcessSection';
import { ContactQuoteSection } from './components/ContactQuoteSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { QuoteModal } from './components/QuoteModal';

export default function App() {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [prefilledService, setPrefilledService] = useState('Residential');

  const handleOpenQuoteModal = (serviceName?: string) => {
    if (serviceName) {
      setPrefilledService(serviceName);
    }
    setIsQuoteModalOpen(true);
  };

  const handleSelectServiceForQuote = (serviceTitle: string) => {
    setPrefilledService(serviceTitle);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      setIsQuoteModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#111111] text-[#EAEAEA] font-sans antialiased overflow-x-hidden selection:bg-[#D4AF37] selection:text-[#111111]">
      
      {/* Sticky Header Navigation */}
      <Navbar onOpenQuoteModal={() => handleOpenQuoteModal()} />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero onOpenQuoteModal={() => handleOpenQuoteModal()} />

        {/* Trust Badges Section */}
        <TrustSection />

        {/* Services Portfolio */}
        <ServicesSection onSelectServiceForQuote={handleSelectServiceForQuote} />

        {/* Why Choose Krowned Clean */}
        <WhyChooseUs onOpenQuoteModal={() => handleOpenQuoteModal()} />

        {/* Before & After Interactive Showcase */}
        <BeforeAfterShowcase />

        {/* Testimonials & Royal Praise */}
        <Testimonials />

        {/* 4-Step Process Section */}
        <ProcessSection onOpenQuoteModal={() => handleOpenQuoteModal()} />

        {/* FAQ Accordion Section (Placed above Contact Form) */}
        <FaqSection />

        {/* Contact & Free Quote Form Section (At very bottom above Footer) */}
        <ContactQuoteSection prefilledService={prefilledService} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Fixed Floating WhatsApp Button */}
      <FloatingWhatsApp />

      {/* Interactive Free Quote Modal Overlay */}
      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        prefilledService={prefilledService}
      />

    </div>
  );
}
