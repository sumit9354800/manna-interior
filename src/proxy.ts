import { NextResponse, type NextRequest } from "next/server";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { blogPosts } from "@/data/blogs";

/**
 * Detail pages are streamed (Cache Components), which fixes the HTTP status at 200 before the
 * page can call notFound(). Checking the slug here — before rendering starts — lets unknown
 * URLs return a real 404 status (better for SEO and analytics), with the branded not-found page.
 */
const known: Record<string, Set<string>> = {
  services: new Set(services.map((s) => s.slug)),
  projects: new Set(projects.map((p) => p.slug)),
  blogs: new Set(blogPosts.map((b) => b.slug)),
};

export function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/");
  if (section && slug && known[section] && !known[section].has(slug)) {
    // No route matches this path, so Next.js renders app/not-found.tsx with a 404 status.
    return NextResponse.rewrite(new URL("/__not-found", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/services/:slug", "/projects/:slug", "/blogs/:slug"],
};
