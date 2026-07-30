import React from 'react';
import { Phone, FileText, CheckCircle2, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { PlaceholderConfig } from '../types';
import { cleanPhoneForTelLink, formatTextWithPlaceholders } from '../utils/placeholder';

interface HeroProps {
  config: PlaceholderConfig;
  onOpenEstimate: () => void;
}

export const Hero: React.FC<HeroProps> = ({ config, onOpenEstimate }) => {
  const telLink = cleanPhoneForTelLink(config.phone);
  const serviceAreaText = formatTextWithPlaceholders(config.serviceArea, config);

  return (
    <section 
      className="relative text-white pt-24 pb-28 lg:pt-32 lg:pb-40 overflow-hidden bg-[#0B192C]"
      style={{
        backgroundImage: 'url("https://labs.google/fx/api/og-image/shared/0498e2cc-7c8e-45e6-ba7c-27454d540623")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Background Subtle Pattern Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(#1E3E62_1px,transparent_1px)] [background-size:24px_24px] opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-start text-left">
        
        {/* Local Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1E3E62]/80 border border-[#F59E0B]/40 text-sm font-heading font-semibold text-white shadow-sm mb-8 backdrop-blur-sm"
        >
          <span className="w-2 h-2 rounded-full bg-[#F59E0B] animate-pulse" />
          <span>General Contractor Serving {serviceAreaText}</span>
        </motion.div>

        {/* H1 Headline */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white tracking-tight leading-tight mb-6 max-w-3xl drop-shadow-lg"
        >
          Quality Home Improvements You Can Count On
        </motion.h1>

        {/* Subhead */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-lg sm:text-xl text-white font-body leading-relaxed max-w-2xl mb-8 drop-shadow-md font-medium"
        >
          From repairs to complete renovations, KLC General Contractors delivers dependable craftsmanship backed by over 30 years of experience.
        </motion.p>

        {/* Key Value Bullets */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row sm:items-center justify-start gap-4 text-sm sm:text-base font-heading font-semibold text-white mb-10 drop-shadow-md"
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-[#F59E0B] shrink-0" />
            <span>Free Estimates</span>
          </div>
          <span className="hidden sm:inline text-[#1E3E62]">•</span>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-[#F59E0B] shrink-0" />
            <span>Trusted Local Contractor</span>
          </div>
          <span className="hidden sm:inline text-[#1E3E62]">•</span>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-[#F59E0B] shrink-0" />
            <span>Quality Workmanship</span>
          </div>
        </motion.div>

        {/* Dual CTAs */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-start gap-4 w-full sm:w-auto"
        >
          {/* Primary CTA */}
          <button
            onClick={onOpenEstimate}
            className="flex items-center justify-center gap-2.5 bg-[#F59E0B] hover:bg-[#F59E0B]/90 text-[#0B192C] font-heading font-bold text-base sm:text-lg px-8 py-4 rounded-md shadow-lg transition-all duration-150 active:scale-95 focus:outline-none focus:ring-2 focus:ring-white min-h-[52px]"
          >
            <FileText className="w-5 h-5 text-[#0B192C]" />
            <span>Get a Free Estimate</span>
          </button>

          {/* Secondary CTA */}
          <a
            href={telLink}
            className="flex items-center justify-center gap-2.5 bg-white/10 hover:bg-white/20 text-white font-heading font-semibold text-base px-8 py-4 rounded-md transition-colors border border-white/20 min-h-[52px] focus:outline-none focus:ring-2 focus:ring-[#F59E0B] backdrop-blur-sm"
          >
            <Phone className="w-5 h-5 text-[#F59E0B]" />
            <span>Call Now</span>
          </a>
        </motion.div>

        {/* Trust Micro-Copy */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="pt-8 flex items-center justify-start gap-2 text-sm text-white font-body flex-wrap drop-shadow-md"
        >
          <ShieldCheck className="w-4 h-4 text-[#F59E0B] shrink-0" />
          <span className="font-semibold text-white">
            Licensed · Bonded · Insured · Free on-site estimates
          </span>
        </motion.div>

      </div>
    </section>
  );
};
