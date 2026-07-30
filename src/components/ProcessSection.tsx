import React from 'react';
import { PhoneCall, MapPin, FileText, HardHat, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { PROCESS_STEPS } from '../data/content';
import { PlaceholderConfig } from '../types';
import { formatTextWithPlaceholders, cleanPhoneForTelLink } from '../utils/placeholder';

interface ProcessSectionProps {
  config: PlaceholderConfig;
  onOpenEstimate: () => void;
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({ config, onOpenEstimate }) => {
  const telLink = cleanPhoneForTelLink(config.phone);

  const getStepIcon = (num: number) => {
    switch (num) {
      case 1:
        return <PhoneCall className="w-6 h-6 text-[#1E3E62]" />;
      case 2:
        return <MapPin className="w-6 h-6 text-[#1E3E62]" />;
      case 3:
        return <FileText className="w-6 h-6 text-[#1E3E62]" />;
      case 4:
      default:
        return <HardHat className="w-6 h-6 text-[#1E3E62]" />;
    }
  };

  return (
    <section id="process" className="py-16 lg:py-24 bg-white border-b border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto space-y-4 mb-16"
        >
          <span className="text-xs font-bold font-heading text-[#1E3E62] bg-[#1E3E62]/10 px-3 py-1 rounded-md uppercase tracking-wider">
            Simple & Predictable
          </span>
          <h2 className="text-h2 font-heading text-[#0B192C] tracking-tight">
            Our Straightforward Four-Step Construction Process
          </h2>
          <p className="text-body-spec text-[#5A6470] font-body text-base sm:text-lg mx-auto">
            From your first phone call to the final walkthrough inspection, Kevin Llorente manages your project with transparent steps and zero sales pressure.
          </p>
        </motion.div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-[#F8FAFC] rounded-xl p-6 sm:p-8 card-shadow border border-gray-200/80 flex flex-col justify-between relative hover:border-[#1E3E62]/50 transition-all duration-200 group"
            >
              <div className="space-y-4">
                {/* Step Number Badge */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-lg bg-white border border-gray-200 flex items-center justify-center shadow-sm group-hover:bg-[#0B192C] group-hover:text-white transition-colors">
                    {getStepIcon(step.number)}
                  </div>
                  <span className="font-heading font-extrabold text-2xl text-[#F59E0B]">
                    0{step.number}
                  </span>
                </div>

                <h3 className="text-h3 font-heading text-[#0B192C] group-hover:text-[#1E3E62] transition-colors">
                  {formatTextWithPlaceholders(step.title, config)}
                </h3>

                <p className="text-sm text-[#1C1F23] font-body leading-relaxed">
                  {formatTextWithPlaceholders(step.description, config)}
                </p>
              </div>

              <div className="pt-6 mt-4 border-t border-gray-200 flex items-center justify-between">
                <span className="text-xs font-bold text-[#1E3E62] font-heading">
                  {step.highlight}
                </span>
                {idx < PROCESS_STEPS.length - 1 && (
                  <ArrowRight className="hidden lg:block w-4 h-4 text-[#F59E0B] -mr-2" />
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Process Action Callout */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 bg-[#F8FAFC] rounded-xl p-6 sm:p-8 border border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="font-heading font-bold text-xl text-[#0B192C]">
              Ready to start Step 1 right now?
            </h3>
            <p className="text-sm text-[#5A6470]">
              Call or text Kevin directly or fill out our 4-field free estimate form.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
            <a
              href={telLink}
              className="bg-[#1E3E62] hover:bg-[#1E3E62]/90 text-white font-heading font-semibold text-sm px-5 py-3 rounded-md text-center min-h-[48px] flex items-center justify-center"
            >
              Call Direct
            </a>
            <button
              onClick={onOpenEstimate}
              className="bg-[#F59E0B] hover:bg-[#F59E0B]/90 text-[#0B192C] font-heading font-bold text-sm px-6 py-3 rounded-md shadow text-center min-h-[48px] flex items-center justify-center"
            >
              Get Free Estimate
            </button>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
