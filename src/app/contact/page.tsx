import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { ExternalButton } from "@/components/ui/Button";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { FaqSection } from "@/components/home/FaqSection";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { pageMetadata } from "@/lib/seo";
import { photo } from "@/lib/photos";
import { siteConfig, whatsappHref } from "@/config/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact Us",
  description: `Start your interior design project with Mannat Space. Call or WhatsApp ${siteConfig.contact.phoneDisplay}, email ${siteConfig.contact.email}, or send an enquiry online.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        image={photo("heroes/contact.jpg")}
        eyebrow="Contact Us"
        title={
          <>
            Want to Connect? <em className="text-gold">Just Say Hello.</em>
          </>
        }
        description="Tell us about your space and what you have in mind. Our design team will get back to you."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />

      <section className="bg-ivory py-20 md:py-28">
        <div className="container-luxe grid gap-16 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <h2 className="text-4xl">Reach us directly</h2>
            <ul className="mt-10 space-y-8">
              <li>
                <p className="eyebrow text-gold-ink">Phone / WhatsApp</p>
                <a href={`tel:${siteConfig.contact.phoneE164}`} className="mt-2 flex items-center gap-3 font-serif text-2xl hover:text-gold-ink">
                  <Phone className="h-5 w-5 text-gold" aria-hidden /> {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <p className="eyebrow text-gold-ink">Email</p>
                <a href={`mailto:${siteConfig.contact.email}`} className="mt-2 flex items-center gap-3 font-serif text-2xl break-all hover:text-gold-ink">
                  <Mail className="h-5 w-5 shrink-0 text-gold" aria-hidden /> {siteConfig.contact.email}
                </a>
              </li>
              <li>
                <p className="eyebrow text-gold-ink">Service area</p>
                <p className="mt-2 flex items-center gap-3 font-serif text-2xl">
                  <MapPin className="h-5 w-5 text-gold" aria-hidden /> {siteConfig.serviceArea}
                </p>
              </li>
              <li>
                <p className="eyebrow text-gold-ink">Follow</p>
                <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="mt-2 flex items-center gap-3 font-serif text-2xl hover:text-gold-ink">
                  <InstagramIcon className="h-5 w-5 text-gold" /> Instagram
                </a>
              </li>
            </ul>
            <ExternalButton href={whatsappHref()} variant="dark" className="mt-12" aria-label="Enquire on WhatsApp (opens in a new tab)">
              <WhatsAppIcon className="h-4 w-4" /> Enquire on WhatsApp
            </ExternalButton>
            <ParallaxImage
              src={photo("contact/studio.jpg").src}
              alt={photo("contact/studio.jpg").alt}
              sizes="(min-width: 1024px) 30vw, 100vw"
              className="mt-14 aspect-[4/5] w-full max-w-sm"
            />
          </aside>

          <div className="relative lg:col-span-7 lg:col-start-6">
            <div className="bg-soft-white p-8 shadow-[0_30px_80px_-40px_rgba(23,23,23,0.25)] md:p-12">
              <h2 className="mb-10 text-4xl">Send an enquiry</h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
      <FaqSection />
    </>
  );
}
