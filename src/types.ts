export interface PlaceholderConfig {
  serviceArea: string;
  phone: string;
  licenseNumber: string;
  testimonial1Name: string;
  testimonial1City: string;
  testimonial1Text: string;
  testimonial1Project: string;
  testimonial2Name: string;
  testimonial2City: string;
  testimonial2Text: string;
  testimonial2Project: string;
  testimonial3Name: string;
  testimonial3City: string;
  testimonial3Text: string;
  testimonial3Project: string;
}

export interface EstimateFormData {
  fullName: string;
  phone: string;
  projectType: string;
  description: string;
  contactPreference?: 'phone' | 'text' | 'either';
  preferredTimeline?: string;
}

export interface ServiceCardItem {
  id: string;
  title: string;
  subtitle: string;
  bullets: string[];
  iconName: string;
  imageSeed: string;
  popularTag?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ProcessStep {
  number: number;
  title: string;
  description: string;
  highlight: string;
}
