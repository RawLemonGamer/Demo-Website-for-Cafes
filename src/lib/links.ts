import { CafeConfig } from '../types';

/**
 * Generates the direct WhatsApp booking URL with a pre-written message
 * directed towards the cafe's configured phone number (e.g. +919140225637).
 */
export function getWhatsAppBookingUrl(config: CafeConfig): string {
  const rawNumber = config.contact.whatsappNumber || '+919140225637';
  const cleanNumber = rawNumber.replace(/[^0-9]/g, '');
  const message = config.contact.whatsappMessage || 'Hey, I would like to book a seat at your cafe';
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Trigger immediate redirection to WhatsApp for table booking.
 */
export function redirectToWhatsAppBooking(config: CafeConfig) {
  const url = getWhatsAppBookingUrl(config);
  window.open(url, '_blank', 'noopener,noreferrer');
}
