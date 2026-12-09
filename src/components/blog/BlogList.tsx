"use client";

import { useMemo, useState } from "react";
import type { BlogPost } from "@/types/content";
import { BlogCard } from "@/components/cards/BlogCard";
import { cn } from "@/lib/utils";

export function BlogList({ posts, categories }: { posts: BlogPost[]; categories: string[] }) {
  const [filter, setFilter] = useState("All");
  const visible = useMemo(() => (filter === "All" ? posts : posts.filter((p) => p.category === filter)), [filter, posts]);

  return (
    <>
      <div className="mb-14 flex flex-wrap gap-2" role="group" aria-label="Filter articles by category">
        {["All", ...categories].map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
            className={cn(
              "border px-5 py-2.5 text-[0.68rem] font-semibold tracking-[0.2em] uppercase transition-colors duration-500",
              filter === c ? "border-charcoal bg-charcoal text-ivory" : "border-charcoal/15 hover:border-gold hover:text-gold-ink",
            )}
          >
            {c}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} articles
      </p>
      <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((p) => (
          <BlogCard key={p.slug} post={p} />
        ))}
      </div>
    </>
  );
}
