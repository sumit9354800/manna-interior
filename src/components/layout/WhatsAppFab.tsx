import { whatsappHref } from "@/config/site";
import { WhatsAppIcon } from "@/components/ui/Icons";

export function WhatsAppFab() {
  return (
    <a
      href={whatsappHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Mannat Space on WhatsApp (opens in a new tab)"
      className="group fixed right-5 bottom-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-charcoal text-gold shadow-[0_10px_30px_rgba(0,0,0,0.25)] ring-1 ring-gold/40 transition-transform duration-500 hover:-translate-y-1 md:right-8 md:bottom-8"
    >
      <WhatsAppIcon className="h-6 w-6" />
    </a>
  );
}
