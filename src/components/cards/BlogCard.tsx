import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/types/content";
import { formatDate } from "@/lib/utils";

export function BlogCard({ post, eager }: { post: BlogPost; eager?: boolean }) {
  return (
    <article className="group">
      <Link href={`/blogs/${post.slug}`} className="block">
        <div className="relative aspect-[3/2] overflow-hidden bg-beige">
          <Image
            src={post.cover.src}
            alt={post.cover.alt}
            fill
            loading={eager ? "eager" : undefined}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-[1600ms] ease-(--ease-luxe) group-hover:scale-[1.05]"
          />
        </div>
        <div className="mt-6 flex items-center gap-3 text-[0.65rem] font-semibold tracking-[0.2em] text-gold-ink uppercase">
          <span>{post.category}</span>
          <span aria-hidden className="h-px w-5 bg-gold" />
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
        </div>
        <h3 className="mt-3 text-[1.85rem] leading-tight transition-colors group-hover:text-gold-ink">{post.title}</h3>
        <p className="mt-3 line-clamp-2 text-stone">{post.excerpt}</p>
      </Link>
    </article>
  );
}
