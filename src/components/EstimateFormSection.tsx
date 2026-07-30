import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, Send, CheckCircle2, ShieldCheck, Clock, Calculator, Sparkles } from 'lucide-react';
import { PlaceholderConfig, EstimateFormData } from '../types';
import { formatTextWithPlaceholders, cleanPhoneForTelLink } from '../utils/placeholder';

interface EstimateFormSectionProps {
  config: PlaceholderConfig;
  preselectedTrade?: string;
}

export const EstimateFormSection: React.FC<EstimateFormSectionProps> = ({
  config,
  preselectedTrade
}) => {
  const serviceAreaText = formatTextWithPlaceholders(config.serviceArea, config);
  const displayPhone = config.phone === '[PHONE]' ? '415-786-4297' : config.phone;
  const telLink = cleanPhoneForTelLink(config.phone);

  const [formData, setFormData] = useState<EstimateFormData>({
    fullName: '',
    phone: '',
    projectType: preselectedTrade || 'Kitchen Upgrades',
    description: '',
    contactPreference: 'phone',
    preferredTimeline: 'As soon as possible'
  });

  useEffect(() => {
    if (preselectedTrade) {
      setFormData(prev => ({ ...prev, projectType: preselectedTrade }));
    }
  }, [preselectedTrade]);

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [showCalculator, setShowCalculator] = useState(false);
  const [estSqFt, setEstSqFt] = useState<number>(250);

  const projectTypes = [
    'Kitchen Upgrades',
    'Decks & Patios',
    'Tile & Masonry',
    'Carpentry',
    'Electrical & Plumbing',
    'Planning & Full Consultation'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone) {
      alert('Please fill out your name and phone number.');
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setIsSubmitted(true);
    }, 600);
  };

  // Instant ballpark calculator logic
  const calculateBallpark = () => {
    let basePerSqFt = 45;
    if (formData.projectType === 'Kitchen Upgrades') basePerSqFt = 85;
    if (formData.projectType === 'Tile & Masonry') basePerSqFt = 65;
    if (formData.projectType === 'Decks & Patios') basePerSqFt = 55;
    if (formData.projectType === 'Electrical & Plumbing') basePerSqFt = 70;

    const estLow = Math.round((estSqFt * basePerSqFt * 0.85) / 100) * 100;
    const estHigh = Math.round((estSqFt * basePerSqFt * 1.2) / 100) * 100;
    return { estLow, estHigh };
  };

  const { estLow, estHigh } = calculateBallpark();

  return (
    <section id="contact" className="py-16 lg:py-24 bg-[#0B192C] text-white relative overflow-hidden border-b border-[#1E3E62]/30">
      {/* Background Decorative Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1E3E6215_1px,transparent_1px),linear-gradient(to_bottom,#1E3E6215_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column Content */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#1E3E62] text-white font-heading font-semibold text-xs border border-[#1E3E62]">
              <Clock className="w-4 h-4 text-[#F59E0B]" />
              <span>Fast 24-Hour Response Guarantee</span>
            </div>

            <h2 className="text-h2 font-heading text-white tracking-tight">
              Tell Us About Your Project. The Estimate Is Free.
            </h2>

            <p className="text-body-spec text-gray-200 font-body text-base sm:text-lg">
              Speak directly with Kevin Llorente. No call centers, no high-pressure sales reps, and zero obligation. Fill out our simple 4-field form below or call/text Kevin directly.
            </p>

            {/* Direct Contact Callout Box */}
            <div className="bg-[#1E3E62]/40 p-6 rounded-xl border border-[#1E3E62] space-y-4">
              <h3 className="font-heading font-bold text-lg text-white">
                Prefer to Call or Text Right Now?
              </h3>
              <p className="text-sm text-gray-200 font-body">
                Kevin answers calls and texts personally throughout the workday across {serviceAreaText}.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <a
                  href={telLink}
                  className="flex-1 flex items-center justify-center gap-2 bg-[#1E3E62] hover:bg-[#1E3E62]/80 text-white font-heading font-bold text-sm py-3 px-4 rounded-md transition-colors min-h-[48px]"
                >
                  <Phone className="w-4 h-4 text-[#F59E0B]" />
                  <span>Call Direct</span>
                </a>
                <a
                  href="sms:4157864297"
                  className="flex-1 flex items-center justify-center gap-2 bg-[#1E3E62]/60 hover:bg-[#1E3E62] text-white font-heading font-bold text-sm py-3 px-4 rounded-md transition-colors min-h-[48px]"
                >
                  <MessageSquare className="w-4 h-4 text-[#F59E0B]" />
                  <span>Text Direct</span>
                </a>
              </div>
            </div>

            {/* Guarantees */}
            <div className="space-y-3 pt-2 text-sm text-gray-200 font-body">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-[#F59E0B] shrink-0" />
                <span>Your information is strictly private and never shared.</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#1E3E62] shrink-0" />
                <span>Detailed line-item written breakdown before any work.</span>
              </div>
            </div>
          </div>

          {/* Right Column Form Container */}
          <div className="lg:col-span-7 bg-white text-[#1C1F23] rounded-2xl p-6 sm:p-10 card-shadow border border-gray-100">
            
            {isSubmitted ? (
              <div className="text-center py-8 space-y-6">
                <div className="w-16 h-16 bg-[#1E3E62]/10 text-[#1E3E62] rounded-full flex items-center justify-center mx-auto border-2 border-[#1E3E62]">
                  <CheckCircle2 className="w-10 h-10 text-[#1E3E62]" />
                </div>
                
                <div className="space-y-2">
                  <span className="text-xs font-bold font-heading text-[#F59E0B] bg-[#F59E0B]/10 px-3 py-1 rounded-md">
                    Estimate Request Received
                  </span>
                  <h3 className="text-h3 font-heading text-[#0B192C]">
                    Thank You, {formData.fullName}!
                  </h3>
                  <p className="text-sm text-[#5A6470] font-body max-w-md mx-auto">
                    Kevin Llorente has received your project details for <strong className="text-[#0B192C]">{formData.projectType}</strong>. He will reach out via phone/text to {formData.phone} shortly to schedule your on-site walkthrough in {serviceAreaText}.
                  </p>
                </div>

                <div className="bg-[#F8FAFC] p-4 rounded-lg text-left text-xs sm:text-sm font-body space-y-2 border border-gray-200 max-w-md mx-auto">
                  <div className="flex justify-between border-b border-gray-200 pb-2">
                    <span className="text-[#5A6470]">Name:</span>
                    <span className="font-semibold text-[#0B192C]">{formData.fullName}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-200 pb-2">
                    <span className="text-[#5A6470]">Phone:</span>
                    <span className="font-semibold text-[#0B192C]">{formData.phone}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-200 pb-2">
                    <span className="text-[#5A6470]">Project Type:</span>
                    <span className="font-semibold text-[#0B192C]">{formData.projectType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#5A6470]">Scope Notes:</span>
                    <span className="font-semibold text-[#0B192C] truncate max-w-[200px]">{formData.description || 'On-site consultation request'}</span>
                  </div>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href={telLink}
                    className="bg-[#0B192C] text-white hover:bg-[#1E3E62] font-heading font-bold text-sm py-3 px-6 rounded-md transition-colors min-h-[48px] flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4 text-[#F59E0B]" />
                    <span>Call Kevin Now</span>
                  </a>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setFormData({
                        fullName: '',
                        phone: '',
                        projectType: 'Kitchen Upgrades',
                        description: '',
                        contactPreference: 'phone',
                        preferredTimeline: 'As soon as possible'
                      });
                    }}
                    className="bg-[#F8FAFC] text-[#0B192C] hover:bg-gray-200 font-heading font-semibold text-sm py-3 px-6 rounded-md transition-colors min-h-[48px]"
                  >
                    Submit Another Project
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Form Header */}
                <div className="flex items-center justify-between border-b border-gray-200 pb-4">
                  <div>
                    <h3 className="font-heading font-bold text-2xl text-[#0B192C]">
                      Free On-Site Estimate Request
                    </h3>
                    <p className="text-xs text-[#5A6470] font-body mt-0.5">
                      Four quick fields — Kevin will contact you directly.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowCalculator(!showCalculator)}
                    className="text-xs bg-[#1E3E62]/10 hover:bg-[#1E3E62]/20 text-[#1E3E62] font-heading font-bold px-3 py-1.5 rounded-md flex items-center gap-1.5 transition-colors"
                  >
                    <Calculator className="w-3.5 h-3.5 text-[#F59E0B]" />
                    <span>{showCalculator ? 'Hide Calculator' : 'Cost Ballpark'}</span>
                  </button>
                </div>

                {/* Optional Calculator Feature */}
                {showCalculator && (
                  <div className="bg-[#F8FAFC] p-4 rounded-xl border border-gray-200 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-heading font-bold text-xs text-[#0B192C] flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
                        Instant Ballpark Estimator
                      </span>
                      <span className="text-xs font-semibold text-[#1E3E62]">
                        ~ {estSqFt} sq ft scope
                      </span>
                    </div>
                    <input
                      type="range"
                      min="50"
                      max="1500"
                      step="25"
                      value={estSqFt}
                      onChange={(e) => setEstSqFt(Number(e.target.value))}
                      className="w-full accent-[#1E3E62]"
                    />
                    <div className="flex justify-between items-center text-xs font-body">
                      <span className="text-[#5A6470]">Estimated Trade Range:</span>
                      <span className="font-heading font-bold text-sm text-[#0B192C]">
                        ${estLow.toLocaleString()} – ${estHigh.toLocaleString()}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#5A6470]">
                      *Ballpark for initial planning. Final written pricing confirmed during Kevin's free on-site walkthrough.
                    </p>
                  </div>
                )}

                {/* Field 1: Full Name */}
                <div className="space-y-1.5">
                  <label htmlFor="fullName" className="block text-[11px] font-bold text-[#0B192C] font-heading uppercase tracking-widest">
                    1. Full Name <span className="text-[#F59E0B]">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    placeholder="e.g. Sarah Jenkins"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full h-12 input-polish px-4 rounded-md font-body text-base"
                  />
                </div>

                {/* Field 2: Phone Number */}
                <div className="space-y-1.5">
                  <label htmlFor="phone" className="block text-[11px] font-bold text-[#0B192C] font-heading uppercase tracking-widest">
                    2. Phone Number <span className="text-[#F59E0B]">*</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    placeholder="e.g. (415) 555-0199"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full h-12 input-polish px-4 rounded-md font-body text-base"
                  />
                </div>

                {/* Field 3: Project Type */}
                <div className="space-y-1.5">
                  <label htmlFor="projectType" className="block text-[11px] font-bold text-[#0B192C] font-heading uppercase tracking-widest">
                    3. Project Type
                  </label>
                  <select
                    id="projectType"
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full h-12 input-polish px-4 rounded-md font-body text-base appearance-none cursor-pointer"
                  >
                    {projectTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Field 4: Description */}
                <div className="space-y-1.5">
                  <label htmlFor="description" className="block text-[11px] font-bold text-[#0B192C] font-heading uppercase tracking-widest">
                    4. Brief Project Description
                  </label>
                  <textarea
                    id="description"
                    rows={3}
                    placeholder="Describe what you'd like to repair, upgrade, build or refinish..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full input-polish p-4 rounded-md font-body text-base resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full h-14 bg-[#0B192C] hover:bg-[#1E3E62] text-white font-heading font-bold text-sm uppercase tracking-widest rounded shadow-lg transition-colors flex items-center justify-center gap-2 mt-4 cursor-pointer active:scale-95 disabled:opacity-50"
                >
                  {submitting ? (
                    <span>Sending Request...</span>
                  ) : (
                    <>
                      <Send className="w-5 h-5 text-[#F59E0B]" />
                      <span>Send Estimate Request</span>
                    </>
                  )}
                </button>

                <p className="text-center text-xs text-[#5A6470] font-body">
                  No obligation · Free on-site walkthrough in {serviceAreaText} · Direct contractor service
                </p>

              </form>
            )}

          </div>

        </div>
      </div>
    </section>
  );
};
