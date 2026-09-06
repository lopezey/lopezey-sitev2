import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { Starfield } from "@/components/Starfield";
import { TiltCard } from "@/components/TiltCard";
import { Constellation } from "@/components/Constellation";
import { site } from "@/content/site";
import { projects } from "@/content/projects";
import { drawings } from "@/content/art";
import { formatDate } from "@/lib/date";

export default function Home() {
  return (
    <>
      <Nav />

      <main id="main" className="flex-1">
        {/* Hero. The starfield is the focal element the page was missing;
            it drifts with the cursor so the field has depth. */}
        <section className="relative isolate flex min-h-[92dvh] items-center overflow-hidden">
          <Starfield className="absolute inset-0 -z-10 h-full w-full" />
          {/* Horizon: the line where deep water and deep space look alike. */}
          <div
            aria-hidden
            className="from-base absolute inset-x-0 bottom-0 -z-10 h-64 bg-gradient-to-t to-transparent"
          />

          <div className="mx-auto w-full max-w-[1180px] px-5 pt-20 pb-16 sm:px-8">
            <p className="text-accent-text font-mono text-xs tracking-[0.22em] uppercase">
              {site.role}
            </p>

            <h1 className="mt-8 max-w-[16ch] text-[clamp(3rem,7.4vw,5.6rem)] leading-[1.02] font-medium tracking-tighter text-balance">
              {site.headline}
            </h1>

            <p className="text-muted mt-10 max-w-[42ch] text-lg leading-relaxed sm:text-xl">
              {site.intro}
            </p>

            <div className="mt-12 flex flex-wrap gap-3">
              <Link
                href="/#work"
                className="bg-accent ease-out-expo inline-flex items-center rounded-full px-7 py-3.5 text-sm font-medium whitespace-nowrap text-[#07080d] transition-transform duration-150 hover:brightness-110 active:scale-[0.98]"
              >
                Explore my projects
              </Link>
              <Link
                href="/art/"
                className="border-line-strong hover:border-accent hover:text-accent-text inline-flex items-center rounded-full border px-7 py-3.5 text-sm font-medium whitespace-nowrap transition-colors duration-150"
              >
                Drawings
              </Link>
            </div>
          </div>
        </section>

        {/* Work. Cards tilt toward the cursor: the site is the sample, and a
            portfolio built by a game developer should respond to input. */}
        <section
          id="work"
          className="border-line/70 border-t px-5 py-24 sm:px-8 sm:py-32"
        >
          <div className="mx-auto max-w-[1180px]">
            <h2 className="text-3xl font-medium tracking-tighter sm:text-5xl">
              Selected work
            </h2>

            <div className="mt-14 flex flex-col gap-24 sm:gap-32">
              {projects.map((project, i) => (
                <Reveal key={project.slug} delay={i * 0.05}>
                  <article className="group">
                    <TiltCard>
                      <Link
                        href={`/work/${project.slug}/`}
                        className="rounded-card block focus-visible:outline-offset-6"
                        aria-labelledby={`project-${project.slug}`}
                      >
                        <div className="rounded-card border-line bg-raised overflow-hidden border">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={project.cover.src}
                            alt={project.cover.alt}
                            width={project.cover.width}
                            height={project.cover.height}
                            loading="lazy"
                            className="ease-out-expo w-full transition-transform duration-700 group-hover:scale-[1.03]"
                          />
                        </div>

                        <div className="relative z-20 mt-8 grid gap-6 lg:grid-cols-12 lg:gap-8">
                          <div className="lg:col-span-7">
                            <h3
                              id={`project-${project.slug}`}
                              className="flex items-center gap-2 text-2xl font-medium tracking-tight sm:text-3xl"
                            >
                              {project.title}
                              <ArrowUpRightIcon
                                size={22}
                                aria-hidden
                                className="text-faint ease-out-expo group-hover:text-accent-text transition-[transform,color] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              />
                            </h3>
                            <p className="text-muted mt-3 max-w-[52ch] leading-relaxed">
                              {project.tagline}
                            </p>
                          </div>

                          <dl className="text-faint font-mono text-sm lg:col-span-5 lg:justify-self-end lg:text-right">
                            <div className="flex gap-3 lg:justify-end">
                              <dt className="sr-only">Status</dt>
                              <dd className="text-accent-text">
                                {project.status}
                              </dd>
                            </div>
                            <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 lg:justify-end">
                              <dt className="sr-only">Built with</dt>
                              {project.stack.map((tech) => (
                                <dd key={tech}>{tech}</dd>
                              ))}
                            </div>
                          </dl>
                        </div>
                      </Link>
                    </TiltCard>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* About. The constellation carries the five interests rather than a
            paragraph listing them. */}
        <section className="border-line/70 relative border-t px-5 py-24 sm:px-8 sm:py-32">
          <div className="mx-auto max-w-[1180px]">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
              <h2 className="text-3xl font-medium tracking-tighter sm:text-5xl lg:col-span-4">
                About
              </h2>
              <div className="space-y-6 lg:col-span-7 lg:col-start-6">
                {site.about.map((para) => (
                  <p
                    key={para.slice(0, 24)}
                    className="text-muted max-w-[62ch] text-lg leading-relaxed"
                  >
                    {para}
                  </p>
                ))}
              </div>
            </div>

            <Reveal className="mt-20">
              <Constellation />
            </Reveal>
          </div>
        </section>

        {/* Now. Two columns rather than the offset text used above, so a
            reader can tell at a glance this is current rather than history. */}
        <section className="border-line/70 border-t px-5 py-24 sm:px-8 sm:py-32">
          <div className="mx-auto grid max-w-[1180px] gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <h2 className="text-3xl font-medium tracking-tighter sm:text-5xl">
                Now
              </h2>
              <p className="text-muted mt-5 max-w-[24ch] text-lg leading-relaxed">
                What I’m working on and spending time with lately.
              </p>
              <p className="text-muted mt-8 flex items-center gap-2.5 font-mono text-xs">
                <span
                  aria-hidden="true"
                  className="bg-accent h-1.5 w-1.5 rounded-full"
                />
                Updated{" "}
                <time dateTime={site.now.updated}>
                  {formatDate(site.now.updated)}
                </time>
              </p>
            </div>
            <ul className="border-line/70 border-t lg:col-span-7 lg:col-start-6">
              {site.now.items.map((item) => (
                <li
                  key={item.title}
                  className="border-line/70 border-b py-7 first:pt-7 sm:py-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-2xl font-medium tracking-tight">
                      {item.title}
                    </h3>
                    <span className="text-accent-text font-mono text-xs">
                      {item.status}
                    </span>
                  </div>
                  <p className="text-muted mt-3 max-w-[48ch] text-base leading-relaxed sm:text-lg">
                    {item.note}
                  </p>
                  <Link
                    href={item.href}
                    aria-label={`${item.linkLabel}: ${item.title}`}
                    className="group text-ink hover:text-accent-text mt-5 inline-flex items-center gap-2 text-sm transition-colors duration-150"
                  >
                    {item.linkLabel}
                    <ArrowUpRightIcon
                      size={16}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Drawings. Full-bleed scroll strip, deliberately a different shape
            from every section above it. */}
        <section className="border-line/70 border-t py-24 sm:py-32">
          <div className="mx-auto mb-10 flex max-w-[1180px] flex-wrap items-end justify-between gap-4 px-5 sm:px-8">
            <h2 className="text-3xl font-medium tracking-tighter sm:text-5xl">
              Drawings
            </h2>
            <Link
              href="/art/"
              className="group text-muted hover:text-ink inline-flex items-center gap-1.5 text-sm transition-colors duration-150"
            >
              See the gallery
              <ArrowUpRightIcon
                size={16}
                aria-hidden
                className="ease-out-expo transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          <ul className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:gap-6 sm:px-8">
            {drawings.slice(0, 4).map((drawing) => (
              <li
                key={drawing.id}
                className="w-[68vw] shrink-0 snap-start sm:w-[340px]"
              >
                {/* The link carries the name so each of the four is
                    distinguishable; the image is decorative inside it. */}
                <Link
                  href="/art/"
                  aria-label={`${drawing.title}, ${drawing.year}. Open the gallery.`}
                  className="rounded-card block focus-visible:outline-offset-4"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={drawing.src}
                    alt=""
                    width={drawing.width}
                    height={drawing.height}
                    loading="lazy"
                    className="rounded-card border-line aspect-3/4 w-full border object-cover transition-opacity duration-300 hover:opacity-85"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <Footer />
    </>
  );
}
