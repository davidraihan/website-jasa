import { siteConfig } from '@/config/site';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const waMessages = {
  general: `Halo ${siteConfig.name}, saya ingin konsultasi pembuatan website.`,
  pricing: (packageName: string) =>
    `Halo ${siteConfig.name}, saya tertarik dengan paket ${packageName}. Bisa dibantu?`,
};
