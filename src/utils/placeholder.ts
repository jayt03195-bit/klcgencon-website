import { PlaceholderConfig } from '../types';

export function formatTextWithPlaceholders(text: string, config: PlaceholderConfig): string {
  if (!text) return '';
  return text
    .replace(/\[SERVICE AREA\]/g, config.serviceArea)
    .replace(/\[PHONE\]/g, config.phone)
    .replace(/\[LICENSE NUMBER\]/g, config.licenseNumber)
    .replace(/\[TESTIMONIAL 1\]\s*—?\s*/g, '')
    .replace(/\[TESTIMONIAL 2\]\s*—?\s*/g, '')
    .replace(/\[TESTIMONIAL 3\]\s*—?\s*/g, '');
}

export function cleanPhoneForTelLink(phone: string): string {
  if (!phone || phone.includes('PHONE')) {
    return 'tel:';
  }
  return `tel:${phone.replace(/[^0-9+]/g, '')}`;
}

export function cleanPhoneForSmsLink(phone: string): string {
  if (!phone || phone.includes('PHONE')) {
    return 'sms:';
  }
  return `sms:${phone.replace(/[^0-9+]/g, '')}`;
}
