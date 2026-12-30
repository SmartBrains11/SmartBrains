/**
 * Saved EmailJS configuration & helper backup for Smart Brains India contact forms.
 *
 * Currently, ContactClient.tsx and ContactPopup.tsx send form submissions to
 * WhatsApp (917386209090) via CONTACT_DELIVERY_MODE = 'whatsapp'.
 *
 * To re-enable EmailJS at any time, either:
 * 1) Change CONTACT_DELIVERY_MODE from 'whatsapp' to 'email' in ContactClient.tsx
 *    and ContactPopup.tsx, OR
 * 2) Import sendInquiryByEmail from this module.
 */
import emailjs from '@emailjs/browser';

export const EMAILJS_BACKUP_CONFIG = {
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID ?? 'service_yv2p4rh',
  templateId: process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID ?? 'template_srxnagn',
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY ?? 'soJLwCs94fCTltPBi',
  toEmail: 'smartbrainsindia11@gmail.com',
} as const;

export interface InquiryEmailPayload {
  name: string;
  mobile: string;
  email?: string;
  city?: string;
  program?: string;
  childAge?: string;
  query?: string;
}

export async function sendInquiryByEmail(payload: InquiryEmailPayload) {
  return emailjs.send(
    EMAILJS_BACKUP_CONFIG.serviceId,
    EMAILJS_BACKUP_CONFIG.templateId,
    {
      name: payload.name,
      mobile: payload.mobile,
      email: payload.email ?? '',
      city: payload.city ?? '',
      program: payload.program ?? '',
      childAge: payload.childAge ?? '',
      query: payload.query ?? '',
      reply_to: payload.email || EMAILJS_BACKUP_CONFIG.toEmail,
    },
    EMAILJS_BACKUP_CONFIG.publicKey
  );
}
