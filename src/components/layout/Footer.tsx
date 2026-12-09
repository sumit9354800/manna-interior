import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { ExternalButton } from "@/components/ui/Button";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { mainNav } from "@/config/navigation";
import { siteConfig, whatsappHref } from "@/config/site";
import { services } from "@/data/services";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-charcoal text-ivory">
      <div className="container-luxe pt-24 pb-10">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo tone="light" />
            <p className="mt-8 max-w-sm text-sm leading-relaxed text-ivory/60">
              A premium interior design studio crafting refined, personal homes across {siteConfig.serviceArea} —
              from modular kitchens to complete luxury residences.
            </p>
            <ExternalButton href={whatsappHref()} className="mt-10" aria-label="Enquire on WhatsApp (opens in a new tab)">
              <WhatsAppIcon className="h-4 w-4" /> Enquire on WhatsApp
            </ExternalButton>
          </div>

          <nav aria-label="Footer menu" className="lg:col-span-2">
            <h2 className="eyebrow mb-6 font-sans text-gold">Menu</h2>
            <ul className="space-y-3 text-sm text-ivory/70">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="transition-colors hover:text-gold">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer services" className="lg:col-span-3">
            <h2 className="eyebrow mb-6 font-sans text-gold">Services</h2>
            <ul className="space-y-3 text-sm text-ivory/70">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="transition-colors hover:text-gold">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="eyebrow mb-6 font-sans text-gold">Contact</h2>
            <ul className="space-y-4 text-sm text-ivory/70">
              <li>
                <a href={`tel:${siteConfig.contact.phoneE164}`} className="flex items-center gap-3 transition-colors hover:text-gold">
                  <Phone className="h-4 w-4 text-gold" aria-hidden /> {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-3 transition-colors hover:text-gold">
                  <Mail className="h-4 w-4 text-gold" aria-hidden /> {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-gold" aria-hidden /> Serving {siteConfig.serviceArea}
              </li>
              <li>
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition-colors hover:text-gold"
                >
                  <InstagramIcon className="h-4 w-4 text-gold" /> Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p aria-hidden className="mt-24 font-serif text-[18vw] leading-[0.8] tracking-[0.04em] text-ivory/[0.04] select-none lg:text-[13rem]">
          Mannat Space
        </p>

        <div className="hairline mt-6" />
        <div className="mt-8 flex flex-col justify-between gap-4 text-xs text-ivory/50 md:flex-row">
          <p>
            © {siteConfig.credit.year} {siteConfig.name} | Made with <span aria-label="love">❤️</span> by {siteConfig.credit.label}
          </p>
          <p>Interior Design &amp; Architecture · {siteConfig.serviceArea}</p>
        </div>
      </div>
    </footer>
  );
}
