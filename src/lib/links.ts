import { CafeConfig } from '../types';

/**
 * Generates an optional WhatsApp booking URL if a number is configured.
 * If whatsappBookingUrl is explicitly set, it will be used directly.
 * If whatsappNumber is set (e.g. client's business phone), it generates a pre-filled booking message:
 * "Hi! I'd like to book a table for [number] people on [date] at [time]."
 * Returns null if no WhatsApp number is configured (making WhatsApp completely optional).
 */
export function getWhatsAppBookingUrl(config: CafeConfig): string | null {
  if (config.contact.whatsappBookingUrl && config.contact.whatsappBookingUrl.trim() !== '') {
    return config.contact.whatsappBookingUrl;
  }

  const rawNumber = config.contact.whatsappNumber;
  if (!rawNumber || rawNumber.trim() === '') {
    return null;
  }

  const cleanNumber = rawNumber.replace(/[^0-9]/g, '');
  if (!cleanNumber) {
    return null;
  }

  const message =
    config.contact.whatsappMessage ||
    "Hi! I'd like to book a table for [number] people on [date] at [time].";

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Returns the primary booking URL for reservations.
 * Configured via `config.contact.bookingUrl`.
 * Structure accommodates:
 * - OpenTable
 * - Resy
 * - Toast
 * - Restaurant's own booking engine
 * - Client's WhatsApp booking link
 * - A tel: phone link (e.g. "tel:+12125550198")
 */
export function getBookingUrl(config: CafeConfig): string {
  if (config.contact.bookingUrl && config.contact.bookingUrl.trim() !== '') {
    return config.contact.bookingUrl;
  }
  const waUrl = getWhatsAppBookingUrl(config);
  if (waUrl) {
    return waUrl;
  }
  return 'https://www.opentable.com';
}

/**
 * Trigger reservation action based on the configured bookingUrl.
 */
export function handleBookingAction(config: CafeConfig) {
  const url = getBookingUrl(config);
  if (url.startsWith('tel:')) {
    window.location.href = url;
  } else {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}

/**
 * Optional backward compatibility helper.
 */
export function redirectToWhatsAppBooking(config: CafeConfig) {
  handleBookingAction(config);
}
