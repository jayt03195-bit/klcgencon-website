import { PlaceholderConfig } from '../types';

export function formatTextWithPlaceholders(text: string, config: PlaceholderConfig): string {
  if (!text) return '';
  return text
    .replace(/\[SERVICE AREA\]/g, config.serviceArea)
    .replace(/\[PHONE\]/g, config.phone)
    .replace(/\[LICENSE NUMBER\]/g, config.licenseNumber)
    .replace(/\[TESTIMONIAL 1\]/g, config.testimonial1Text)
    .replace(/\[TESTIMONIAL 2\]/g, config.testimonial2Text)
    .replace(/\[TESTIMONIAL 3\]/g, config.testimonial3Text);
}

export function cleanPhoneForTelLink(phone: string): string {
  if (!phone || phone.includes('PHONE')) {
    return 'tel:4157864297';
  }
  return `tel:${phone.replace(/[^0-9+]/g, '')}`;
}

export function cleanPhoneForSmsLink(phone: string): string {
  if (!phone || phone.includes('PHONE')) {
    return 'sms:4157864297';
  }
  return `sms:${phone.replace(/[^0-9+]/g, '')}`;
}
