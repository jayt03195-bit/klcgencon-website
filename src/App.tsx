import React, { useState, useEffect } from 'react';
import { PlaceholderConfig } from './types';
import { DEFAULT_PLACEHOLDERS } from './data/content';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { StatsBanner } from './components/StatsBanner';
import { AboutSection } from './components/AboutSection';
import { BenefitsSection } from './components/BenefitsSection';
import { ServicesSection } from './components/ServicesSection';
import { TrustSection } from './components/TrustSection';
import { ProcessSection } from './components/ProcessSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { EstimateFormSection } from './components/EstimateFormSection';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { MobileCallBar } from './components/MobileCallBar';
import { formatTextWithPlaceholders } from './utils/placeholder';

export default function App() {
  const [config] = useState<PlaceholderConfig>(() => {
    const saved = localStorage.getItem('klc_gencon_config');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (!parsed.serviceArea || parsed.serviceArea === '[SERVICE AREA]') {
          parsed.serviceArea = 'New York';
        }
        if (parsed.testimonial1Text) {
          parsed.testimonial1Text = parsed.testimonial1Text.replace(/\[TESTIMONIAL 1\]\s*—?\s*/g, '');
        }
        if (parsed.testimonial2Text) {
          parsed.testimonial2Text = parsed.testimonial2Text.replace(/\[TESTIMONIAL 2\]\s*—?\s*/g, '');
        }
        if (parsed.testimonial3Text) {
          parsed.testimonial3Text = parsed.testimonial3Text.replace(/\[TESTIMONIAL 3\]\s*—?\s*/g, '');
        }
        return parsed;
      } catch (e) {
        return DEFAULT_PLACEHOLDERS;
      }
    }
    return DEFAULT_PLACEHOLDERS;
  });

  const [preselectedTrade, setPreselectedTrade] = useState<string | undefined>(undefined);

  // Update localStorage and document title when config changes
  useEffect(() => {
    localStorage.setItem('klc_gencon_config', JSON.stringify(config));
    const formattedArea = formatTextWithPlaceholders(config.serviceArea, config);
    document.title = `General Contractor in ${formattedArea} | KLC GenCon`;
  }, [config]);

  const handleOpenEstimate = () => {
    setPreselectedTrade(undefined);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleOpenEstimateForTrade = (tradeTitle: string) => {
    setPreselectedTrade(tradeTitle);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#1C1F23] flex flex-col font-body selection:bg-[#1E3E62]/20 selection:text-[#0B192C]">
      
      {/* 1. Sticky Header */}
      <Header
        config={config}
        onOpenEstimate={handleOpenEstimate}
      />

      {/* Main Content Sections strictly in requested order */}
      <main className="flex-grow">
        
        {/* 2. Hero Section */}
        <Hero
          config={config}
          onOpenEstimate={handleOpenEstimate}
        />

        {/* 3. Stats Banner */}
        <StatsBanner />

        {/* 4. About Section */}
        <AboutSection
          config={config}
          onOpenEstimate={handleOpenEstimate}
        />

        {/* 5. Benefits Section */}
        <BenefitsSection config={config} />

        {/* 6. Six Service Cards */}
        <ServicesSection
          config={config}
          onOpenEstimateForTrade={handleOpenEstimateForTrade}
        />

        {/* 7. Trust Section */}
        <TrustSection
          config={config}
          onOpenEstimate={handleOpenEstimate}
        />

        {/* 8. Four-Step Process */}
        <ProcessSection
          config={config}
          onOpenEstimate={handleOpenEstimate}
        />

        {/* 9. Three Testimonial Cards */}
        <TestimonialsSection config={config} />

        {/* 10. Final CTA Section (4-field Free Estimate Form) */}
        <EstimateFormSection
          config={config}
          preselectedTrade={preselectedTrade}
        />

        {/* 11. Seven-Question FAQ */}
        <FAQSection config={config} />

      </main>

      {/* 12. Four-Column Footer */}
      <Footer
        config={config}
        onOpenEstimate={handleOpenEstimate}
      />

      {/* 13. Persistent 56px Bottom Call Bar on Mobile (< 768px) */}
      <MobileCallBar
        config={config}
        onOpenEstimate={handleOpenEstimate}
      />

    </div>
  );
}
