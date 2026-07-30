import React from 'react';
import { Utensils, Flame, Layers, Hammer, Wrench, ClipboardCheck, ArrowRight, Check } from 'lucide-react';
import { SERVICES_DATA } from '../data/content';
import { PlaceholderConfig } from '../types';
import { formatTextWithPlaceholders } from '../utils/placeholder';

interface ServicesSectionProps {
  config: PlaceholderConfig;
  onOpenEstimateForTrade: (tradeTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  config,
  onOpenEstimateForTrade
}) => {
  const getTradeIcon = (iconName: string) => {
    switch (iconName) {
      case 'Utensils':
        return <Utensils className="w-6 h-6 text-[#0B192C]" />;
      case 'Flame':
        return <Flame className="w-6 h-6 text-[#0B192C]" />;
      case 'Layers':
        return <Layers className="w-6 h-6 text-[#0B192C]" />;
      case 'Hammer':
        return <Hammer className="w-6 h-6 text-[#0B192C]" />;
      case 'Wrench':
        return <Wrench className="w-6 h-6 text-[#0B192C]" />;
      case 'ClipboardCheck':
      default:
        return <ClipboardCheck className="w-6 h-6 text-[#0B192C]" />;
    }
  };

  const getTradeImage = (seed: string) => {
    switch (seed) {
      case 'kitchen-remodel':
        return 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=600&q=80';
      case 'deck-patio':
        return 'https://images.unsplash.com/photo-1591825729269-caeb344f6df2?auto=format&fit=crop&w=600&q=80';
      case 'tile-masonry':
        return 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=600&q=80';
      case 'carpentry':
        return 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80';
      case 'plumbing-electrical':
        return 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80';
      case 'blueprint-planning':
      default:
        return 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=600&q=80';
    }
  };

  return (
    <section id="services" className="py-16 lg:py-24 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <span className="text-xs font-bold font-heading text-[#1E3E62] bg-[#1E3E62]/10 px-3 py-1 rounded-md uppercase tracking-wider">
            Our Core Trades
          </span>
          <h2 className="text-h2 font-heading text-[#0B192C] tracking-tight">
            Six Specialized Trades Under One General Contractor License
          </h2>
          <p className="text-body-spec text-[#5A6470] font-body text-base sm:text-lg mx-auto">
            From cabinet refinishing and countertop swaps to custom outdoor decks and full tile masonry, Kevin Llorente executes every trade with precision.
          </p>
        </div>

        {/* 6 Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              className="bg-[#F8FAFC] rounded-xl overflow-hidden card-shadow border border-gray-200/80 flex flex-col justify-between hover:border-[#1E3E62]/50 transition-all duration-200 group"
            >
              <div>
                {/* Image & Badge */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={getTradeImage(service.imageSeed)}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/80 via-transparent to-transparent" />
                  
                  {service.popularTag && (
                    <div className="absolute top-3 right-3 bg-[#F59E0B] text-[#0B192C] font-heading font-bold text-xs px-3 py-1 rounded-md shadow">
                      {service.popularTag}
                    </div>
                  )}

                  <div className="absolute bottom-3 left-4 flex items-center gap-2 text-white">
                    <div className="p-2 rounded-md bg-white shadow-md">
                      {getTradeIcon(service.iconName)}
                    </div>
                    <span className="font-heading font-bold text-sm tracking-wide text-white drop-shadow-sm">
                      Master Trade
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  <h3 className="text-h3 font-heading text-[#0B192C]">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-semibold text-[#1E3E62] font-body">
                    {service.subtitle}
                  </p>

                  <ul className="space-y-2 pt-2 border-t border-gray-200">
                    {service.bullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#1C1F23]">
                        <Check className="w-4 h-4 text-[#1E3E62] shrink-0 mt-0.5" />
                        <span>{formatTextWithPlaceholders(bullet, config)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Card Footer Button */}
              <div className="p-6 pt-0">
                <button
                  onClick={() => onOpenEstimateForTrade(service.title)}
                  className="w-full bg-[#0B192C] hover:bg-[#1E3E62] text-white font-heading font-bold text-sm py-3 px-4 rounded-md transition-colors flex items-center justify-center gap-2 min-h-[48px]"
                >
                  <span>Get Estimate for {service.title}</span>
                  <ArrowRight className="w-4 h-4 text-[#F59E0B]" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
