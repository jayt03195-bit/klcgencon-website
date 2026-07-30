import React from 'react';
import { MapPin, ShieldCheck } from 'lucide-react';
import { PlaceholderConfig } from '../types';
import { formatTextWithPlaceholders } from '../utils/placeholder';

interface FooterProps {
  config: PlaceholderConfig;
  onOpenEstimate: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  config,
  onOpenEstimate
}) => {
  const serviceAreaText = formatTextWithPlaceholders(config.serviceArea, config);

  return (
    <footer className="footer-gradient text-white pt-16 pb-24 md:pb-16 border-t border-[#1E3E62]/30 font-body">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* 3-Column Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-[#1E3E62]/40">
          
          {/* Column 1: Brand & Overview */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded bg-[#1E3E62] flex items-center justify-center font-heading font-bold text-white text-base border border-[#F59E0B]">
                KLC
              </div>
              <span className="font-heading font-bold text-2xl tracking-tight text-white">
                KLC GENCON
              </span>
            </div>

            <p className="text-sm text-gray-300 font-body leading-relaxed">
              KLC GENCON (klcgencon.com) is a licensed, bonded, and insured general contracting company owned by Kevin Llorente. Serving homeowners aged 35–65+ who want one accountable contractor instead of a rotating crew.
            </p>

            <div className="pt-2">
              <span className="inline-block bg-[#1E3E62]/40 text-[#F59E0B] font-heading font-bold text-xs px-3 py-1 rounded border border-[#1E3E62]">
                Licensed · Bonded · Insured
              </span>
            </div>
          </div>

          {/* Column 2: Core Trades */}
          <div className="space-y-4">
            <h3 className="font-heading font-bold text-lg text-white border-b border-[#1E3E62]/40 pb-2">
              Our 6 Specialized Trades
            </h3>

            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a href="#services" className="hover:text-[#F59E0B] transition-colors">
                  Kitchen Upgrades (Cabinets & Counters)
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#F59E0B] transition-colors">
                  Decks & Patios (Including Fire Pits)
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#F59E0B] transition-colors">
                  Tile & Masonry (Showers & Pavers)
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#F59E0B] transition-colors">
                  Carpentry (Framing & Finish Woodwork)
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#F59E0B] transition-colors">
                  Electrical & Plumbing (Code Upgrades)
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-[#F59E0B] transition-colors">
                  Planning & On-Site Consultation
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Licensing & Service Area */}
          <div className="space-y-4">
            <h3 className="font-heading font-bold text-lg text-white border-b border-[#1E3E62]/40 pb-2">
              Licensing & Service Area
            </h3>

            <div className="space-y-3 text-sm text-gray-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#F59E0B] shrink-0 mt-1" />
                <div>
                  <span className="font-semibold text-white">Primary Coverage:</span>
                  <p className="text-xs text-gray-300 mt-0.5">{serviceAreaText} & surrounding communities</p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-[#F59E0B] shrink-0 mt-1" />
                <div>
                  <span className="font-semibold text-white">Full Protection:</span>
                  <p className="text-xs text-gray-300 mt-0.5">Licensed · Bonded · Insured</p>
                </div>
              </div>

              <div className="pt-2 flex flex-col gap-2">
                <button
                  onClick={onOpenEstimate}
                  className="w-full bg-[#F59E0B] hover:bg-[#F59E0B]/90 text-[#0B192C] font-heading font-bold py-2.5 px-3 rounded text-xs transition-colors"
                >
                  Get Free On-Site Estimate
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Disclaimer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>
            © 2026 KLC GENCON (klcgencon.com). All rights reserved. Licensed, Bonded & Insured.
          </p>
          <div className="flex items-center gap-4">
            <a href="#about" className="hover:text-white transition-colors">About Kevin</a>
            <a href="#contact" className="hover:text-white transition-colors">Free Estimate</a>
            <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
