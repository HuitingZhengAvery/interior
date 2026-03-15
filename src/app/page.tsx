import Image from "next/image";
import Link from "next/link";
import { heroProjects } from "@/data/projects";

const fullServiceHighlights = [
  "Unlimited collaboration across meetings, email, and text",
  "Detailed material schedules with curated purchasing links",
  "Photorealistic 3D renderings for every key moment of the space",
];

const renderingSteps = [
  "Share your floor plans and material schedule",
  "Receive couture-quality high-resolution renderings",
  "Perfect every detail before you commit to build-out",
];

export default function Home() {
  return (
    <div className="min-h-screen bg-stone text-charcoal">
      <div className="relative mx-auto flex max-w-6xl flex-col gap-20 px-6 pb-24 pt-16 sm:px-10 lg:px-14">
        <div className="absolute inset-x-0 top-0 -z-10 h-[380px] bg-gradient-to-b from-white/40 to-transparent" />

        <header className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-charcoal-soft p-3 shadow-[0_14px_30px_-18px_rgba(31,27,23,0.8)]">
              <Image
                src="/IconOnly_Transparent_NoBuffer_w.png"
                alt="Studio monogram logo"
                width={100}
                height={100}
                className="h-full w-full object-contain"
                priority
              />
            </span>
            <div>
              <p className="text-xs uppercase tracking-[0.5em] text-charcoal-muted">
                Artéloom Interiors
              </p>
              <p className="mt-1 text-lg font-serif tracking-wide">
                Bespoke residential design with couture-level detailing
              </p>
            </div>
          </div>
          <nav className="flex gap-4 text-sm text-charcoal-soft">
            <Link
              className="underline decoration-2 underline-offset-4"
              href="/portfolio"
              style={{ textDecorationColor: "rgba(224, 212, 193, 0.8)" }}
            >
              Portfolio
            </Link>
            <a
              className="underline decoration-2 underline-offset-4"
              href="#services"
              style={{ textDecorationColor: "rgba(224, 212, 193, 0.8)" }}
            >
              Services
            </a>
            <a
              className="underline decoration-2 underline-offset-4"
              href="#contact"
              style={{ textDecorationColor: "rgba(224, 212, 193, 0.8)" }}
            >
              Contact
            </a>
          </nav>
        </header>

        <main className="flex flex-col gap-20">
          <section className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center">
            <div className="space-y-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-charcoal-soft bg-white/70 px-6 py-2 text-xs font-semibold uppercase tracking-[0.4em] text-charcoal-soft">
                Couture Spaces
              </span>
              <h1 className="text-4xl leading-tight sm:text-5xl lg:text-6xl">
                Tailored interiors, effortless luxury.
              </h1>
              <p className="max-w-xl text-lg text-charcoal-soft">
                From penthouse living rooms to bespoke kitchens, every project is
                handled with artful precision, meticulous sourcing, and a deeply
                personal design dialogue.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/portfolio"
                  className="inline-flex items-center justify-center rounded-full bg-bronze px-8 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-white transition hover:brightness-110"
                >
                  View Portfolio
                </Link>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-full border border-[rgba(165,111,59,0.35)] bg-white/70 px-8 py-3 text-sm font-semibold uppercase tracking-[0.25em] text-charcoal transition hover:border-[rgba(165,111,59,0.6)] hover:bg-[rgba(165,111,59,0.08)] hover:text-bronze"
                >
                  Book a Consultation
                </a>
              </div>
            </div>
            <div className="relative isolate overflow-hidden rounded-[28px] border border-charcoal-soft bg-white/70 p-10 shadow-[var(--shadow-soft)]">
              <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(197,178,153,0.28),_transparent_60%)]" />
              <p className="text-sm uppercase tracking-[0.4em] text-charcoal-muted">
                Signature Experience
              </p>
              <p className="mt-6 text-xl font-serif leading-relaxed text-charcoal">
                “We begin with vision, craft a narrative, and deliver every
                finish, fixture, and furnishing ready for installation.”
              </p>
              <div className="mt-10 flex flex-wrap gap-3 text-xs uppercase tracking-[0.32em] text-charcoal-muted">
                <span className="rounded-full bg-clay-veil px-5 py-2 text-charcoal">
                  Space Planning
                </span>
                <span className="rounded-full bg-clay-veil px-5 py-2 text-charcoal">
                  Material Library
                </span>
                <span className="rounded-full bg-clay-veil px-5 py-2 text-charcoal">
                  Project Concierge
                </span>
              </div>
            </div>
          </section>

          <section id="about" className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <div className="space-y-4">
              <h2 className="text-3xl">Meet the Designer</h2>
              <p className="text-charcoal-soft">
                Bio placeholder — we&apos;ll weave in the studio story, the
                guiding philosophy, and notable press highlights here.
              </p>
              <p className="text-charcoal-muted">
                Use this space for a signature statement, the design ethos, and a
                personal welcome to prospective clients.
              </p>
            </div>
            <div className="grid gap-4 rounded-[28px] border border-charcoal-soft bg-white/75 p-8 shadow-[var(--shadow-soft)]">
              <p className="text-sm uppercase tracking-[0.35em] text-charcoal-muted">
                Snapshot
              </p>
              <ul className="grid gap-3 text-sm text-charcoal-soft">
                <li>• Award-winning residential interiors</li>
                <li>• Concierge-level sourcing and styling</li>
                <li>• Seamless collaboration with architects &amp; builders</li>
              </ul>
              <p className="text-xs uppercase tracking-[0.35em] text-charcoal-faint">
                Final copy coming soon
              </p>
            </div>
          </section>

          <section id="services" className="space-y-12">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-3xl">Services</h2>
                <p className="max-w-xl text-charcoal-soft">
                  Comprehensive interior design and standalone rendering tailored
                  to discerning clients and design teams.
                </p>
              </div>
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full border border-[rgba(165,111,59,0.8)] px-7 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-bronze transition hover:bg-[rgba(165,111,59,0.1)]"
              >
                Start a Project
              </a>
            </div>

            <div className="grid gap-8 lg:grid-cols-2">
              <div className="flex flex-col gap-6 rounded-[32px] border border-charcoal-soft bg-white/85 p-10 shadow-[var(--shadow-soft)]">
                <p className="text-sm uppercase tracking-[0.4em] text-charcoal-faint">
                  Signature Offer
                </p>
                <h3 className="text-2xl font-serif">
                  Full-Service Interior Design
                </h3>
                <p className="text-charcoal-soft">
                  A concept-to-completion partnership covering every detail of
                  your home. Living rooms, kitchens, spas, and suites—all curated
                  with a couture mindset.
                </p>
                <ul className="grid gap-3 text-sm text-charcoal-soft">
                  {fullServiceHighlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-2xl bg-clay-tint px-4 py-3"
                    >
                      <span className="mt-1 h-2 w-2 rounded-full bg-bronze" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-sm uppercase tracking-[0.35em] text-charcoal-faint">
                  Includes bespoke furniture, millwork, lighting, and finish
                  direction for every environment.
                </p>
              </div>

              <div className="flex flex-col gap-6 rounded-[32px] border border-charcoal-soft bg-taupe-veil p-10 shadow-[var(--shadow-soft)] backdrop-blur">
                <p className="text-sm uppercase tracking-[0.4em] text-charcoal-faint">
                  Rendering Studio
                </p>
                <h3 className="text-2xl font-serif">Standalone 3D Renderings</h3>
                <p className="text-charcoal-soft">
                  Bring your material palette to life with cinematic renders—ideal
                  for designers, developers, and homeowners with a defined concept.
                </p>
                <ul className="grid gap-3 text-sm text-charcoal-soft">
                  {renderingSteps.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-1 h-2 w-2 rounded-full bg-charcoal-muted" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-sm uppercase tracking-[0.35em] text-charcoal-faint">
                  Final deliverables: print-ready high-resolution imagery.
                </p>
              </div>
            </div>
          </section>

          <section id="portfolio" className="space-y-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-3xl">Portfolio Preview</h2>
                <p className="max-w-2xl text-charcoal-soft">
                  Three recent glimpses into our tailored interiors. Explore the full collection to
                  see more transformations.
                </p>
              </div>
              <Link
                href="/portfolio"
                className="inline-flex items-center justify-center rounded-full border border-[rgba(165,111,59,0.8)] px-7 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-bronze transition hover:bg-[rgba(165,111,59,0.1)]"
              >
                View Full Portfolio
              </Link>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {heroProjects.map((project, index) => (
                <Link
                  key={project.slug + index}
                  href="/portfolio"
                  className="group relative flex h-72 items-end overflow-hidden rounded-[28px] border border-charcoal-soft bg-white/60 shadow-[var(--shadow-soft)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_35px_70px_-45px_rgba(31,27,23,0.55)]"
                  aria-label={`Explore portfolio starting with ${project.title}`}
                >
                  <Image
                    src={project.coverImage}
                    alt={project.coverAlt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                    priority={index === 0}
                  />
                  <div className="relative z-10 flex w-full flex-col gap-1 bg-gradient-to-t from-[rgba(31,27,23,0.75)] via-[rgba(31,27,23,0.25)] to-transparent p-6 text-white">
                    <p className="text-xs uppercase tracking-[0.35em] text-white/70">Featured</p>
                    <p className="text-lg font-serif">{project.title}</p>
                  </div>
                </Link>
              ))}
              {heroProjects.length < 3 &&
                Array.from({ length: 3 - heroProjects.length }).map((_, idx) => (
                  <Link
                    key={`placeholder-${idx}`}
                    href="/portfolio"
                    className="flex h-72 items-center justify-center rounded-[28px] border border-dashed border-charcoal-soft bg-white/40 text-sm uppercase tracking-[0.3em] text-charcoal-muted"
                  >
                    Upcoming Project
                  </Link>
                ))}
            </div>
          </section>

          <section
            id="contact"
            className="grid gap-10 rounded-[32px] border border-charcoal-soft bg-white/85 p-10 shadow-[var(--shadow-soft)] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]"
          >
            <div className="space-y-6">
              <h2 className="text-3xl">Let&apos;s Begin</h2>
              <p className="text-charcoal-soft">
                Share a few details about your project—scope, location, desired
                timeline—and we&apos;ll curate a consultation that fits your
                schedule.
              </p>
              <div className="space-y-4 text-sm text-charcoal-soft">
                <p>
                  Email: <span className="underline">hello@yourstudio.com</span>
                </p>
                <p>Phone: (000) 000-0000</p>
                <p>Based in: City, State (update with studio location)</p>
              </div>
            </div>
            <div className="flex flex-col gap-5 rounded-[28px] border border-charcoal-soft bg-[rgba(244,239,234,0.8)] p-8 text-sm text-charcoal-soft">
              <p className="text-xs uppercase tracking-[0.35em] text-charcoal-faint">
                Consultation Snapshot
              </p>
              <p>
                • 20-minute discovery call to understand your goals and style
                cues.
              </p>
              <p>
                • Follow-up email with next steps, timeline, and investment
                outline.
              </p>
              <p>• Optional in-home or virtual walk-through to begin the brief.</p>
            </div>
          </section>
        </main>

        <footer className="mt-10 flex flex-col items-center gap-2 border-t border-charcoal-faint pt-6 text-xs uppercase tracking-[0.35em] text-charcoal-faint">
          <p>© {new Date().getFullYear()} Interior Designer Portfolio</p>
          <p>All rights reserved. Crafted for bespoke environments.</p>
        </footer>
      </div>
    </div>
  );
}
