import React from 'react';
import { UserCheck, Award, MapPin, Calendar, CheckCircle } from 'lucide-react';
import { PlaceholderConfig } from '../types';
import { formatTextWithPlaceholders } from '../utils/placeholder';

interface AboutSectionProps {
  config: PlaceholderConfig;
  onOpenEstimate: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ config, onOpenEstimate }) => {
  const serviceAreaText = formatTextWithPlaceholders(config.serviceArea, config);

  return (
    <section id="about" className="py-16 lg:py-24 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Narrative Column */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#1E3E62]/10 text-[#1E3E62] font-heading font-bold text-xs">
              <UserCheck className="w-4 h-4" />
              <span>Meet Your General Contractor</span>
            </div>

            <h2 className="text-h2 font-heading text-[#0B192C] tracking-tight">
              Experience You Can Trust
            </h2>

            <div className="space-y-4 text-body-spec text-[#1C1F23] font-body text-base sm:text-lg">
              <p>
                KLC General Contractors has been helping homeowners improve, repair, and transform their properties for more than three decades.
              </p>
              <p>
                We understand that every home is different. That’s why we work closely with each client to recommend practical solutions that match your goals, timeline, and budget.
              </p>
              <p>
                Whether it’s a single repair or a complete renovation, our commitment remains the same:
              </p>
            </div>

            {/* Commitment Bullets */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2.5 p-3.5 rounded-lg bg-[#F8FAFC] border border-gray-200">
                <CheckCircle className="w-5 h-5 text-[#1E3E62] shrink-0" />
                <span className="font-heading font-semibold text-[#0B192C] text-base">Reliable workmanship</span>
              </div>
              <div className="flex items-center gap-2.5 p-3.5 rounded-lg bg-[#F8FAFC] border border-gray-200">
                <CheckCircle className="w-5 h-5 text-[#1E3E62] shrink-0" />
                <span className="font-heading font-semibold text-[#0B192C] text-base">Honest communication</span>
              </div>
              <div className="flex items-center gap-2.5 p-3.5 rounded-lg bg-[#F8FAFC] border border-gray-200">
                <CheckCircle className="w-5 h-5 text-[#1E3E62] shrink-0" />
                <span className="font-heading font-semibold text-[#0B192C] text-base">Attention to detail</span>
              </div>
              <div className="flex items-center gap-2.5 p-3.5 rounded-lg bg-[#F8FAFC] border border-gray-200">
                <CheckCircle className="w-5 h-5 text-[#1E3E62] shrink-0" />
                <span className="font-heading font-semibold text-[#0B192C] text-base">Professional results</span>
              </div>
            </div>

            {/* Action */}
            <div className="pt-2">
              <button
                onClick={onOpenEstimate}
                className="inline-flex items-center gap-2 bg-[#0B192C] hover:bg-[#1E3E62] text-white font-heading font-bold text-sm sm:text-base px-6 py-3.5 rounded-md transition-colors min-h-[48px]"
              >
                <span>Schedule an On-Site Meeting With Kevin</span>
              </button>
            </div>
          </div>

          {/* Right Column Image & Guarantee Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="relative rounded-2xl overflow-hidden shadow-lg border border-gray-200 group">
              <img
                src="https://labs.google/fx/api/og-image/shared/1bf213d8-24a5-4e5b-a5b5-a5b546a9080d"
                alt="Woodworking carpentry craftsmanship by Kevin Llorente"
                className="w-full h-[360px] sm:h-[420px] object-cover transition-transform duration-500 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C] via-[#0B192C]/30 to-transparent flex flex-col justify-end p-6 text-white">
                <span className="text-xs font-bold font-heading text-[#F59E0B] uppercase tracking-wider mb-1">
                  Single Contractor Accountability
                </span>
                <h3 className="font-heading font-bold text-xl text-white">
                  "I inspect every joint, wire, tile line, and fitting myself."
                </h3>
                <p className="text-xs text-gray-200 mt-1 font-body">
                  — Kevin Llorente, Owner & Licensed Contractor
                </p>
              </div>
            </div>

            {/* Trust Points */}
            <div className="bg-[#F8FAFC] rounded-xl p-6 border border-gray-200 space-y-3">
              <h4 className="font-heading font-bold text-base text-[#0B192C]">
                What Kevin's Personal Oversight Means for Your Home:
              </h4>
              <ul className="space-y-2 text-sm text-[#1C1F23]">
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-[#1E3E62] shrink-0 mt-0.5" />
                  <span>Zero finger-pointing between separate trade subcontractors</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-[#1E3E62] shrink-0 mt-0.5" />
                  <span>Direct phone updates directly from the job site</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-4 h-4 text-[#1E3E62] shrink-0 mt-0.5" />
                  <span>Strict protection of your home's living areas during construction</span>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
