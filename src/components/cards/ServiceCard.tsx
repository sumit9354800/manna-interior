import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/types/content";

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group relative block overflow-hidden bg-charcoal text-ivory"
      aria-label={`${service.title} — explore service`}
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <Image
          src={service.image.src}
          alt={service.image.alt}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1600ms] ease-(--ease-luxe) group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/30 to-transparent transition-opacity duration-700 group-hover:opacity-90" />
      </div>
      <div className="absolute inset-x-0 bottom-0 p-7 lg:p-8">
        <span className="font-serif text-lg text-gold italic">0{index + 1}</span>
        <h3 className="mt-2 text-3xl lg:text-[2.1rem]">{service.title}</h3>
        <p className="mt-3 text-sm text-ivory/70">{service.summary}</p>
        <span className="mt-6 inline-flex items-center gap-3 text-[0.68rem] font-semibold tracking-[0.24em] text-gold uppercase">
          Explore Service
          <span className="h-px w-8 bg-gold transition-all duration-700 ease-(--ease-luxe) group-hover:w-14" aria-hidden />
        </span>
      </div>
      <span
        aria-hidden
        className="pointer-events-none absolute inset-3 border border-gold/0 transition-colors duration-700 group-hover:border-gold/40"
      />
    </Link>
  );
}
