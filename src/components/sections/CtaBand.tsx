import Image from "next/image";
import { ButtonLink, ExternalButton } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/Icons";
import { Reveal } from "@/components/motion/Reveal";
import { whatsappHref } from "@/config/site";

export function CtaBand({
  title = "Let’s build a home that tells your story.",
  text = "Share a few details about your space and our design team will get in touch to plan the next step.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section data-header="dark" className="relative overflow-hidden bg-charcoal py-32 text-ivory md:py-44">
      <Image src="/images/home/cta.jpg" alt="" fill sizes="100vw" className="object-cover opacity-30" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/80 to-charcoal/30" />
      <Reveal className="container-luxe relative">
        <p className="eyebrow mb-6 flex items-center gap-4 text-gold">
          <span aria-hidden className="h-px w-10 bg-gold" />
          Begin your project
        </p>
        <h2 className="max-w-4xl text-5xl leading-[1] text-ivory md:text-7xl">{title}</h2>
        <p className="mt-8 max-w-xl text-lg text-ivory/70">{text}</p>
        <div className="mt-12 flex flex-wrap gap-4">
          <ButtonLink href="/contact">Let’s Build</ButtonLink>
          <ExternalButton href={whatsappHref()} variant="outline-light" aria-label="Chat on WhatsApp (opens in a new tab)">
            <WhatsAppIcon className="h-4 w-4" /> WhatsApp us
          </ExternalButton>
        </div>
      </Reveal>
    </section>
  );
}
