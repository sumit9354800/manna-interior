/**
 * Central business configuration. Edit values here — every page reads from this file.
 */
export const siteConfig = {
  name: "Mannat Space",
  legalName: "Mannat Space",
  tagline: "Spaces That Tell Your Story.",
  description:
    "Mannat Space is a premium interior design studio creating thoughtfully designed, beautifully crafted homes across Delhi NCR — modular, full-home, luxury interiors and renovations.",
  /** Set NEXT_PUBLIC_SITE_URL in production, e.g. https://www.mannatspace.com */
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.mannatspace.com").replace(/\/$/, ""),
  serviceArea: "Delhi NCR",
  serviceCities: ["Delhi", "Gurugram", "Noida", "Greater Noida", "Faridabad", "Ghaziabad"],
  contact: {
    email: "adil@mannatspace.com",
    phoneDisplay: "+91 70786 43045",
    phoneE164: "+917078643045",
    whatsappNumber: "917078643045",
    whatsappMessage: "Hello Mannat Space, I'd like to discuss an interior design project.",
  },
  social: {
    /** Replace with the real Instagram profile URL (or set NEXT_PUBLIC_INSTAGRAM_URL). */
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://www.instagram.com/",
  },
  credit: { label: "Alfa Solution", year: 2026 },
} as const;

export function whatsappHref(message: string = siteConfig.contact.whatsappMessage) {
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Placeholder markers (sample testimonials, unverified statistics) are shown in development,
 * and hidden in production unless SHOW_PLACEHOLDERS=true.
 */
export const showPlaceholders =
  process.env.NODE_ENV !== "production" || process.env.SHOW_PLACEHOLDERS === "true";
