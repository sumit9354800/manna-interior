import type { Metadata } from "next";
import Image from "next/image";
import { services } from "@/data/services";
import { PageHero } from "@/components/ui/PageHero";
import { TextLink } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { ProcessTimeline } from "@/components/home/ProcessTimeline";
import { CtaBand } from "@/components/sections/CtaBand";
import { pageMetadata } from "@/lib/seo";
import { photo } from "@/lib/photos";
import { cn } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Interior Design Services",
  description:
    "Modular interiors, full home turnkey interiors, bespoke luxury interiors and renovations — interior design services by Mannat Space across Delhi NCR.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        image={photo("heroes/services.jpg")}
        eyebrow="Our Services"
        title={
          <>
            Interiors, <em className="text-gold">end to end.</em>
          </>
        }
        description="Whether you need a single kitchen or a complete residence, every project follows the same rigour of planning, material and craft."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />

      <section className="bg-ivory py-24 md:py-36">
        <div className="container-luxe space-y-28 md:space-y-40">
          {services.map((s, i) => (
            <article key={s.slug} className="grid items-center gap-12 md:grid-cols-12 md:gap-16">
              <Reveal className={cn("md:col-span-6", i % 2 === 1 && "md:order-2")}>
                <div className="group relative aspect-[4/5] overflow-hidden bg-beige">
                  <Image
                    src={s.image.src}
                    alt={s.image.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1800ms] ease-(--ease-luxe) group-hover:scale-[1.05]"
                  />
                </div>
              </Reveal>
              <Reveal className="md:col-span-5 md:col-start-8" delay={0.1}>
                <span className="font-serif text-2xl text-gold-ink italic">0{i + 1}</span>
                <h2 className="mt-3 text-5xl md:text-6xl">{s.title}</h2>
                <p className="mt-4 text-lg text-charcoal">{s.summary}</p>
                <p className="mt-6 text-stone">{s.intro}</p>
                <ul className="mt-8 space-y-3 border-t border-charcoal/10 pt-8">
                  {s.highlights.map((h) => (
                    <li key={h.title} className="flex gap-4 text-charcoal">
                      <span aria-hidden className="mt-3 h-px w-6 shrink-0 bg-gold" />
                      {h.title}
                    </li>
                  ))}
                </ul>
                <TextLink href={`/services/${s.slug}`} className="mt-10 text-charcoal">
                  Explore Service
                </TextLink>
              </Reveal>
            </article>
          ))}
        </div>
      </section>

      <ProcessTimeline />
      <CtaBand />
    </>
  );
}
