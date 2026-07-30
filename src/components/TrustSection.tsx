import React from 'react';
import { ShieldCheck, FileCheck, MapPin, Award, CheckCircle2, Download } from 'lucide-react';
import { PlaceholderConfig } from '../types';
import { formatTextWithPlaceholders } from '../utils/placeholder';

interface TrustSectionProps {
  config: PlaceholderConfig;
  onOpenEstimate: () => void;
}

export const TrustSection: React.FC<TrustSectionProps> = ({ config, onOpenEstimate }) => {
  const serviceAreaText = formatTextWithPlaceholders(config.serviceArea, config);
  const licenseText = formatTextWithPlaceholders(config.licenseNumber, config);

  return (
    <section className="py-16 lg:py-20 section-wash-gradient border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Trust Card Container */}
        <div className="bg-[#0B192C] rounded-2xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          {/* Subtle Background Accent Circle */}
          <div className="absolute -right-16 -bottom-16 w-80 h-80 rounded-full bg-[#1E3E62]/20 blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Header & Badges */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#1E3E62] text-white font-heading font-semibold text-xs border border-[#1E3E62]/80">
                <ShieldCheck className="w-4 h-4 text-[#F59E0B]" />
                <span>Verified Credentials & Consumer Protection</span>
              </div>

              <h2 className="text-h2 font-heading text-white tracking-tight">
                Complete Peace of Mind on Your Property Investment
              </h2>

              <p className="text-body-spec text-gray-200 font-body text-base sm:text-lg">
                Your home is your largest asset. KLC GENCON operates under strict state licensing, comprehensive liability coverage, and absolute price transparency before a single tool touches your home.
              </p>

              {/* 4 Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                
                {/* Badge 1: General Contracting */}
                <div className="flex items-start gap-3 bg-[#1E3E62]/40 p-4 rounded-xl border border-[#1E3E62]/60">
                  <Award className="w-6 h-6 text-[#F59E0B] shrink-0 mt-1" />
                  <div>
                    <h4 className="font-heading font-bold text-base text-white">
                      Licensed & Bonded
                    </h4>
                    <p className="text-xs text-gray-300 font-body mt-0.5">
                      Full professional contractor protection
                    </p>
                  </div>
                </div>

                {/* Badge 2: Insurance */}
                <div className="flex items-start gap-3 bg-[#1E3E62]/40 p-4 rounded-xl border border-[#1E3E62]/60">
                  <FileCheck className="w-6 h-6 text-[#F59E0B] shrink-0 mt-1" />
                  <div>
                    <h4 className="font-heading font-bold text-base text-white">
                      Insurance Certificate
                    </h4>
                    <p className="text-xs text-gray-300 font-body mt-0.5">
                      $2M General Liability & Workers' Comp on request
                    </p>
                  </div>
                </div>

                {/* Badge 3: Written Estimates */}
                <div className="flex items-start gap-3 bg-[#1E3E62]/40 p-4 rounded-xl border border-[#1E3E62]/60">
                  <CheckCircle2 className="w-6 h-6 text-[#F59E0B] shrink-0 mt-1" />
                  <div>
                    <h4 className="font-heading font-bold text-base text-white">
                      Written Itemized Scope
                    </h4>
                    <p className="text-xs text-gray-300 font-body mt-0.5">
                      Fixed line-item estimates with zero surprise fees
                    </p>
                  </div>
                </div>

                {/* Badge 4: Local Since 2005 */}
                <div className="flex items-start gap-3 bg-[#1E3E62]/40 p-4 rounded-xl border border-[#1E3E62]/60">
                  <MapPin className="w-6 h-6 text-[#F59E0B] shrink-0 mt-1" />
                  <div>
                    <h4 className="font-heading font-bold text-base text-white">
                      Local Since 2005
                    </h4>
                    <p className="text-xs text-gray-300 font-body mt-0.5">
                      20+ year local reputation serving {serviceAreaText}
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Right Callout Card */}
            <div className="lg:col-span-5 bg-white text-[#1C1F23] rounded-xl p-6 sm:p-8 card-shadow space-y-6">
              <div className="border-b border-gray-100 pb-4">
                <span className="text-xs font-bold font-heading text-[#1E3E62] uppercase tracking-wider">
                  Contractor Verification
                </span>
                <h3 className="font-heading font-bold text-xl text-[#0B192C] mt-1">
                  Want Proof of Licensing & Insurance?
                </h3>
                <p className="text-sm text-[#5A6470] mt-1 font-body">
                  We gladly provide digital copies of our active contractor license and insurance certificate prior to your on-site walkthrough.
                </p>
              </div>

              <div className="space-y-3 text-sm text-[#1C1F23]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1E3E62]" />
                  <span>Verified state contractor license</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1E3E62]" />
                  <span>Official bond & liability coverage documentation</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1E3E62]" />
                  <span>Direct phone line to owner Kevin Llorente</span>
                </div>
              </div>

              <button
                onClick={onOpenEstimate}
                className="w-full bg-[#F59E0B] hover:bg-[#F59E0B]/90 text-[#0B192C] font-heading font-bold py-3.5 px-4 rounded-md shadow transition-colors text-sm flex items-center justify-center gap-2 min-h-[48px]"
              >
                <span>Request Free Estimate & Credential Package</span>
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
