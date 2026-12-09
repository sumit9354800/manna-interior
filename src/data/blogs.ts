import type { BlogPost } from "@/types/content";
import { photoAlt } from "@/lib/photos";

/**
 * BLOG CONTENT — editable drafts.
 * Review, edit and set real publication dates/authors before launch.
 * Covers live in public/images/blog/<slug>.jpg
 */

const author = "Mannat Space Design Team";

function cover(slug: string, fallbackAlt: string) {
  const src = `/images/blog/${slug}.jpg`;
  return { src, alt: photoAlt(src, fallbackAlt), width: 2000, height: 1333 };
}

export const blogPosts: BlogPost[] = [
  {
    slug: "modern-interior-design-ideas",
    title: "Modern Interior Design Ideas for Calm, Considered Homes",
    excerpt:
      "Modern design is less about minimalism for its own sake and more about clarity — of layout, light and material. Here is how to bring it home.",
    category: "Design Ideas",
    author,
    publishedAt: "2026-11-30",
    readingMinutes: 5,
    cover: cover("modern-interior-design-ideas", "Modern living room with neutral palette and natural light"),
    content: [
      {
        type: "paragraph",
        text: "A modern interior is defined less by a particular look and more by a way of thinking: every element should earn its place. When layout, light and materials are resolved together, a home feels calm without feeling empty.",
      },
      { type: "heading", text: "Start with the plan, not the furniture" },
      {
        type: "paragraph",
        text: "Before choosing a sofa or a finish, map how the space will be used through the day. Where does morning light fall? Where do people gather in the evening? A clear plan makes every later decision simpler.",
      },
      { type: "heading", text: "Choose a restrained material palette" },
      {
        type: "paragraph",
        text: "Two or three primary materials — perhaps a warm wood, a stone and a textured wall finish — repeated thoughtfully across rooms create continuity. Accents can then be introduced through fabric, metal and art.",
      },
      {
        type: "list",
        items: [
          "Pick one dominant tone for walls and large surfaces.",
          "Use a secondary material for joinery and feature elements.",
          "Reserve metallic accents for hardware, lighting and small details.",
        ],
      },
      { type: "heading", text: "Make storage part of the architecture" },
      {
        type: "paragraph",
        text: "Clutter is the quickest way to undo a modern interior. Full-height joinery, concealed storage and integrated shelving keep surfaces clear and let the architecture speak.",
      },
      { type: "heading", text: "Layer the lighting" },
      {
        type: "paragraph",
        text: "A single ceiling light rarely flatters a room. Combine ambient light, task light and accent light so the mood of the space can change with the time of day.",
      },
    ],
  },
  {
    slug: "luxury-living-room-designs",
    title: "Designing a Luxury Living Room: Proportion, Texture and Light",
    excerpt:
      "Luxury is felt before it is noticed. A guide to the decisions that make a living room feel quietly exceptional.",
    category: "Living Spaces",
    author,
    publishedAt: "2026-11-22",
    readingMinutes: 6,
    cover: cover("luxury-living-room-designs", "Luxury living room with sculptural lighting and layered textures"),
    content: [
      {
        type: "paragraph",
        text: "A luxurious living room is rarely about how much is in it. It is about proportion, the quality of what is there, and the way light moves across surfaces at different times of day.",
      },
      { type: "heading", text: "Get the proportions right" },
      {
        type: "paragraph",
        text: "Furniture should be scaled to the room and to each other. An oversized sofa in a modest room feels cramped; a small rug under a large seating group feels unanchored. Plan the furniture layout to scale before buying.",
      },
      { type: "heading", text: "Build depth with texture" },
      {
        type: "paragraph",
        text: "In a refined, tonal scheme, texture does the work that colour might otherwise do. Consider pairing smooth stone with bouclé, fluted panels with soft linen, and matte walls with a touch of polished metal.",
      },
      { type: "heading", text: "Create a focal point" },
      {
        type: "list",
        items: [
          "A stone or veneer feature wall behind the main seating.",
          "A sculptural chandelier in a double-height space.",
          "A considered piece of art, lit with a dedicated accent light.",
        ],
      },
      { type: "heading", text: "Light for the evening" },
      {
        type: "paragraph",
        text: "Most living rooms are used most in the evening. Warm, dimmable lighting at several heights — cove light, wall washers, table and floor lamps — creates an atmosphere that a single bright source cannot.",
      },
    ],
  },
  {
    slug: "modular-kitchen-planning",
    title: "Modular Kitchen Planning: A Practical Guide",
    excerpt:
      "From layout to hardware, the decisions that make a modular kitchen genuinely easier to cook, clean and live with.",
    category: "Kitchens",
    author,
    publishedAt: "2026-11-14",
    readingMinutes: 6,
    cover: cover("modular-kitchen-planning", "Modular kitchen with island and integrated appliances"),
    content: [
      {
        type: "paragraph",
        text: "A modular kitchen is one of the most used spaces in a home, so planning matters more than appearance alone. Begin with how you cook, how often, and who else uses the kitchen.",
      },
      { type: "heading", text: "Choose the right layout" },
      {
        type: "paragraph",
        text: "Straight, L-shaped, U-shaped, parallel and island layouts each suit different room shapes and cooking habits. The aim is a comfortable flow between storage, preparation, cooking and cleaning.",
      },
      { type: "heading", text: "Plan zones before cabinets" },
      {
        type: "list",
        items: [
          "Storage zone: pantry, tall units and daily-use items.",
          "Preparation zone: the longest continuous stretch of counter.",
          "Cooking zone: hob, chimney and utensils within easy reach.",
          "Cleaning zone: sink, dishwasher and waste segregation.",
        ],
      },
      { type: "heading", text: "Think about materials for daily use" },
      {
        type: "paragraph",
        text: "Cabinet carcass materials, shutter finishes and countertops should be selected for how they handle heat, moisture and cleaning, not only for how they look on day one. Discuss maintenance expectations with your designer.",
      },
      { type: "heading", text: "Don't overlook services" },
      {
        type: "paragraph",
        text: "Electrical points for appliances, plumbing positions and ventilation should be planned alongside the cabinet design — moving them later is disruptive and expensive.",
      },
    ],
  },
  {
    slug: "bedroom-design-inspiration",
    title: "Bedroom Design Inspiration for Restful Spaces",
    excerpt:
      "A bedroom should slow you down. Ideas for creating a retreat through layout, colour, storage and light.",
    category: "Bedrooms",
    author,
    publishedAt: "2026-11-06",
    readingMinutes: 5,
    cover: cover("bedroom-design-inspiration", "Serene bedroom with upholstered headboard and soft lighting"),
    content: [
      {
        type: "paragraph",
        text: "A well-designed bedroom feels like a retreat from the rest of the home. It should be calm to look at, easy to keep tidy and comfortable at every hour.",
      },
      { type: "heading", text: "Anchor the room with the bed wall" },
      {
        type: "paragraph",
        text: "A full-width headboard or panelled wall gives the bed presence and can integrate bedside lighting, switches and even concealed storage.",
      },
      { type: "heading", text: "Keep the palette soft" },
      {
        type: "paragraph",
        text: "Muted, warm tones tend to feel more restful than high-contrast schemes. Introduce interest through texture — linen, wool, wood grain — rather than strong colour.",
      },
      { type: "heading", text: "Plan wardrobes generously" },
      {
        type: "list",
        items: [
          "Full-height wardrobes reduce visual clutter.",
          "Internal organisers make daily routines easier.",
          "A dressing area, where space allows, keeps the sleeping zone calm.",
        ],
      },
      { type: "heading", text: "Design lighting for winding down" },
      {
        type: "paragraph",
        text: "Warm, dimmable sources at low level — reading lights, cove lighting, soft wall lights — are kinder in the evening than bright overhead fixtures.",
      },
    ],
  },
  {
    slug: "home-renovation-tips",
    title: "Home Renovation Tips: Planning Before You Break Ground",
    excerpt:
      "Renovations go smoothly when the thinking happens before the demolition. A checklist for planning your upgrade.",
    category: "Renovation",
    author,
    publishedAt: "2026-10-28",
    readingMinutes: 5,
    cover: cover("home-renovation-tips", "Home under renovation with new flooring and fresh wall finishes"),
    content: [
      {
        type: "paragraph",
        text: "A renovation is an opportunity to fix what has never worked in a home. The most successful projects are the ones where decisions are made early and documented clearly.",
      },
      { type: "heading", text: "Assess before you design" },
      {
        type: "paragraph",
        text: "Understand the condition of the existing electrical wiring, plumbing and waterproofing. Visible finishes are only as good as the services beneath them.",
      },
      { type: "heading", text: "Define scope and priorities" },
      {
        type: "list",
        items: [
          "List what must change, what you would like to change, and what can stay.",
          "Decide whether work will happen all at once or room by room.",
          "Agree on finishes and fixtures before work starts to avoid delays.",
        ],
      },
      { type: "heading", text: "Plan for living through it" },
      {
        type: "paragraph",
        text: "If you will stay in the home during work, discuss phasing, dust control and access with your design team in advance.",
      },
      { type: "heading", text: "Keep a contingency" },
      {
        type: "paragraph",
        text: "Older homes can reveal surprises once walls and floors are opened. Building a contingency into both budget and timeline makes those moments far less stressful.",
      },
    ],
  },
  {
    slug: "interior-design-trends",
    title: "Interior Design Trends Worth Considering",
    excerpt:
      "Trends come and go. These are directions we find genuinely useful — and how to adopt them without dating your home.",
    category: "Trends",
    author,
    publishedAt: "2026-10-18",
    readingMinutes: 4,
    cover: cover("interior-design-trends", "Contemporary interior with curved furniture and warm materials"),
    content: [
      {
        type: "paragraph",
        text: "Following every trend is a fast way to an interior that feels dated. A better approach is to recognise the ideas that improve how a home feels and works, and adopt them selectively.",
      },
      { type: "heading", text: "Warmer neutrals" },
      {
        type: "paragraph",
        text: "Warm whites, sand, clay and soft taupe tones create a more inviting backdrop than stark white or cool grey, and pair naturally with wood and stone.",
      },
      { type: "heading", text: "Curves and softer forms" },
      {
        type: "paragraph",
        text: "Arched openings, rounded furniture and curved joinery soften rectilinear rooms. Used sparingly, they add character without overwhelming the space.",
      },
      { type: "heading", text: "Natural, tactile materials" },
      {
        type: "list",
        items: [
          "Fluted and ribbed surfaces on joinery and wall panels.",
          "Honed rather than highly polished stone.",
          "Natural fabrics such as linen, wool and cotton blends.",
        ],
      },
      { type: "heading", text: "Adopt trends at the right scale" },
      {
        type: "paragraph",
        text: "Keep large, costly elements timeless and let accessories, fabrics and paint carry the more fashionable ideas — they are far easier to change later.",
      },
    ],
  },
];

export const blogCategories = Array.from(new Set(blogPosts.map((p) => p.category)));

export function getBlogPost(slug: string) {
  return blogPosts.find((p) => p.slug === slug);
}

export function getRelatedPosts(slug: string, limit = 3) {
  const current = getBlogPost(slug);
  if (!current) return [];
  const others = blogPosts.filter((p) => p.slug !== slug);
  const sameCategory = others.filter((p) => p.category === current.category);
  const rest = others.filter((p) => p.category !== current.category);
  return [...sameCategory, ...rest].slice(0, limit);
}
