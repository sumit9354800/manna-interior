import type { Faq, ProcessStep, Stat, Testimonial } from "@/types/content";

/**
 * STATISTICS — do not publish unverified numbers.
 * Set `value` to the confirmed figure and `verified: true`.
 * Unverified stats are hidden in production and shown as marked placeholders in development.
 */
export const stats: Stat[] = [
  { label: "Happy Clients", value: null, suffix: "+", verified: false },
  { label: "Years of Experience", value: null, suffix: "+", verified: false },
  { label: "Designers", value: null, suffix: "", verified: false },
  { label: "Cities Served", value: null, suffix: "", verified: false },
];

/**
 * TESTIMONIALS — use actual client reviews only.
 * Sample entries (`isSample: true`) are visible only in development.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      "Sample testimonial placeholder. Replace this text with a genuine review supplied by a Mannat Space client, with their permission.",
    name: "Client Name",
    context: "Project type · City",
    isSample: true,
  },
  {
    quote:
      "Sample testimonial placeholder. Real reviews should describe the client's own experience in their own words.",
    name: "Client Name",
    context: "Project type · City",
    isSample: true,
  },
  {
    quote:
      "Sample testimonial placeholder. Remove all sample entries before launch if no verified reviews are available.",
    name: "Client Name",
    context: "Project type · City",
    isSample: true,
  },
];

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Share Your Requirements",
    description: "Tell us about your space, style preferences, and budget.",
  },
  {
    number: "02",
    title: "Meet Your Designer",
    description: "Connect with our expert designers for personalized consultation.",
  },
  {
    number: "03",
    title: "View 3D Designs",
    description: "Visualize your dream home with detailed 3D renderings.",
  },
  {
    number: "04",
    title: "Move In",
    description: "Sit back while we execute your design with precision.",
  },
];

export const faqs: Faq[] = [
  {
    question: "What services does Mannat Space Studio offer?",
    answer:
      "We offer modular interiors (kitchens, wardrobes and storage), full home turnkey interiors, bespoke luxury interiors and renovations for homes across Delhi NCR.",
  },
  {
    question: "How long does a typical project take?",
    answer:
      "Timelines depend on the size of the home, the scope of work and the materials selected. We share a project-specific schedule once your design and scope are finalised.",
  },
  {
    question: "Do you provide 3D designs before execution?",
    answer:
      "Yes. We prepare 3D visualisations of your spaces so you can review layouts, materials and finishes before execution begins.",
  },
  {
    question: "What is your service area?",
    answer:
      "We work with clients across Delhi NCR. If your project is outside this region, contact us and we will let you know what is possible.",
  },
  {
    question: "Do you offer warranty on your work?",
    answer:
      "Yes. We provide warranty on materials and workmanship, depending on the scope of the project. Specific warranty details are shared at the time of project finalization.",
  },
];
