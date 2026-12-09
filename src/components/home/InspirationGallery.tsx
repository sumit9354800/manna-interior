import { galleryCategories } from "@/data/gallery";
import { ScrollShowcase } from "@/components/showcase/ScrollShowcase";

/** Two images per category, scrolling in two columns at different speeds. */
export function InspirationGallery() {
  const items = galleryCategories.flatMap((c) =>
    c.images.slice(0, 2).map((img) => ({
      src: img.src,
      alt: img.alt,
      title: c.label,
      text: c.blurb,
    })),
  );
  return (
    <ScrollShowcase
      id="inspiration"
      eyebrow="Interior Gallery"
      title="Inspiration for Home Interior Designs"
      description="Ideas across every room of the home — scroll through living rooms, kitchens, bedrooms and more."
      variant="dual"
      tone="dark"
      items={items}
    />
  );
}
