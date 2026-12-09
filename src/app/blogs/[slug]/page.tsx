import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getBlogPost, getRelatedPosts } from "@/data/blogs";
import { BlogCard } from "@/components/cards/BlogCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { absoluteUrl, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { formatDate } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import type { BlogBlock } from "@/types/content";

type Props = { params: Promise<{ slug: string }> };

/**
 * Every slug is prerendered via generateStaticParams. The whole page depends on the slug,
 * so there is no meaningful shared shell — opt out of instant-navigation validation.
 * The route is still statically generated, and unknown slugs return a real 404.
 */
export const instant = false;

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blogs/${post.slug}`,
    image: post.cover.src,
    type: "article",
    publishedTime: post.publishedAt,
  });
}

function Block({ block }: { block: BlogBlock }) {
  switch (block.type) {
    case "heading":
      return <h2>{block.text}</h2>;
    case "subheading":
      return <h3>{block.text}</h3>;
    case "list":
      return (
        <ul>
          {block.items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      );
    default:
      return <p>{block.text}</p>;
  }
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();
  const related = getRelatedPosts(post.slug);

  return (
    <>
      <article>
        <header data-header="dark" className="bg-charcoal pt-40 pb-16 text-ivory md:pt-48">
          <div className="container-luxe max-w-4xl">
            <nav aria-label="Breadcrumb" className="mb-10 text-[0.7rem] tracking-[0.2em] text-ivory/60 uppercase">
              <Link href="/" className="hover:text-gold">Home</Link> / <Link href="/blogs" className="hover:text-gold">Blogs</Link> /{" "}
              <span aria-current="page" className="text-ivory/90">{post.category}</span>
            </nav>
            <p className="eyebrow text-gold">{post.category}</p>
            <h1 className="mt-6 text-5xl leading-[1.02] md:text-7xl">{post.title}</h1>
            <p className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-ivory/65">
              <span>By {post.author}</span>
              <span aria-hidden>·</span>
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              <span aria-hidden>·</span>
              <span>{post.readingMinutes} min read</span>
            </p>
          </div>
        </header>
        <div className="bg-charcoal">
          <div className="container-luxe">
            <div className="relative -mb-24 aspect-[16/9] overflow-hidden bg-beige md:-mb-40">
              <Image src={post.cover.src} alt={post.cover.alt} fill preload sizes="(min-width: 1440px) 1312px, 100vw" className="object-cover" />
            </div>
          </div>
        </div>
        <div className="bg-ivory pt-36 pb-24 md:pt-56">
          <div className="container-luxe">
            <div className="prose-luxe mx-auto max-w-2xl">
              <p className="font-serif text-2xl leading-relaxed text-charcoal md:text-[1.75rem]">{post.excerpt}</p>
              {post.content.map((b, i) => (
                <Block key={i} block={b} />
              ))}
            </div>
            <div className="mx-auto mt-16 max-w-2xl border-t border-charcoal/10 pt-8 text-sm text-stone">
              Planning a project? <Link href="/contact" className="text-gold-ink underline underline-offset-4">Talk to our design team</Link>.
            </div>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-charcoal/10 bg-soft-white py-24" aria-labelledby="related-heading">
          <div className="container-luxe">
            <h2 id="related-heading" className="mb-14 text-4xl md:text-5xl">
              Related articles
            </h2>
            <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <BlogCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
      <CtaBand />

      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.excerpt,
            image: absoluteUrl(post.cover.src),
            datePublished: post.publishedAt,
            author: { "@type": "Organization", name: post.author },
            publisher: { "@type": "Organization", name: siteConfig.name },
            mainEntityOfPage: absoluteUrl(`/blogs/${post.slug}`),
          },
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Blogs", path: "/blogs" },
            { name: post.title, path: `/blogs/${post.slug}` },
          ]),
        ]}
      />
    </>
  );
}
