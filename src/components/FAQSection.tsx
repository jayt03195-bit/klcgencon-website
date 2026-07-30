import React, { useState } from 'react';
import { ChevronDown, HelpCircle, Phone, MessageSquare } from 'lucide-react';
import { FAQ_DATA } from '../data/content';
import { PlaceholderConfig } from '../types';
import { formatTextWithPlaceholders, cleanPhoneForTelLink } from '../utils/placeholder';

interface FAQSectionProps {
  config: PlaceholderConfig;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ config }) => {
  const [openId, setOpenId] = useState<string | null>('faq-1');
  const displayPhone = config.phone === '[PHONE]' ? '415-786-4297' : config.phone;
  const telLink = cleanPhoneForTelLink(config.phone);

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="py-16 lg:py-24 bg-white border-b border-gray-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#1E3E62]/10 text-[#1E3E62] font-heading font-bold text-xs">
            <HelpCircle className="w-4 h-4" />
            <span>Clear Answers</span>
          </div>

          <h2 className="text-h2 font-heading text-[#0B192C] tracking-tight">
            Frequently Asked Questions
          </h2>

          <p className="text-body-spec text-[#5A6470] font-body text-base sm:text-lg mx-auto">
            Everything you need to know about working with KLC GENCON, licensing, estimates, and project execution.
          </p>
        </div>

        {/* 7 Questions Accordion List */}
        <div className="space-y-4">
          {FAQ_DATA.map((faq) => {
            const isOpen = openId === faq.id;
            const formattedQuestion = formatTextWithPlaceholders(faq.question, config);
            const formattedAnswer = formatTextWithPlaceholders(faq.answer, config);

            return (
              <div
                key={faq.id}
                className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'border-[#1E3E62] bg-[#F8FAFC] card-shadow'
                    : 'border-gray-200 bg-white hover:border-gray-300'
                }`}
              >
                <button
                  onClick={() => toggleAccordion(faq.id)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 focus:outline-none focus:ring-2 focus:ring-[#1E3E62] min-h-[52px]"
                  aria-expanded={isOpen}
                >
                  <span className="font-heading font-bold text-lg sm:text-xl text-[#0B192C]">
                    {formattedQuestion}
                  </span>
                  <div className={`p-1.5 rounded-full transition-transform duration-200 ${
                    isOpen ? 'rotate-180 bg-[#1E3E62] text-white' : 'bg-gray-100 text-[#0B192C]'
                  }`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 sm:pb-6 text-sm sm:text-base text-[#1C1F23] font-body leading-relaxed border-t border-gray-200/60 pt-4">
                    {formattedAnswer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* FAQ Support Footer Callout */}
        <div className="mt-12 text-center bg-[#F8FAFC] p-6 rounded-xl border border-gray-200 space-y-3">
          <h3 className="font-heading font-bold text-lg text-[#0B192C]">
            Have a unique question about your home project?
          </h3>
          <p className="text-sm text-[#5A6470] font-body max-w-lg mx-auto">
            Kevin Llorente is happy to answer any questions about scope, codes, or trade feasibility over the phone or text.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={telLink}
              className="inline-flex items-center justify-center gap-2 bg-[#0B192C] hover:bg-[#1E3E62] text-white font-heading font-bold text-sm py-3 px-5 rounded-md transition-colors min-h-[48px]"
            >
              <Phone className="w-4 h-4 text-[#F59E0B]" />
              <span>Call Direct</span>
            </a>
            <a
              href="sms:4157864297"
              className="inline-flex items-center justify-center gap-2 bg-[#1E3E62] hover:bg-[#1E3E62]/90 text-white font-heading font-bold text-sm py-3 px-5 rounded-md transition-colors min-h-[48px]"
            >
              <MessageSquare className="w-4 h-4 text-[#F59E0B]" />
              <span>Text Direct</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
