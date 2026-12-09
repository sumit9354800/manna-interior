import type { Metadata } from "next";
import { projects, projectCategories } from "@/data/projects";
import { PageHero } from "@/components/ui/PageHero";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { CtaBand } from "@/components/sections/CtaBand";
import { pageMetadata } from "@/lib/seo";
import { photo } from "@/lib/photos";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description: "Explore the interior design portfolio of Mannat Space — residences, kitchens, renovations and more across Delhi NCR.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        image={photo("heroes/projects.jpg")}
        eyebrow="Our Projects"
        title={
          <>
            Homes, <em className="text-gold">thoughtfully</em> made.
          </>
        }
        description="A portfolio of spaces shaped around the people who live in them. Filter by category to explore."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
      />
      <section className="bg-ivory py-20 md:py-28">
        <div className="container-luxe">
          <ProjectGrid projects={projects} categories={projectCategories} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
