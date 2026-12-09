"use client";

import { useEffect, useState } from "react";
import { Menu, X, Phone, Mail } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { NavLinks } from "./NavLinks";
import { primaryCta } from "@/config/navigation";
import { siteConfig, whatsappHref } from "@/config/site";
import { WhatsAppIcon, InstagramIcon } from "@/components/ui/Icons";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Header stays transparent (light text) while it overlaps a section marked data-header="dark"
    const onScroll = () => {
      const overDark = Array.from(document.querySelectorAll<HTMLElement>('[data-header="dark"]')).some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= 10 && r.bottom >= 90;
      });
      setScrolled(window.scrollY > 40 && !overDark);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled && !open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,padding] duration-700 ease-(--ease-luxe)",
        solid ? "bg-ivory/92 py-3 shadow-[0_1px_0_rgba(23,23,23,0.06)] backdrop-blur-md" : "bg-transparent py-6",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:bg-gold focus:px-4 focus:py-2 focus:text-charcoal"
      >
        Skip to content
      </a>
      <div className="container-luxe flex items-center justify-between gap-6">
        <Logo tone={solid ? "dark" : "light"} className="relative z-10" />

        <nav aria-label="Main" className="hidden lg:block">
          <NavLinks
            className="flex items-center gap-9"
            linkClassName={cn(
              "text-[0.72rem] font-semibold tracking-[0.2em] uppercase transition-colors",
              solid ? "text-charcoal hover:text-gold-ink" : "text-ivory/90 hover:text-ivory",
            )}
          />
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden sm:block">
            <ButtonLink href={primaryCta.href} variant={solid ? "dark" : "gold"} className="px-6 py-3">
              {primaryCta.label}
            </ButtonLink>
          </span>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className={cn(
              "relative z-10 grid h-11 w-11 place-items-center border transition-colors lg:hidden",
              solid ? "border-charcoal/20 text-charcoal" : "border-ivory/30 text-ivory",
            )}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        data-lenis-prevent
        className={cn(
          "fixed inset-0 bg-charcoal text-ivory transition-[opacity,visibility] duration-500 lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <div className="container-luxe flex h-full flex-col justify-between overflow-y-auto pt-32 pb-10">
          <nav aria-label="Mobile">
            <NavLinks
              onNavigate={() => setOpen(false)}
              className="flex flex-col gap-2"
              linkClassName="font-serif text-4xl sm:text-5xl text-ivory"
            />
          </nav>
          <div className="mt-12 space-y-4 text-sm text-ivory/70">
            <ButtonLink href={primaryCta.href} onClick={() => setOpen(false)} className="w-full">
              {primaryCta.label}
            </ButtonLink>
            <a href={`tel:${siteConfig.contact.phoneE164}`} className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-gold" /> {siteConfig.contact.phoneDisplay}
            </a>
            <a href={`mailto:${siteConfig.contact.email}`} className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-gold" /> {siteConfig.contact.email}
            </a>
            <div className="flex gap-4 pt-2">
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                <WhatsAppIcon className="h-5 w-5 text-gold" />
              </a>
              <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <InstagramIcon className="h-5 w-5 text-gold" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
