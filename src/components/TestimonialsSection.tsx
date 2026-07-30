import React from 'react';
import { Star, ExternalLink, Quote, ThumbsUp } from 'lucide-react';
import { PlaceholderConfig } from '../types';
import { formatTextWithPlaceholders } from '../utils/placeholder';

interface TestimonialsSectionProps {
  config: PlaceholderConfig;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ config }) => {
  const testimonials = [
    {
      id: 't1',
      name: config.testimonial1Name,
      city: formatTextWithPlaceholders(config.testimonial1City, config),
      project: config.testimonial1Project,
      text: formatTextWithPlaceholders(config.testimonial1Text, config)
    },
    {
      id: 't2',
      name: config.testimonial2Name,
      city: formatTextWithPlaceholders(config.testimonial2City, config),
      project: config.testimonial2Project,
      text: formatTextWithPlaceholders(config.testimonial2Text, config)
    },
    {
      id: 't3',
      name: config.testimonial3Name,
      city: formatTextWithPlaceholders(config.testimonial3City, config),
      project: config.testimonial3Project,
      text: formatTextWithPlaceholders(config.testimonial3Text, config)
    }
  ];

  return (
    <section id="testimonials" className="py-16 lg:py-24 bg-[#F8FAFC] border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-md bg-[#1E3E62]/10 text-[#1E3E62] font-heading font-bold text-xs">
            <div className="flex text-[#F59E0B]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-[#F59E0B]" />
              ))}
            </div>
            <span>Homeowner Reviews</span>
          </div>

          <h2 className="text-h2 font-heading text-[#0B192C] tracking-tight">
            What Local Homeowners Say About Working With Kevin
          </h2>

          <p className="text-body-spec text-[#5A6470] font-body text-base sm:text-lg mx-auto">
            Real feedback from homeowners who wanted one accountable, master general contractor instead of managing rotating crews.
          </p>
        </div>

        {/* 3 Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-xl p-6 sm:p-8 card-shadow border border-gray-100 flex flex-col justify-between hover:border-[#1E3E62]/40 transition-all duration-200 relative group"
            >
              <div className="space-y-4">
                {/* 5-Star Rating & Quote Icon */}
                <div className="flex items-center justify-between">
                  <div className="flex text-[#F59E0B]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[#F59E0B]" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-[#1E3E62]/20 group-hover:text-[#1E3E62]/40 transition-colors" />
                </div>

                <p className="text-sm sm:text-base text-[#1C1F23] font-body leading-relaxed italic">
                  "{t.text}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-6 mt-6 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <h4 className="font-heading font-bold text-base text-[#0B192C]">
                    {t.name}
                  </h4>
                  <p className="text-xs text-[#5A6470] font-body">
                    {t.project} · {t.city}
                  </p>
                </div>
                <div className="w-8 h-8 rounded-full bg-[#F8FAFC] flex items-center justify-center text-[#1E3E62]">
                  <ThumbsUp className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Prominent Google Reviews Link */}
        <div className="mt-12 text-center">
          <a
            href="https://google.com/maps"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-white hover:bg-gray-50 text-[#0B192C] font-heading font-bold text-sm sm:text-base px-6 py-4 rounded-xl border border-gray-300 card-shadow transition-all duration-150 group min-h-[48px]"
          >
            <div className="flex text-[#F59E0B]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#F59E0B]" />
              ))}
            </div>
            <span>Read Verified Reviews on Google Business Profile</span>
            <ExternalLink className="w-4 h-4 text-[#1E3E62] group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>

      </div>
    </section>
  );
};
