import type { Metadata } from "next";
import Image from "next/image";
import { MapPin } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { ProcessTimeline } from "@/components/home/ProcessTimeline";
import { CtaBand } from "@/components/sections/CtaBand";
import { pageMetadata } from "@/lib/seo";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { photo } from "@/lib/photos";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description:
    "Mannat Space is a premium interior design studio in Delhi NCR. Learn about our design philosophy, our approach and why homeowners choose us.",
  path: "/about",
});

const principles = [
  {
    title: "Architecture first",
    text: "We begin with structure, proportion and light. Furniture and finishes follow a plan that already works.",
  },
  {
    title: "Restraint as luxury",
    text: "Fewer, better materials, carefully detailed. Calm spaces age gracefully and never feel crowded.",
  },
  {
    title: "Designed for daily life",
    text: "Beautiful rooms must also be practical — storage, circulation and maintenance are designed, not left to chance.",
  },
];

const reasons = [
  { title: "One design language", text: "Every room, surface and detail is designed together, so your home feels coherent." },
  { title: "See it before it’s built", text: "3D visualisations let you review layouts, materials and finishes before execution." },
  { title: "Transparent process", text: "Clear stages, documented selections and regular updates from start to handover." },
  { title: "Craft and quality", text: "Materials and workmanship are covered by warranty, defined at project finalisation." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        image={photo("heroes/about.jpg")}
        eyebrow="About Us"
        title={
          <>
            Designing homes with <em className="text-gold">quiet confidence.</em>
          </>
        }
        description={`An interior design studio creating refined, personal homes across ${siteConfig.serviceArea}.`}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* Brand introduction */}
      <section className="bg-ivory py-24 md:py-36">
        <div className="container-luxe grid items-center gap-16 lg:grid-cols-12">
          <Reveal className="relative aspect-[4/5] overflow-hidden bg-beige lg:col-span-5">
            <Image src="/images/about/studio.jpg" alt={photo("about/studio.jpg").alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-7">
            <SectionHeading eyebrow="Who we are" title="Mannat Space" />
            <div className="mt-8 space-y-6 text-lg text-stone">
              <p>
                Mannat Space is an interior design and architecture studio for homeowners who want their spaces to feel
                considered, elegant and unmistakably their own.
              </p>
              <p>
                We design modular kitchens and wardrobes, complete turnkey homes, bespoke luxury residences and
                renovations — bringing planning, materials, lighting and execution together under one roof.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Philosophy */}
      <section className="bg-charcoal py-24 text-ivory md:py-36">
        <div className="container-luxe">
          <SectionHeading
            tone="light"
            eyebrow="Design philosophy"
            title="Spaces that tell your story."
            description="We believe a home should reflect the people within it — their rituals, their gatherings and their quiet moments."
          />
          <Reveal className="mt-20 grid gap-px bg-ivory/10 md:grid-cols-3" stagger={0.12}>
            {principles.map((p, i) => (
              <div key={p.title} className="bg-charcoal p-10 md:p-12">
                <span className="font-serif text-xl text-gold italic">0{i + 1}</span>
                <h3 className="mt-4 text-3xl text-ivory">{p.title}</h3>
                <p className="mt-4 text-ivory/65">{p.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Approach */}
      <section className="bg-ivory py-24 md:py-36">
        <div className="container-luxe grid items-center gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading eyebrow="Our approach" title="From conversation to completion." />
            <div className="mt-8 space-y-6 text-stone">
              <p>
                Every project begins with listening: how you live today, how you would like to live, and what matters
                most in your budget and timeline.
              </p>
              <p>
                We translate that into a plan, a material story and detailed 3D visualisations — then coordinate
                execution so the finished home matches the design you approved.
              </p>
            </div>
          </Reveal>
          <Reveal className="relative aspect-[3/2] overflow-hidden bg-beige lg:col-span-6 lg:col-start-7">
            <Image src="/images/about/philosophy.jpg" alt={photo("about/philosophy.jpg").alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </Reveal>
        </div>
      </section>

      <ProcessTimeline />

      {/* Why choose us */}
      <section className="bg-soft-white py-24 md:py-36">
        <div className="container-luxe">
          <SectionHeading eyebrow="Why Mannat Space" title="Why homeowners choose us." align="center" className="mb-20" />
          <Reveal className="grid gap-10 md:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
            {reasons.map((r) => (
              <div key={r.title} className="border-t border-gold pt-8">
                <h3 className="text-2xl">{r.title}</h3>
                <p className="mt-3 text-stone">{r.text}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Coverage */}
      <section className="bg-ivory py-24 md:py-32">
        <div className="container-luxe grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Service coverage" title={`Across ${siteConfig.serviceArea}.`} />
            <ParallaxImage
              src={photo("about/coverage.jpg").src}
              alt={photo("about/coverage.jpg").alt}
              sizes="(min-width: 1024px) 34vw, 100vw"
              className="mt-12 aspect-[4/5] w-full max-w-md"
            />
          </div>
          <Reveal className="lg:col-span-6 lg:col-start-7">
            <p className="text-lg text-stone">
              We work with homeowners throughout the National Capital Region. Not sure if we cover your location? Get in
              touch and we’ll let you know.
            </p>
            <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {siteConfig.serviceCities.map((c) => (
                <li key={c} className="flex items-center gap-3 border-b border-charcoal/10 pb-3 font-serif text-xl">
                  <MapPin className="h-4 w-4 text-gold" aria-hidden /> {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <CtaBand title="Let’s discuss your project." />
    </>
  );
}
