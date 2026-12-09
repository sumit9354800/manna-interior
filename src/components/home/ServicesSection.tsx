import { services } from "@/data/services";
import { ScrollShowcase } from "@/components/showcase/ScrollShowcase";
import { ButtonLink } from "@/components/ui/Button";

export function ServicesSection() {
  return (
    <ScrollShowcase
      id="services"
      eyebrow="Our Services"
      title={
        <>
          Interiors, <em className="text-gold-ink">end to end.</em>
        </>
      }
      description="Four ways to work with us — each delivered with the same attention to planning, material and finish."
      variant="single"
      items={services.map((s) => ({
        src: s.image.src,
        alt: s.image.alt,
        title: s.title,
        label: s.summary,
        text: s.intro,
        href: `/services/${s.slug}`,
        linkLabel: "Explore Service",
      }))}
      footer={
        <ButtonLink href="/services" variant="outline">
          All services
        </ButtonLink>
      }
    />
  );
}
