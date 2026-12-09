export type ImageAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  intro: string;
  image: ImageAsset;
  /** second photo used on the service detail page */
  detailImage: ImageAsset;
  highlights: { title: string; description: string }[];
  inclusions: string[];
  idealFor: string[];
};

export type ProjectCategory = "Full Home" | "Modular" | "Luxury" | "Renovation" | "Office";

export type Project = {
  slug: string;
  title: string;
  location: string;
  type: string;
  category: ProjectCategory;
  year?: string;
  summary: string;
  cover: ImageAsset;
  gallery: ImageAsset[];
  /** true until real project details are supplied by the business */
  isPlaceholder: boolean;
};

export type GalleryCategory = {
  slug: string;
  label: string;
  blurb: string;
  images: ImageAsset[];
};

export type BlogBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "subheading"; text: string }
  | { type: "list"; items: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  publishedAt: string; // ISO date
  readingMinutes: number;
  cover: ImageAsset;
  content: BlogBlock[];
};

export type Stat = {
  label: string;
  value: number | null;
  suffix?: string;
  /** Must be set to true only once the business has confirmed the number */
  verified: boolean;
};

export type Testimonial = {
  quote: string;
  name: string;
  context: string;
  isSample: boolean;
};

export type Faq = { question: string; answer: string };

export type ProcessStep = { number: string; title: string; description: string };
