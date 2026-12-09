"use client";

import { useMemo, useRef, useState } from "react";
import { gsap, useGSAP, FULL_MOTION } from "@/animation/gsap";
import type { Project, ProjectCategory } from "@/types/content";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { cn } from "@/lib/utils";

type Filter = "All" | ProjectCategory;

/** Filterable editorial masonry (CSS columns) with a soft re-flow animation. */
export function ProjectGrid({ projects, categories }: { projects: Project[]; categories: ProjectCategory[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const grid = useRef<HTMLDivElement>(null);
  const filters: Filter[] = ["All", ...categories.filter((c) => projects.some((p) => p.category === c))];
  const visible = useMemo(() => (filter === "All" ? projects : projects.filter((p) => p.category === filter)), [filter, projects]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(FULL_MOTION, () => {
        gsap.fromTo("[data-project]", { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, stagger: 0.08, duration: 0.9, ease: "power3.out" });
      });
      return () => mm.revert();
    },
    { scope: grid, dependencies: [filter], revertOnUpdate: true },
  );

  return (
    <>
      <div className="mb-14 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={cn(
              "border px-5 py-2.5 text-[0.68rem] font-semibold tracking-[0.2em] uppercase transition-colors duration-500",
              filter === f
                ? "border-charcoal bg-charcoal text-ivory"
                : "border-charcoal/15 text-charcoal hover:border-gold hover:text-gold-ink",
            )}
          >
            {f}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>
      <div ref={grid} className="columns-1 gap-8 sm:columns-2 lg:columns-3">
        {visible.map((p, i) => (
          <div key={p.slug} data-project className="mb-14 break-inside-avoid">
            <ProjectCard project={p} eager={i < 3} />
          </div>
        ))}
      </div>
    </>
  );
}
