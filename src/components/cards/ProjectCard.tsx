import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types/content";
import { cn } from "@/lib/utils";

export function ProjectCard({
  project,
  className,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  eager,
}: {
  project: Project;
  className?: string;
  sizes?: string;
  /** above the fold: load immediately instead of lazily */
  eager?: boolean;
}) {
  const ratio = project.cover.height > project.cover.width ? "aspect-[4/5]" : "aspect-[3/2]";
  return (
    <Link href={`/projects/${project.slug}`} className={cn("group block", className)}>
      <div className={cn("relative overflow-hidden bg-beige", ratio)}>
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          fill
          sizes={sizes}
          loading={eager ? "eager" : undefined}
          className="object-cover transition-transform duration-[1600ms] ease-(--ease-luxe) group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-charcoal/0 transition-colors duration-700 group-hover:bg-charcoal/25" />
        <span className="absolute top-5 left-5 bg-ivory/90 px-3 py-1 text-[0.6rem] font-semibold tracking-[0.2em] text-charcoal uppercase backdrop-blur">
          {project.category}
        </span>
        <span
          aria-hidden
          className="absolute right-5 bottom-5 grid h-12 w-12 translate-y-3 place-items-center rounded-full bg-gold text-charcoal opacity-0 transition-all duration-700 ease-(--ease-luxe) group-hover:translate-y-0 group-hover:opacity-100"
        >
          →
        </span>
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-2xl transition-colors group-hover:text-gold-ink md:text-[1.75rem]">{project.title}</h3>
          <p className="mt-1 text-sm text-stone">
            {project.type} · {project.location}
          </p>
        </div>
      </div>
    </Link>
  );
}
