import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl, waMessages } from '@/lib/whatsapp';

export function WhatsAppFloatingButton() {
  const href = buildWhatsAppUrl(waMessages.general);

  return (
    <aside aria-label="Kontak cepat WhatsApp">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat via WhatsApp"
        className="fixed right-4 bottom-4 z-50 inline-flex min-h-14 items-center gap-2 rounded-full bg-wa px-5 font-semibold text-white shadow-lg transition-transform hover:scale-105 [margin-bottom:env(safe-area-inset-bottom,0px)]"
      >
        <MessageCircle className="h-6 w-6" aria-hidden="true" />
        <span className="sr-only sm:not-sr-only">Chat via WhatsApp</span>
      </a>
    </aside>
  );
}
