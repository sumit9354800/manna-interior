# Mannat Space — Website

Premium interior design website for **Mannat Space** (Delhi NCR).
Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS 4 · Three.js / React Three Fiber / drei · GSAP + ScrollTrigger · Lenis · Lucide · Zod.

**Requirements:** Node.js 20.9 or newer (22 LTS recommended, see `.nvmrc`) and npm 10+.

```bash
npm install
cp .env.example .env.local   # then fill in values
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## What to replace before launch

| What | Where | Notes |
|---|---|---|
| **Images** | `assets/photos/` + `src/data/photo-map.json` | Built from the 11 supplied photos via `npm run images` (see below). Add more or higher-resolution photos to give each project its own gallery. |
| Projects | `src/data/projects.ts` | Title, location, type, summary, then set `isPlaceholder: false`. Each project's images are slots `projects/<slug>/cover.jpg` and `01–03.jpg` in the photo map. |
| Statistics | `src/data/home.ts` → `stats` | Set `value` and `verified: true`. Unverified stats are **hidden in production**. |
| Testimonials | `src/data/home.ts` → `testimonials` | Add real reviews with `isSample: false`. Samples are **hidden in production**. |
| Blog posts | `src/data/blogs.ts` | Draft articles — review, set real dates/authors. Covers: `public/images/blog/<slug>.jpg`. |
| Instagram / site URL | `.env.local` or `src/config/site.ts` | All contact details live in `src/config/site.ts`. |
| Logo | `src/components/ui/Logo.tsx` | Typeset wordmark + monogram; swap for a supplied SVG if you have one. |
| Enquiry delivery | `.env.local` | Resend email **or** webhook. Without one, the form never fakes success. |

### Images
All website images are built from the photo library in `assets/photos/` (the 11 supplied photos):

```bash
npm run images      # crops every slot in src/data/photo-map.json → public/images/**
```

- **Swap a picture:** change a slot's `"src"` in `src/data/photo-map.json` and re-run `npm run images`.
- **Add photos:** drop a JPG into `assets/photos/`, add it under `"sources"` with alt text describing the photo, and point slots at it.
- Each slot has an aspect ratio, plus an optional `zoom` and focal point (`fx`, `fy`, from 0 to 1), so the same photo can be reused as a different crop.
- Alt text comes from the photo library, so it always describes the picture actually shown.
- Higher-resolution originals (≥ 2000 px wide) will look sharper on large screens. Nine of the supplied photos are 640 × 800.

## The 3D villa
Entirely procedural — no GLB/GLTF/OBJ files, no texture downloads (wood, marble, stone and travertine are generated on canvas).

```
src/three/
  VillaScene.tsx          Canvas, environment lighting, performance monitor
  villa/state.ts          shared animation state (GSAP writes → scene reads)
  villa/dimensions.ts     architectural dimensions in metres
  villa/Structure.tsx     plinth, slabs, exterior/interior walls, jaali, balcony, roof, stairs
  villa/Interiors.tsx     living room, kitchen + dining, bedroom, bath
  villa/Wall.tsx          wall generator with window / door / void openings
  villa/primitives.tsx    Block/Box + <Animated> (per-group transform & fade from a channel)
  villa/CameraRig.tsx     spline camera path (desktop + portrait variants)
src/animation/villaTimeline.ts   the scroll choreography (roof lifts, façades part, furniture settles, camera descends)
src/components/home/VillaHero.tsx pinned ScrollTrigger section + captions
```

**The hero always shows the 3D villa; there is no 2D fallback image.** Quality tiers (`src/lib/device.ts`): `high` (shadows, full detail) · `low` (phones, modest hardware, Save-Data: no shadows, fewer meshes, capped resolution). If the frame rate stays low, the scene switches itself to `low` and lowers resolution. Reduced-motion users see the 3D villa without the scroll animation. The canvas has `pointer-events: none` and renders frames only while scrolling.
QA override: append `?villa=high` or `?villa=low` to the homepage URL.

## Homepage scroll sections
- `src/components/showcase/ScrollShowcase.tsx`: the text on the left stays fixed and updates while images scroll past on the right (clip reveal + parallax). On phones, vertical scroll drives a horizontal image track. Used for **Services** (`variant="single"`) and **Inspiration** (`variant="dual"`).
- `src/components/showcase/HorizontalProjects.tsx`: pinned sideways project gallery.
- `src/components/motion/ScrollWords.tsx` (statement words brighten as you scroll) and `sections/Marquee.tsx` (CSS-only).
- With reduced motion, all of these become plain lists or swipe carousels.

## Performance notes
- Three.js (~270 KB gzipped) loads **only on the homepage**. The villa fades in on a dark background as soon as it is ready.
- Other pages ship no 3D code. Images use `next/image` with lazy loading and responsive sizes.
- The canvas renders frames only while scrolling (`frameloop="demand"`). Repeated objects such as books, hedges and lights are instanced.

## Structure
```
src/app/            routes, metadata, sitemap.ts, robots.ts, contact server action
src/components/     layout/ ui/ cards/ home/ projects/ blog/ contact/ sections/ motion/ seo/
src/config/         site + navigation config
src/data/           all editable content
src/lib/            seo, validation (zod), enquiry delivery + rate limit, device tiering
src/three/          3D scene
```

## Enquiry form security
Client + server validation (shared Zod schema, Indian & international phone formats), honeypot field, time-trap (rejects < 3 s submissions), per-IP rate limit (in-memory; use Redis for multi-instance hosting), plain-text email only, header-injection-safe subject, 10 s delivery timeout.

## Troubleshooting
| Symptom | Fix |
|---|---|
| `npm install` fails with `ERESOLVE` | Delete `node_modules` and `package-lock.json`, then run `npm install` again with npm 10+. ESLint is pinned to v9 to match `eslint-config-next`. |
| `next` complains about the Node version | Install Node 22 LTS (`nvm use` reads `.nvmrc`). |
| Images missing after editing the photo map | Run `npm run images`. |
| Hero shows a dark background but no villa | WebGL is disabled in that browser (hardware acceleration off). Enable it in the browser settings. |

## Verified in this build
`next build` passes (30 routes, static/partial-prerendered), `tsc` and `eslint` are clean, and every page was checked visually at desktop and mobile widths. Lighthouse has **not** been run — measure on your production hosting.
