import { ButtonLink } from "@/components/ui/Button";
import { primaryCta } from "@/config/navigation";

export function HeroCopy() {
  return (
    <div className="container-luxe">
      <div className="max-w-3xl">
        <p className="eyebrow mb-8 flex items-center gap-4 text-gold">
          <span aria-hidden className="h-px w-12 bg-gold" />
          Mannat Space · Interior Design &amp; Architecture
        </p>
        <h1 className="text-[3.3rem] leading-[0.95] text-ivory sm:text-7xl lg:text-[6.6rem]">
          Spaces That Tell <em className="font-normal text-gold italic">Your</em> Story.
        </h1>
        <p className="mt-8 max-w-xl text-base text-ivory/75 md:text-lg">
          Thoughtfully designed interiors. Beautifully crafted living experiences.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <ButtonLink href="/projects" variant="outline-light">
            Explore Our Work
          </ButtonLink>
          <ButtonLink href={primaryCta.href}>{primaryCta.label}</ButtonLink>
        </div>
      </div>
    </div>
  );
}
