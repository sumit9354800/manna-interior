import { testimonials } from "@/data/home";
import { showPlaceholders } from "@/config/site";
import { Testimonials } from "./Testimonials";
import Image from "next/image";
import { photo } from "@/lib/photos";

/** Real reviews always render; sample placeholders render only in development. */
export function TestimonialsSection() {
  const items = testimonials.filter((t) => !t.isSample || showPlaceholders);
  if (items.length === 0) return null;

  return (
    <section data-header="dark" className="relative overflow-hidden bg-charcoal py-28 text-ivory md:py-40" aria-labelledby="testimonials-heading">
      <Image src={photo("home/testimonials.jpg").src} alt="" fill sizes="100vw" className="object-cover opacity-20" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-charcoal/90 via-charcoal/80 to-charcoal" />
      <span aria-hidden className="pointer-events-none absolute -top-16 right-6 font-serif text-[22rem] leading-none text-gold/[0.06]">
        “
      </span>
      <div className="container-luxe relative grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow mb-6 flex items-center gap-4 text-gold">
            <span aria-hidden className="h-px w-10 bg-gold" />
            Testimonials
          </p>
          <h2 id="testimonials-heading" className="text-[2.6rem] text-ivory sm:text-5xl">
            In our clients’ words.
          </h2>
        </div>
        <div className="lg:col-span-8">
          <Testimonials items={items} />
        </div>
      </div>
    </section>
  );
}
