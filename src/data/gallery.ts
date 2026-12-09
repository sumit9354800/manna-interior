import type { GalleryCategory } from "@/types/content";
import { photoAlt } from "@/lib/photos";

/**
 * Inspiration gallery. Images: public/images/gallery/<slug>/01.jpg … 03.jpg
 * Replace with original Mannat Space photography wherever available.
 */
const categories: { slug: string; label: string; alt: string; blurb: string }[] = [
  { slug: "living-room", label: "Living Room", alt: "Living room interior", blurb: "Gathering spaces layered with texture, soft seating and warm evening light." },
  { slug: "kitchen", label: "Kitchen", alt: "Kitchen interior", blurb: "Hard-working layouts with generous storage and durable, beautiful surfaces." },
  { slug: "modern-kitchen", label: "Modern Kitchen", alt: "Modern kitchen interior", blurb: "Handle-less fronts, integrated appliances and islands made for conversation." },
  { slug: "master-bedroom", label: "Master Bedroom", alt: "Master bedroom interior", blurb: "Calm retreats with panelled bed walls, dressing zones and soft, low light." },
  { slug: "dining-area", label: "Dining Area", alt: "Dining area interior", blurb: "Tables to linger at, framed by sculptural lighting and quiet backdrops." },
  { slug: "bedroom", label: "Bedroom", alt: "Bedroom interior", blurb: "Restful rooms that balance storage, comfort and personality." },
  { slug: "modern-living", label: "Modern Living", alt: "Modern living space", blurb: "Open, light-filled plans where every element is resolved and uncluttered." },
  { slug: "contemporary", label: "Contemporary", alt: "Contemporary interior", blurb: "Curves, natural materials and warm neutrals for a timeless, current feel." },
];

export const galleryCategories: GalleryCategory[] = categories.map(({ slug, label, alt, blurb }) => ({
  slug,
  label,
  blurb,
  images: ["01", "02", "03"].map((n, i) => ({
    src: `/images/gallery/${slug}/${n}.jpg`,
    alt: photoAlt(`/images/gallery/${slug}/${n}.jpg`, `${alt} — inspiration ${i + 1}`),
    width: 1600,
    height: i === 0 ? 2000 : 1200,
  })),
}));
