import type { ImageAsset, Project, ProjectCategory } from "@/types/content";
import { photoAlt } from "@/lib/photos";

/**
 * PLACEHOLDER PORTFOLIO
 * ---------------------
 * These entries are editable placeholders — they are NOT real completed projects.
 * Replace title, location, type, summary and images with actual project details,
 * then set `isPlaceholder: false`.
 *
 * Images: public/images/projects/<slug>/cover.jpg, 01.jpg, 02.jpg, 03.jpg (built from assets/photos by `npm run images`)
 */

export const projectCategories: ProjectCategory[] = [
  "Full Home",
  "Modular",
  "Luxury",
  "Renovation",
  "Office",
];

function gallery(slug: string): ImageAsset[] {
  return ["01", "02", "03"].map((n, i) => ({
    src: `/images/projects/${slug}/${n}.jpg`,
    alt: photoAlt(`/images/projects/${slug}/${n}.jpg`),
    width: i === 1 ? 1600 : 2000,
    height: i === 1 ? 2000 : 1333,
  }));
}

type Seed = { n: string; category: ProjectCategory; portrait: boolean };

const seeds: Seed[] = [
  { n: "01", category: "Full Home", portrait: true },
  { n: "02", category: "Luxury", portrait: false },
  { n: "03", category: "Modular", portrait: false },
  { n: "04", category: "Renovation", portrait: true },
  { n: "05", category: "Luxury", portrait: true },
  { n: "06", category: "Office", portrait: false },
];

export const projects: Project[] = seeds.map(({ n, category, portrait }) => {
  const slug = `project-${n}`;
  const title = `Project ${n}`;
  return {
    slug,
    title,
    location: "Location — to be updated",
    type: `${category} Interiors`,
    category,
    summary:
      "Placeholder project description. Replace with a short overview of the brief, the spaces designed and the design approach.",
    cover: {
      src: `/images/projects/${slug}/cover.jpg`,
      alt: photoAlt(`/images/projects/${slug}/cover.jpg`),
      width: portrait ? 1600 : 2000,
      height: portrait ? 2000 : 1333,
    },
    gallery: gallery(slug),
    isPlaceholder: true,
  };
});

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
