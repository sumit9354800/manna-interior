import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";

type Crumb = { label: string; href?: string };

type Props = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  image?: { src: string; alt: string };
  breadcrumbs?: Crumb[];
  children?: ReactNode;
};

/** Consistent interior-page opening: charcoal band, editorial title, optional image. */
export function PageHero({ eyebrow, title, description, image, breadcrumbs, children }: Props) {
  return (
    <section data-header="dark" className="relative overflow-hidden bg-charcoal pt-40 pb-20 text-ivory md:pt-48 md:pb-28">
      {image && (
        <>
          <Image src={image.src} alt={image.alt} fill preload sizes="100vw" className="object-cover opacity-60" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-charcoal/70 via-charcoal/35 to-charcoal" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-charcoal/70 to-transparent" />
        </>
      )}
      <div className="container-luxe relative">
        {breadcrumbs && (
          <nav aria-label="Breadcrumb" className="mb-10">
            <ol className="flex flex-wrap items-center gap-2 text-[0.7rem] tracking-[0.2em] text-ivory/60 uppercase">
              {breadcrumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-2">
                  {c.href ? (
                    <Link href={c.href} className="transition-colors hover:text-gold">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-ivory/90">
                      {c.label}
                    </span>
                  )}
                  {i < breadcrumbs.length - 1 && <span aria-hidden>/</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <Reveal>
          <p className="eyebrow mb-6 flex items-center gap-4 text-gold">
            <span aria-hidden className="h-px w-10 bg-gold" />
            {eyebrow}
          </p>
          <h1 className="max-w-5xl text-5xl leading-[0.98] sm:text-6xl lg:text-[5.5rem]">{title}</h1>
          {description && <p className="mt-8 max-w-2xl text-lg text-ivory/70">{description}</p>}
          {children}
        </Reveal>
      </div>
    </section>
  );
}
