import React from 'react';
import { PhoneCall, UserCheck, ShieldCheck, Award } from 'lucide-react';
import { motion } from 'motion/react';
import { BENEFITS_DATA } from '../data/content';
import { PlaceholderConfig } from '../types';
import { formatTextWithPlaceholders } from '../utils/placeholder';

interface BenefitsSectionProps {
  config: PlaceholderConfig;
}

export const BenefitsSection: React.FC<BenefitsSectionProps> = ({ config }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'PhoneCall':
        return <PhoneCall className="w-10 h-10 text-[#F59E0B]" strokeWidth={1.5} />;
      case 'UserCheck':
        return <UserCheck className="w-10 h-10 text-[#F59E0B]" strokeWidth={1.5} />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-10 h-10 text-[#F59E0B]" strokeWidth={1.5} />;
      case 'Award':
      default:
        return <Award className="w-10 h-10 text-[#F59E0B]" strokeWidth={1.5} />;
    }
  };

  const getStats = (id: string) => {
    switch (id) {
      case 'one-number':
        return { number: '1', label: 'Point of Contact' };
      case 'direct-contractor':
        return { number: '100%', label: 'Direct Access' };
      case 'licensed-bonded':
        return { number: 'Zero', label: 'Liability Risk' };
      case 'built-lifetime':
        return { number: '30+', label: 'Years Experience' };
      default:
        return { number: '100+', label: 'Happy Clients' };
    }
  };

  return (
    <section id="benefits" className="py-16 lg:py-24 bg-[#F8FAFC] border-b border-gray-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto space-y-4 mb-12 lg:mb-16"
        >
          <span className="text-xs font-bold font-heading text-[#1E3E62] bg-[#1E3E62]/10 px-3 py-1 rounded-md uppercase tracking-wider">
            Why Homeowners Choose KLC GENCON
          </span>
          <h2 className="text-h2 font-heading text-[#0B192C] tracking-tight">
            Four Core Reasons Homeowners Trust One Dedicated Contractor
          </h2>
          <p className="text-body-spec text-[#5A6470] font-body text-base sm:text-lg mx-auto">
            Eliminate the stress of managing multiple trades. Experience clear communication, master trade skills, and single-contractor accountability.
          </p>
        </motion.div>

        {/* Alternating Grid Layout (4 Cards + 2 Images) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[auto]">
          
          {/* Image 1 - Flow Shared Image 1 */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-[2rem] overflow-hidden w-full h-full min-h-[350px] shadow-sm border border-gray-200 group"
          >
            <img 
              src="https://labs.google/fx/api/og-image/shared/7dcb43f1-91ae-476d-a9c9-ea0f2a32c923" 
              alt="KLC General Contracting craftsmanship and construction project" 
              className="w-full h-full object-cover min-h-[350px] group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* Card 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white rounded-[2rem] p-8 lg:p-10 border border-gray-200 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
          >
            <div>
              <div className="mb-6">
                {getIcon(BENEFITS_DATA[0].iconName)}
              </div>
              <h3 className="font-heading font-bold text-2xl text-[#0B192C] leading-snug">
                {formatTextWithPlaceholders(BENEFITS_DATA[0].title, config)}
              </h3>
              <p className="text-base text-[#5A6470] font-body leading-relaxed mt-4">
                {formatTextWithPlaceholders(BENEFITS_DATA[0].description, config)}
              </p>
            </div>
            <div>
              <hr className="border-gray-200 my-6" />
              <div className="font-heading font-bold text-5xl lg:text-6xl text-[#0B192C] tracking-tight">
                {getStats(BENEFITS_DATA[0].id).number}
              </div>
              <p className="text-[#5A6470] font-body mt-2 text-sm lg:text-base">
                {getStats(BENEFITS_DATA[0].id).label}
              </p>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white rounded-[2rem] p-8 lg:p-10 border border-gray-200 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
          >
            <div>
              <div className="mb-6">
                {getIcon(BENEFITS_DATA[1].iconName)}
              </div>
              <h3 className="font-heading font-bold text-2xl text-[#0B192C] leading-snug">
                {formatTextWithPlaceholders(BENEFITS_DATA[1].title, config)}
              </h3>
              <p className="text-base text-[#5A6470] font-body leading-relaxed mt-4">
                {formatTextWithPlaceholders(BENEFITS_DATA[1].description, config)}
              </p>
            </div>
            <div>
              <hr className="border-gray-200 my-6" />
              <div className="font-heading font-bold text-5xl lg:text-6xl text-[#0B192C] tracking-tight">
                {getStats(BENEFITS_DATA[1].id).number}
              </div>
              <p className="text-[#5A6470] font-body mt-2 text-sm lg:text-base">
                {getStats(BENEFITS_DATA[1].id).label}
              </p>
            </div>
          </motion.div>

          {/* Card 3 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-white rounded-[2rem] p-8 lg:p-10 border border-gray-200 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
          >
            <div>
              <div className="mb-6">
                {getIcon(BENEFITS_DATA[2].iconName)}
              </div>
              <h3 className="font-heading font-bold text-2xl text-[#0B192C] leading-snug">
                {formatTextWithPlaceholders(BENEFITS_DATA[2].title, config)}
              </h3>
              <p className="text-base text-[#5A6470] font-body leading-relaxed mt-4">
                {formatTextWithPlaceholders(BENEFITS_DATA[2].description, config)}
              </p>
            </div>
            <div>
              <hr className="border-gray-200 my-6" />
              <div className="font-heading font-bold text-5xl lg:text-6xl text-[#0B192C] tracking-tight">
                {getStats(BENEFITS_DATA[2].id).number}
              </div>
              <p className="text-[#5A6470] font-body mt-2 text-sm lg:text-base">
                {getStats(BENEFITS_DATA[2].id).label}
              </p>
            </div>
          </motion.div>

          {/* Image 2 - Flow Shared Image 2 */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="rounded-[2rem] overflow-hidden w-full h-full min-h-[350px] shadow-sm border border-gray-200 group"
          >
            <img 
              src="https://labs.google/fx/api/og-image/shared/54364b4f-634b-4db4-9424-45cf19964aa6" 
              alt="Quality home improvement and deck patio installation" 
              className="w-full h-full object-cover min-h-[350px] group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* Card 4 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="bg-white rounded-[2rem] p-8 lg:p-10 border border-gray-200 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
          >
            <div>
              <div className="mb-6">
                {getIcon(BENEFITS_DATA[3].iconName)}
              </div>
              <h3 className="font-heading font-bold text-2xl text-[#0B192C] leading-snug">
                {formatTextWithPlaceholders(BENEFITS_DATA[3].title, config)}
              </h3>
              <p className="text-base text-[#5A6470] font-body leading-relaxed mt-4">
                {formatTextWithPlaceholders(BENEFITS_DATA[3].description, config)}
              </p>
            </div>
            <div>
              <hr className="border-gray-200 my-6" />
              <div className="font-heading font-bold text-5xl lg:text-6xl text-[#0B192C] tracking-tight">
                {getStats(BENEFITS_DATA[3].id).number}
              </div>
              <p className="text-[#5A6470] font-body mt-2 text-sm lg:text-base">
                {getStats(BENEFITS_DATA[3].id).label}
              </p>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
