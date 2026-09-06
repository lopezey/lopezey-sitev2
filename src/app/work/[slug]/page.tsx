import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeftIcon,
  ArrowUpRightIcon,
} from "@phosphor-icons/react/dist/ssr";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { projects, getProject, adjacentProjects } from "@/content/projects";

// Required under output: 'export'.
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.tagline,
    openGraph: { title: project.title, description: project.tagline },
  };
}

export default async function WorkPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { prev, next } = adjacentProjects(slug);

  return (
    <>
      <Nav />

      <main id="main" className="flex-1">
        <article>
          <header className="mx-auto max-w-[1180px] px-5 pt-16 pb-12 sm:px-8 sm:pt-24">
            <Link
              href="/#work"
              className="group text-faint hover:text-ink inline-flex items-center gap-1.5 text-sm transition-colors duration-150"
            >
              <ArrowLeftIcon
                size={15}
                aria-hidden
                className="ease-out-expo transition-transform duration-300 group-hover:-translate-x-0.5"
              />
              All work
            </Link>

            <h1 className="mt-8 text-5xl leading-[0.98] font-medium tracking-tighter sm:text-7xl">
              {project.title}
            </h1>
            <p className="text-muted mt-6 max-w-[54ch] text-lg leading-relaxed sm:text-xl">
              {project.tagline}
            </p>

            <dl className="border-line/70 mt-12 grid grid-cols-2 gap-8 border-t pt-8 font-mono text-sm sm:grid-cols-4">
              <div>
                <dt className="text-faint">Status</dt>
                <dd className="text-accent-text mt-1.5">{project.status}</dd>
              </div>
              <div>
                <dt className="text-faint">Year</dt>
                <dd className="text-ink mt-1.5">{project.year}</dd>
              </div>
              <div>
                <dt className="text-faint">Role</dt>
                <dd className="text-ink mt-1.5">{project.role}</dd>
              </div>
              <div>
                <dt className="text-faint">Built with</dt>
                <dd className="text-ink mt-1.5">{project.stack.join(", ")}</dd>
              </div>
            </dl>

            {(project.links.live || project.links.repo) && (
              <div className="mt-10 flex flex-wrap gap-3">
                {project.links.live && (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="bg-accent ease-out-expo inline-flex items-center gap-1.5 rounded-full px-6 py-3 text-sm font-medium whitespace-nowrap text-white transition-transform duration-150 hover:brightness-110 active:scale-[0.98]"
                  >
                    {project.links.liveLabel ?? "Play it"}
                    <ArrowUpRightIcon size={15} aria-hidden />
                  </a>
                )}
                {project.links.repo && (
                  <a
                    href={project.links.repo}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="border-line-strong text-ink hover:border-accent hover:text-accent-text inline-flex items-center gap-1.5 rounded-full border px-6 py-3 text-sm font-medium whitespace-nowrap transition-colors duration-150"
                  >
                    Source
                    <ArrowUpRightIcon size={15} aria-hidden />
                  </a>
                )}
              </div>
            )}
          </header>

          <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={project.cover.src}
              alt={project.cover.alt}
              width={project.cover.width}
              height={project.cover.height}
              fetchPriority="high"
              className="rounded-card border-line w-full border"
            />
          </div>

          <div className="mx-auto max-w-[1180px] px-5 py-24 sm:px-8 sm:py-32">
            <div className="flex flex-col gap-16 sm:gap-20">
              {project.body.map((section) => (
                <section
                  key={section.heading}
                  className="grid gap-6 lg:grid-cols-12 lg:gap-8"
                >
                  <h2 className="text-2xl font-medium tracking-tight sm:text-3xl lg:col-span-4">
                    {section.heading}
                  </h2>
                  <div className="space-y-5 lg:col-span-7 lg:col-start-6">
                    {section.body.map((para) => (
                      <p
                        key={para.slice(0, 24)}
                        className="text-muted max-w-[62ch] text-lg leading-relaxed"
                      >
                        {para}
                      </p>
                    ))}
                    {section.list && (
                      <ul className="max-w-[62ch] space-y-3 pt-2">
                        {section.list.map((item) => (
                          <li
                            key={item}
                            className="text-muted flex gap-4 leading-relaxed"
                          >
                            <span
                              aria-hidden
                              className="bg-line-strong mt-2.5 h-px w-5 shrink-0"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </article>

        {(prev || next) && (
          <nav
            aria-label="More work"
            className="border-line/70 mx-auto grid max-w-[1180px] gap-px border-t px-5 py-12 sm:grid-cols-2 sm:px-8"
          >
            {prev && (
              <Link
                href={`/work/${prev.slug}/`}
                className="group py-4 transition-colors duration-150"
              >
                <span className="text-faint font-mono text-xs">Previous</span>
                <span className="group-hover:text-accent-text mt-2 block text-xl font-medium tracking-tight transition-colors duration-150">
                  {prev.title}
                </span>
              </Link>
            )}
            {next && (
              <Link
                href={`/work/${next.slug}/`}
                className="group py-4 sm:col-start-2 sm:text-right"
              >
                <span className="text-faint font-mono text-xs">Next</span>
                <span className="group-hover:text-accent-text mt-2 block text-xl font-medium tracking-tight transition-colors duration-150">
                  {next.title}
                </span>
              </Link>
            )}
          </nav>
        )}
      </main>

      <Footer />
    </>
  );
}
