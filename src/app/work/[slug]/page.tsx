import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Reveal } from "@/components/Reveal";
import { ShotViewer } from "@/components/ShotViewer";
import { adjacentProjects, getProject, projects } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";

/**
 * Static export cannot generate pages on demand, so the slug set is closed at
 * build time and anything outside it is a 404 rather than a render attempt.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

// params is a Promise in Next 16 — synchronous access was removed.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return pageMetadata(project.title, project.tagline, `/work/${project.slug}/`);
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { prev, next } = adjacentProjects(slug);

  return (
    <article>
      <header className="art-head">
        <div className="wrap">
          <Link href="/work/" className="link t-mono">
            ← All work
          </Link>

          <h1 className="t-display split split-on proj-h1">{project.title}</h1>
          <p className="t-prose-lg art-blurb">{project.tagline}</p>

          <dl className="spec">
            <div>
              <dt className="t-mono">Status</dt>
              <dd className="t-mono">{project.status}</dd>
            </div>
            <div>
              <dt className="t-mono">Year</dt>
              <dd className="t-mono">{project.year}</dd>
            </div>
            <div>
              <dt className="t-mono">Role</dt>
              <dd className="t-mono">{project.role}</dd>
            </div>
            <div>
              <dt className="t-mono">Built with</dt>
              <dd className="t-mono">{project.stack.join(", ")}</dd>
            </div>
          </dl>

          {/* Either link can stand alone — a coursework project may have a
              repo and no deployment, and the repo button used to be nested
              inside the live check, so it never rendered for those. */}
          {(project.links.live ||
            project.links.modio ||
            project.links.repo) && (
            <div className="hero-actions">
              {project.links.live && (
                <a
                  href={project.links.live}
                  className="btn btn-solid t-mono"
                  target="_blank"
                  rel="noreferrer"
                >
                  {project.links.liveLabel ?? "Visit"}
                </a>
              )}
              {project.links.modio && (
                <a
                  href={project.links.modio}
                  className={`btn t-mono${project.links.live ? "" : " btn-solid"}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  Get it on mod.io
                </a>
              )}
              {project.links.repo && (
                <a
                  href={project.links.repo}
                  className={`btn t-mono${project.links.live || project.links.modio ? "" : " btn-solid"}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  View source
                </a>
              )}
            </div>
          )}
        </div>
      </header>

      {project.shots && <ShotViewer shots={project.shots} />}

      {project.cover && !project.shots && (
        <div
          className={`wrap proj-hero${
            project.cover.width <= project.cover.height
              ? " proj-hero-portrait"
              : ""
          }${
            project.cover.width === project.cover.height
              ? " proj-hero-square"
              : ""
          }`}
        >
          {project.preview ? (
            <video
              aria-label={project.preview.label}
              src={project.preview.src}
              poster={project.cover.src}
              width={project.cover.width}
              height={project.cover.height}
              controls
              loop
              muted
              playsInline
              preload="none"
            />
          ) : (
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              width={project.cover.width}
              height={project.cover.height}
              sizes="100vw"
              loading="eager"
            />
          )}
        </div>
      )}

      <div className="wrap">
        <div className="proj-body">
          {project.body.map((section) => (
            <Reveal key={section.heading} className="proj-section">
              <h2 className="t-sub proj-section-h">{section.heading}</h2>
              <div className="proj-section-body">
                {section.body.map((p, j) => (
                  <p key={j} className="t-prose">
                    {p}
                  </p>
                ))}
                {section.list && (
                  <ul className="proj-list">
                    {section.list.map((item) =>
                      typeof item === "string" ? (
                        <li key={item}>{item}</li>
                      ) : (
                        <li key={item.lead}>
                          <strong>{item.lead}:</strong> {item.text}
                        </li>
                      ),
                    )}
                  </ul>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <nav className="proj-nav" aria-label="Other projects">
          <div className="rule-ticked" />
          <div className="proj-nav-inner">
            {prev ? (
              <Link href={`/work/${prev.slug}/`} className="proj-nav-link">
                <span className="t-mono">← Previous</span>
                <span className="t-sub split split-hover">{prev.title}</span>
              </Link>
            ) : (
              <span />
            )}
            {next && (
              <Link
                href={`/work/${next.slug}/`}
                className="proj-nav-link proj-nav-next"
              >
                <span className="t-mono">Next →</span>
                <span className="t-sub split split-hover">{next.title}</span>
              </Link>
            )}
          </div>
        </nav>
      </div>
    </article>
  );
}
