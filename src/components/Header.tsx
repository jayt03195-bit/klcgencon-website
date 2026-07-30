import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, Menu, X, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PlaceholderConfig } from '../types';
import { cleanPhoneForTelLink } from '../utils/placeholder';

interface HeaderProps {
  config: PlaceholderConfig;
  onOpenEstimate: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  config,
  onOpenEstimate
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [phoneMenuOpen, setPhoneMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const telLink = cleanPhoneForTelLink(config.phone);

  return (
    <header className={`sticky top-0 z-40 transition-all duration-300 ${
      isScrolled
        ? 'bg-[#0B192C]/95 backdrop-blur-md shadow-md py-3 text-white'
        : 'bg-[#0B192C] py-4 text-white border-b border-[#1E3E62]/40'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo - Just the logo */}
        <a href="#" className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-[#F59E0B] rounded-md p-1">
          <div className="w-10 h-10 rounded-md bg-[#1E3E62] flex items-center justify-center font-heading font-bold text-white text-lg border border-[#F59E0B]/50 shadow-inner group-hover:bg-[#F59E0B] group-hover:text-[#0B192C] transition-colors">
            KLC
          </div>
          <span className="font-heading font-bold text-xl sm:text-2xl tracking-tight leading-none text-white">
            KLC GENCON
          </span>
        </a>

        {/* Desktop Anchor Navigation */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 font-body text-sm font-medium">
          <a href="#about" className="hover:text-[#F59E0B] transition-colors py-2 px-1">
            About
          </a>
          <a href="#benefits" className="hover:text-[#F59E0B] transition-colors py-2 px-1">
            Benefits
          </a>
          <a href="#services" className="hover:text-[#F59E0B] transition-colors py-2 px-1">
            Services
          </a>
          <a href="#process" className="hover:text-[#F59E0B] transition-colors py-2 px-1">
            Process
          </a>
          <a href="#faq" className="hover:text-[#F59E0B] transition-colors py-2 px-1">
            FAQ
          </a>
          <a href="#contact" className="hover:text-[#F59E0B] transition-colors py-2 px-1">
            Contact
          </a>
        </nav>

        {/* Right CTA Actions (Desktop & Tablet) */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Secondary CTA: Phone / Text Dropdown */}
          <div className="relative">
            <button
              onClick={() => setPhoneMenuOpen(!phoneMenuOpen)}
              onBlur={() => setTimeout(() => setPhoneMenuOpen(false), 200)}
              className="flex items-center gap-2 bg-[#1E3E62] hover:bg-[#1E3E62]/80 text-white font-heading font-semibold text-sm px-4 py-2.5 rounded-md transition-colors min-h-[48px] focus:outline-none focus:ring-2 focus:ring-[#F59E0B]"
            >
              <Phone className="w-4 h-4 text-[#F59E0B]" />
              <span>Call / Text</span>
            </button>

            <AnimatePresence>
              {phoneMenuOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 py-2 text-[#1C1F23] z-50"
                >
                  <div className="px-4 py-2 border-b border-gray-100 bg-[#F8FAFC]">
                    <p className="text-xs font-bold text-[#0B192C] font-heading">Direct Contact</p>
                    <p className="text-xs text-[#5A6470]">Speak with Kevin Llorente</p>
                  </div>
                  <a
                    href={telLink}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-[#F8FAFC] transition-colors font-body text-sm font-medium text-[#0B192C]"
                  >
                    <Phone className="w-4 h-4 text-[#1E3E62]" />
                    <span>Call Direct</span>
                  </a>
                  <a
                    href="sms:4157864297"
                    className="flex items-center gap-3 px-4 py-3 hover:bg-[#F8FAFC] transition-colors font-body text-sm font-medium text-[#0B192C]"
                  >
                    <MessageSquare className="w-4 h-4 text-[#1E3E62]" />
                    <span>Text Direct</span>
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Primary CTA: Get My Free Estimate */}
          <button
            onClick={onOpenEstimate}
            className="flex items-center gap-2 bg-[#F59E0B] hover:bg-[#F59E0B]/90 text-[#0B192C] font-heading font-bold text-sm px-5 py-2.5 rounded-md shadow-sm transition-all duration-150 min-h-[48px] focus:outline-none focus:ring-2 focus:ring-white active:scale-95"
          >
            <FileText className="w-4 h-4 text-[#0B192C]" />
            <span>Get My Free Estimate</span>
          </button>
        </div>

        {/* Mobile Header Actions */}
        <div className="flex sm:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2.5 text-white hover:text-[#F59E0B] focus:outline-none min-h-[48px] min-w-[48px] flex items-center justify-center"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="sm:hidden bg-[#0B192C] border-t border-[#1E3E62]/40 px-4 pt-4 pb-6 space-y-4 font-body overflow-hidden"
          >
            <nav className="flex flex-col space-y-3 font-medium text-base">
              <a
                href="#about"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-md hover:bg-[#1E3E62]/40 transition-colors"
              >
                About Kevin Llorente
              </a>
              <a
                href="#benefits"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-md hover:bg-[#1E3E62]/40 transition-colors"
              >
                Key Contractor Benefits
              </a>
              <a
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-md hover:bg-[#1E3E62]/40 transition-colors"
              >
                Our 6 Trade Services
              </a>
              <a
                href="#process"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-md hover:bg-[#1E3E62]/40 transition-colors"
              >
                4-Step Build Process
              </a>
              <a
                href="#testimonials"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-md hover:bg-[#1E3E62]/40 transition-colors"
              >
                Homeowner Reviews
              </a>
              <a
                href="#faq"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-md hover:bg-[#1E3E62]/40 transition-colors"
              >
                FAQ
              </a>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-md hover:bg-[#1E3E62]/40 transition-colors"
              >
                Free Estimate Form
              </a>
            </nav>

            <div className="pt-2 border-t border-[#1E3E62]/40 flex flex-col gap-3">
              <a
                href={telLink}
                className="flex items-center justify-center gap-2 bg-[#1E3E62] text-white font-heading font-semibold py-3 rounded-md text-sm min-h-[48px]"
              >
                <Phone className="w-4 h-4 text-[#F59E0B]" />
                <span>Call Direct</span>
              </a>
              <a
                href="sms:4157864297"
                className="flex items-center justify-center gap-2 bg-[#1E3E62]/60 text-white font-heading font-semibold py-3 rounded-md text-sm min-h-[48px]"
              >
                <MessageSquare className="w-4 h-4 text-[#F59E0B]" />
                <span>Text Direct</span>
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEstimate();
                }}
                className="flex items-center justify-center gap-2 bg-[#F59E0B] text-[#0B192C] font-heading font-bold py-3.5 rounded-md text-sm shadow-md min-h-[48px]"
              >
                <FileText className="w-4 h-4 text-[#0B192C]" />
                <span>Get My Free Estimate</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
