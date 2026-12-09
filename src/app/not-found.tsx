import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section data-header="dark" className="relative flex min-h-svh items-center overflow-hidden bg-charcoal text-ivory">
      <Image src="/images/heroes/not-found.jpg" alt="" fill preload sizes="100vw" className="object-cover opacity-30" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/80 to-charcoal/40" />
      <div className="container-luxe relative py-40">
        <p className="eyebrow text-gold">404</p>
        <h1 className="mt-6 text-6xl md:text-8xl">This room doesn’t exist.</h1>
        <p className="mt-6 max-w-lg text-ivory/70">The page you’re looking for may have moved. Let’s get you back home.</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <ButtonLink href="/">Back to home</ButtonLink>
          <ButtonLink href="/contact" variant="outline-light">
            Contact us
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
