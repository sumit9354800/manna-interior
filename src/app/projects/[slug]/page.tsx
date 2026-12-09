import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/data/projects";
import { ProjectGallery } from "@/components/projects/ProjectGallery";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { PlaceholderBadge } from "@/components/ui/PlaceholderBadge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import Link from "next/link";

type Props = { params: Promise<{ slug: string }> };

/**
 * Every slug is prerendered via generateStaticParams. The whole page depends on the slug,
 * so there is no meaningful shared shell — opt out of instant-navigation validation.
 * The route is still statically generated, and unknown slugs return a real 404.
 */
export const instant = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: project.title,
    description: `${project.type} by Mannat Space. ${project.summary}`,
    path: `/projects/${project.slug}`,
    image: project.cover.src,
  });
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const more = projects.filter((p) => p.slug !== project.slug).slice(0, 3);

  const facts = [
    { label: "Location", value: project.location },
    { label: "Project type", value: project.type },
    { label: "Category", value: project.category },
    ...(project.year ? [{ label: "Year", value: project.year }] : []),
  ];

  return (
    <>
      <section data-header="dark" className="relative h-[88svh] min-h-[520px] overflow-hidden bg-charcoal text-ivory">
        <Image src={project.cover.src} alt={project.cover.alt} fill preload sizes="100vw" className="object-cover" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/30 to-charcoal/40" />
        <div className="container-luxe relative flex h-full flex-col justify-end pb-16">
          <nav aria-label="Breadcrumb" className="mb-8 text-[0.7rem] tracking-[0.2em] text-ivory/60 uppercase">
            <Link href="/" className="hover:text-gold">Home</Link> / <Link href="/projects" className="hover:text-gold">Projects</Link> /{" "}
            <span aria-current="page" className="text-ivory/90">{project.title}</span>
          </nav>
          {project.isPlaceholder && <PlaceholderBadge label="Placeholder project — replace with real details" className="mb-6 self-start" />}
          <h1 className="text-6xl leading-none md:text-8xl">{project.title}</h1>
          <p className="mt-4 text-lg text-ivory/75">
            {project.type} · {project.location}
          </p>
        </div>
      </section>

      <section className="bg-ivory py-20 md:py-28">
        <div className="container-luxe grid gap-14 lg:grid-cols-12">
          <Reveal as="dl" className="grid grid-cols-2 gap-8 self-start lg:col-span-4 lg:grid-cols-1">
            {facts.map((f) => (
              <div key={f.label} className="border-t border-charcoal/10 pt-4">
                <dt className="eyebrow text-gold-ink">{f.label}</dt>
                <dd className="mt-2 font-serif text-2xl">{f.value}</dd>
              </div>
            ))}
          </Reveal>
          <Reveal className="lg:col-span-7 lg:col-start-6">
            <h2 className="eyebrow mb-6 font-sans text-gold-ink">Overview</h2>
            <p className="font-serif text-3xl leading-snug md:text-[2.4rem] md:leading-[1.2]">{project.summary}</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory pb-24 md:pb-36" aria-label="Project gallery">
        <div className="container-luxe">
          <ProjectGallery images={project.gallery} title={project.title} />
        </div>
      </section>

      <section className="border-t border-charcoal/10 bg-soft-white py-24 md:py-32">
        <div className="container-luxe">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading eyebrow="More work" title="Continue exploring" />
            <Link href={`/projects/${next.slug}`} className="group font-serif text-2xl">
              Next: <span className="text-gold-ink group-hover:underline">{next.title}</span> →
            </Link>
          </div>
          <div className="grid gap-10 md:grid-cols-3">
            {more.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: project.title, path: `/projects/${project.slug}` },
        ])}
      />
    </>
  );
}
