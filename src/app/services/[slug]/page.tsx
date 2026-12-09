import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { getService, services } from "@/data/services";
import { projects } from "@/data/projects";
import { PageHero } from "@/components/ui/PageHero";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, pageMetadata, absoluteUrl } from "@/lib/seo";
import { siteConfig } from "@/config/site";

type Props = { params: Promise<{ slug: string }> };

/**
 * Every slug is prerendered via generateStaticParams. The whole page depends on the slug,
 * so there is no meaningful shared shell — opt out of instant-navigation validation.
 * The route is still statically generated, and unknown slugs return a real 404.
 */
export const instant = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.title,
    description: `${service.summary} ${service.intro}`,
    path: `/services/${service.slug}`,
    image: service.image.src,
  });
}

const categoryFor: Record<string, string> = {
  "modular-interiors": "Modular",
  "full-home-interiors": "Full Home",
  "luxury-interiors": "Luxury",
  renovations: "Renovation",
};

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = projects.filter((p) => p.category === categoryFor[service.slug]).slice(0, 2);
  const others = services.filter((s) => s.slug !== service.slug);

  return (
    <>
      <PageHero
        eyebrow="Service"
        title={service.title}
        description={service.summary}
        image={service.image}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: service.title }]}
      >
        <ButtonLink href="/contact" className="mt-10">
          Discuss your project
        </ButtonLink>
      </PageHero>

      <section className="bg-ivory py-24 md:py-36">
        <div className="container-luxe grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <p className="font-serif text-3xl leading-snug md:text-[2.6rem] md:leading-[1.15]">{service.intro}</p>
            <div className="mt-12">
              <h2 className="eyebrow mb-5 font-sans text-gold-ink">Ideal for</h2>
              <ul className="flex flex-wrap gap-2">
                {service.idealFor.map((x) => (
                  <li key={x} className="border border-charcoal/15 px-4 py-2 text-sm">
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-7" stagger={0.1}>
            {service.highlights.map((h, i) => (
              <div key={h.title} className="border-t border-charcoal/10 py-8">
                <span className="font-serif text-lg text-gold-ink italic">0{i + 1}</span>
                <h3 className="mt-2 text-3xl">{h.title}</h3>
                <p className="mt-3 text-stone">{h.description}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="bg-soft-white py-24 md:py-32">
        <div className="container-luxe grid items-center gap-16 lg:grid-cols-12">
          <Reveal className="relative aspect-[4/5] overflow-hidden bg-beige lg:col-span-5">
            <Image src={service.detailImage.src} alt={service.detailImage.alt} fill sizes="(min-width: 1024px) 40vw, 100vw" className="object-cover" />
          </Reveal>
          <Reveal className="lg:col-span-6 lg:col-start-7">
            <SectionHeading eyebrow="What’s included" title="Scope of work" />
            <ul className="mt-10 space-y-5">
              {service.inclusions.map((x) => (
                <li key={x} className="flex gap-4">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-gold" aria-hidden />
                  <span>{x}</span>
                </li>
              ))}
            </ul>
            <p className="mt-10 text-sm text-stone">
              Exact scope, materials and timelines are defined together during design finalisation.
            </p>
          </Reveal>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-ivory py-24 md:py-32">
          <div className="container-luxe">
            <SectionHeading eyebrow="Related work" title="Projects in this category" className="mb-14" />
            <div className="grid gap-10 md:grid-cols-2">
              {related.map((p) => (
                <ProjectCard key={p.slug} project={p} sizes="(min-width: 768px) 50vw, 100vw" />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="border-t border-charcoal/10 bg-ivory py-20">
        <div className="container-luxe">
          <h2 className="eyebrow mb-8 font-sans text-gold-ink">Other services</h2>
          <ul className="grid gap-px bg-charcoal/10 md:grid-cols-3">
            {others.map((s) => (
              <li key={s.slug} className="bg-ivory">
                <Link href={`/services/${s.slug}`} className="group block p-8 transition-colors hover:bg-charcoal hover:text-ivory">
                  <span className="font-serif text-3xl">{s.title}</span>
                  <span className="mt-2 block text-sm text-stone group-hover:text-ivory/70">{s.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.title, path: `/services/${service.slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: service.title,
            description: service.intro,
            areaServed: siteConfig.serviceArea,
            provider: { "@type": "InteriorDesigner", name: siteConfig.name, url: siteConfig.url },
            url: absoluteUrl(`/services/${service.slug}`),
          },
        ]}
      />
    </>
  );
}
