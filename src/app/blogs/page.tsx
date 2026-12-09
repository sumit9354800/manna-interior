import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { blogCategories, blogPosts } from "@/data/blogs";
import { PageHero } from "@/components/ui/PageHero";
import { BlogList } from "@/components/blog/BlogList";
import { Reveal } from "@/components/motion/Reveal";
import { TextLink } from "@/components/ui/Button";
import { pageMetadata } from "@/lib/seo";
import { photo } from "@/lib/photos";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = pageMetadata({
  title: "Interior Design Blog",
  description:
    "Ideas and practical guidance on modern interiors, luxury living rooms, modular kitchens, bedrooms and renovation — from the Mannat Space design team.",
  path: "/blogs",
});

export default function BlogsPage() {
  const [featured, ...rest] = [...blogPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return (
    <>
      <PageHero
        image={photo("heroes/blogs.jpg")}
        eyebrow="Journal"
        title={
          <>
            Ideas for <em className="text-gold">living well.</em>
          </>
        }
        description="Perspectives on design, materials and planning from our studio."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blogs" }]}
      />

      <section className="bg-ivory py-20 md:py-28">
        <div className="container-luxe">
          {featured && (
            <Reveal as="article" className="group mb-24 grid items-center gap-10 lg:grid-cols-12">
              <Link href={`/blogs/${featured.slug}`} className="relative block aspect-[3/2] overflow-hidden bg-beige lg:col-span-7">
                <Image
                  src={featured.cover.src}
                  alt={featured.cover.alt}
                  fill
                  preload
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover transition-transform duration-[1600ms] ease-(--ease-luxe) group-hover:scale-[1.04]"
                />
              </Link>
              <div className="lg:col-span-5">
                <p className="eyebrow text-gold-ink">
                  Featured · {featured.category} · <time dateTime={featured.publishedAt}>{formatDate(featured.publishedAt)}</time>
                </p>
                <h2 className="mt-5 text-4xl md:text-5xl">
                  <Link href={`/blogs/${featured.slug}`} className="hover:text-gold-ink">
                    {featured.title}
                  </Link>
                </h2>
                <p className="mt-5 text-stone">{featured.excerpt}</p>
                <TextLink href={`/blogs/${featured.slug}`} className="mt-8 text-charcoal">
                  Read article
                </TextLink>
              </div>
            </Reveal>
          )}
          <BlogList posts={rest} categories={blogCategories} />
        </div>
      </section>
    </>
  );
}
