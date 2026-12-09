import type { Service } from "@/types/content";
import { photoAlt } from "@/lib/photos";

const img = (slug: string) => ({
  image: { src: `/images/services/${slug}.jpg`, alt: photoAlt(`/images/services/${slug}.jpg`), width: 1600, height: 2000 },
  detailImage: {
    src: `/images/services/${slug}-detail.jpg`,
    alt: photoAlt(`/images/services/${slug}-detail.jpg`),
    width: 1600,
    height: 2000,
  },
});

export const services: Service[] = [
  {
    slug: "modular-interiors",
    title: "Modular Interiors",
    shortTitle: "Modular",
    summary: "Functional Kitchen, Wardrobe & Storage Solutions.",
    intro:
      "Kitchens, wardrobes and storage that are planned around the way you live — measured precisely, built to modular systems, and finished to feel bespoke.",
    ...img("modular-interiors"),
    highlights: [
      {
        title: "Ergonomic planning",
        description:
          "Work triangles, counter heights and reach zones are planned around the people who will use the space every day.",
      },
      {
        title: "Storage that disappears",
        description:
          "Tall units, corner solutions and internal organisers keep surfaces calm and everything within easy reach.",
      },
      {
        title: "Finishes with longevity",
        description:
          "A curated palette of laminates, lacquers, veneers and hardware, selected for both appearance and daily durability.",
      },
    ],
    inclusions: [
      "Modular kitchens — straight, L-shaped, U-shaped, parallel and island layouts",
      "Wardrobes — hinged, sliding and walk-in configurations",
      "TV units, crockery units, study and storage solutions",
      "Hardware, accessories and appliance integration planning",
      "3D design visualisation before production",
    ],
    idealFor: ["New apartments", "Kitchen upgrades", "Storage-focused makeovers"],
  },
  {
    slug: "full-home-interiors",
    title: "Full Home Interiors",
    shortTitle: "Full Home",
    summary: "Turnkey Interior Solutions for Your Home.",
    intro:
      "One studio, one design language, one point of accountability — from the first measurement to the day you move in.",
    ...img("full-home-interiors"),
    highlights: [
      {
        title: "A single, coherent vision",
        description:
          "Every room is designed together, so materials, light and proportion flow naturally from one space to the next.",
      },
      {
        title: "Turnkey execution",
        description:
          "Civil work, electrical, false ceilings, carpentry, finishes and styling are coordinated by one team.",
      },
      {
        title: "Transparent milestones",
        description:
          "Clear stages, documented selections and regular site updates keep you informed at every step.",
      },
    ],
    inclusions: [
      "Space planning and furniture layouts",
      "False ceiling, lighting and electrical design",
      "Modular and custom furniture",
      "Wall finishes, flooring and soft furnishing selections",
      "Site supervision and project management",
    ],
    idealFor: ["New homes", "Complete makeovers", "Clients who want a single point of contact"],
  },
  {
    slug: "luxury-interiors",
    title: "Luxury Interiors",
    shortTitle: "Luxury",
    summary: "Tailored Interiors That Redefine Elegance.",
    intro:
      "Bespoke residences shaped by craftsmanship, rare materials and quiet detailing — interiors that feel considered in every corner.",
    ...img("luxury-interiors"),
    highlights: [
      {
        title: "Bespoke design",
        description:
          "Custom furniture, joinery and feature elements designed specifically for your home and the way you entertain.",
      },
      {
        title: "Material mastery",
        description:
          "Natural stone, veneers, metal inlays and fine upholstery, selected and detailed with care.",
      },
      {
        title: "Layered lighting",
        description:
          "Ambient, accent and decorative lighting composed to set the mood from morning to evening.",
      },
    ],
    inclusions: [
      "Concept development and mood boards",
      "Bespoke furniture and joinery design",
      "Stone, metal and veneer detailing",
      "Lighting design and decorative fixtures",
      "Art, accessories and final styling",
    ],
    idealFor: ["Villas and penthouses", "Signature residences", "Statement living spaces"],
  },
  {
    slug: "renovations",
    title: "Renovations",
    shortTitle: "Renovation",
    summary: "Expert Solutions to Upgrade Your Home.",
    intro:
      "Breathe new life into an existing home — re-planned layouts, upgraded services and refreshed finishes, handled with minimal disruption.",
    ...img("renovations"),
    highlights: [
      {
        title: "Honest assessment",
        description:
          "We study what can stay, what should change and what it will take — before any work begins.",
      },
      {
        title: "Phased execution",
        description:
          "Work can be planned room by room where needed, so your home remains as liveable as possible.",
      },
      {
        title: "Upgraded foundations",
        description:
          "Electrical, plumbing and waterproofing improvements are planned alongside the visible transformation.",
      },
    ],
    inclusions: [
      "Site survey and condition assessment",
      "Layout re-planning and demolition management",
      "Kitchen and bathroom renovation",
      "Flooring, wall and ceiling upgrades",
      "Electrical and plumbing upgrades",
    ],
    idealFor: ["Older apartments", "Resale homes", "Partial or room-by-room upgrades"],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
