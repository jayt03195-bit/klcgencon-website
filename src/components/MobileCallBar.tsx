import React from 'react';
import { Phone, MessageSquare, FileText } from 'lucide-react';
import { motion } from 'motion/react';
import { PlaceholderConfig } from '../types';
import { cleanPhoneForTelLink } from '../utils/placeholder';

interface MobileCallBarProps {
  config: PlaceholderConfig;
  onOpenEstimate: () => void;
}

export const MobileCallBar: React.FC<MobileCallBarProps> = ({
  config,
  onOpenEstimate
}) => {
  const telLink = cleanPhoneForTelLink(config.phone);

  return (
    <motion.div 
      initial={{ y: 60 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 h-[56px] bg-[#0B192C] border-t border-[#1E3E62]/40 shadow-2xl flex items-center justify-between px-3 text-white"
    >
      {/* Tap to Call */}
      <a
        href={telLink}
        className="flex-1 flex items-center justify-center gap-1.5 py-2 text-center border-r border-[#1E3E62]/40 hover:bg-[#1E3E62]/30 transition-colors h-full focus:outline-none"
        aria-label="Call Direct"
      >
        <Phone className="w-4 h-4 text-[#F59E0B]" />
        <span className="font-heading font-bold text-xs sm:text-sm">Call</span>
      </a>

      {/* Tap to Text */}
      <a
        href="sms:4157864297"
        className="flex-1 flex items-center justify-center gap-1.5 py-2 text-center border-r border-[#1E3E62]/40 hover:bg-[#1E3E62]/30 transition-colors h-full focus:outline-none"
        aria-label="Text Direct"
      >
        <MessageSquare className="w-4 h-4 text-[#F59E0B]" />
        <span className="font-heading font-bold text-xs sm:text-sm">Text</span>
      </a>

      {/* Free Estimate Button */}
      <button
        onClick={onOpenEstimate}
        className="flex-[1.4] h-[44px] my-auto bg-[#F59E0B] hover:bg-[#F59E0B]/90 text-[#0B192C] font-heading font-bold text-xs rounded px-2 flex items-center justify-center gap-1.5 shadow transition-transform active:scale-95 ml-2"
      >
        <FileText className="w-4 h-4 text-[#0B192C]" />
        <span>Free Estimate</span>
      </button>
    </motion.div>
  );
};
