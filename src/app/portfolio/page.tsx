import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Portfolio | Artéloom Interiors",
  description:
    "Discover Artéloom Interiors portfolio — curated interiors, exterior visions, and photorealistic renderings brought to life.",
};

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-stone text-charcoal">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pb-24 pt-16 sm:px-10 lg:px-14">
        <header className="space-y-6">
          <Link
            href="/"
            className="text-xs uppercase tracking-[0.5em] text-charcoal-muted transition hover:text-bronze"
          >
            ← Artéloom Interiors
          </Link>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl">Signature transformations & studies</h1>
          <p className="max-w-3xl text-charcoal-soft">
            Explore a curated body of work across residential, hospitality, and exterior commissions.
            Each project reveals our render-to-reality process—showing how vision, materiality, and
            detail culminate in elevated spaces.
          </p>
        </header>

        <section className="grid gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/portfolio/${project.slug}`}
              className="group relative flex min-h-[420px] flex-col overflow-hidden rounded-[32px] border border-charcoal-soft bg-white/75 shadow-[var(--shadow-soft)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_40px_80px_-55px_rgba(31,27,23,0.6)]"
            >
              <div className="relative h-72 w-full overflow-hidden">
                <Image
                  src={project.coverImage}
                  alt={project.coverAlt}
                  fill
                  sizes="(min-width: 1024px) 45vw, (min-width: 768px) 50vw, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                  priority={project.slug === projects[0]?.slug}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(31,27,23,0.55)] via-transparent to-transparent opacity-80 transition group-hover:opacity-95" />
                <div className="absolute bottom-0 left-0 right-0 flex flex-wrap items-end gap-2 px-6 pb-6 text-white">
                  <h2 className="text-2xl font-serif">{project.title}</h2>
                  {project.location && (
                    <span className="text-xs uppercase tracking-[0.35em] text-white/70">
                      {project.location}
                    </span>
                  )}
                </div>
              </div>
              <div className="flex flex-1 flex-col gap-4 p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-charcoal-muted">
                  {project.categories.join(" • ")}
                </p>
                <p className="text-charcoal-soft">{project.summary}</p>
                <p className="mt-auto text-sm uppercase tracking-[0.3em] text-bronze">
                  View project ↗
                </p>
              </div>
            </Link>
          ))}
        </section>
      </div>
    </div>
  );
}
