import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, projects } from "@/data/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata | undefined> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) return undefined;

  return {
    title: `${project.title} | Artéloom Interiors`,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const sortedGallery = [...project.gallery].sort((a, b) => a.order - b.order);

  return (
    <div className="min-h-screen bg-stone text-charcoal">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-16 px-6 pb-24 pt-16 sm:px-10 lg:px-14">
        <nav className="flex items-center justify-between">
          <Link
            href="/portfolio"
            className="text-xs uppercase tracking-[0.35em] text-charcoal-muted transition hover:text-bronze"
          >
            ← Back to portfolio
          </Link>
          <p className="text-xs uppercase tracking-[0.5em] text-charcoal-muted">
            Project Profile
          </p>
        </nav>

        <header className="space-y-6">
          <p className="text-xs uppercase tracking-[0.35em] text-charcoal-muted">
            {project.categories.join(" • ")}
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl">{project.title}</h1>
          {project.location && (
            <p className="text-sm uppercase tracking-[0.35em] text-charcoal-muted">
              {project.location}
            </p>
          )}
          <p className="max-w-3xl text-charcoal-soft">{project.summary}</p>
          <div className="flex flex-wrap gap-3">
            {project.services.map((service) => (
              <span
                key={service}
                className="rounded-full border border-charcoal-soft bg-white/70 px-5 py-2 text-xs uppercase tracking-[0.3em] text-charcoal-muted"
              >
                {service}
              </span>
            ))}
          </div>
        </header>

        <div className="relative h-[520px] overflow-hidden rounded-[36px] border border-charcoal-soft bg-white/85 shadow-[var(--shadow-soft)]">
          <Image
            src={project.heroImage}
            alt={project.heroAlt}
            fill
            priority
            sizes="(min-width: 1280px) 65vw, 100vw"
            className="object-cover"
          />
        </div>

        <section className="grid gap-10">
          <h2 className="text-2xl font-serif">Gallery</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {sortedGallery.map((image) => (
              <figure
                key={image.src}
                className="group relative overflow-hidden rounded-[28px] border border-charcoal-soft bg-white/75 shadow-[var(--shadow-soft)]"
              >
                <div className="relative h-80 w-full overflow-hidden">
                  <Image
                    src={image.src}
                    alt={image.caption}
                    fill
                    sizes="(min-width: 1280px) 45vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <figcaption className="absolute inset-x-0 bottom-0 flex flex-col gap-2 rounded-t-[24px] bg-[rgba(31,27,23,0.85)] p-4 text-xs uppercase tracking-[0.32em] text-white opacity-0 transition duration-300 group-hover:opacity-100">
                  <span>
                    {image.kind === "real"
                      ? "Photograph"
                      : image.kind === "render"
                        ? "Render"
                        : "Before"}
                  </span>
                  <span className="text-[0.7rem] tracking-[0.25em] text-white/70">
                    {image.room} — {image.caption}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
