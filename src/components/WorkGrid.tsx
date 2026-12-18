"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Reveal } from "@/components/Reveal";
import { projectKinds, projects, type ProjectKind } from "@/content/projects";
import { workCoverClass, workCoverLoading } from "@/lib/work-card";

const kinds = Object.keys(projectKinds) as ProjectKind[];

function isKind(value: string | null): value is ProjectKind {
  return value !== null && value in projectKinds;
}

/**
 * The project cards with a kind filter on top.
 *
 * Like the gallery walls, the filter is read from `location.search` in an
 * effect rather than with `useSearchParams`, so every card stays in the
 * exported HTML, and choosing a kind replaces the URL instead of pushing a
 * history entry.
 */
export function WorkGrid() {
  const [kind, setKind] = useState<ProjectKind | null>(null);

  // Apply whatever the URL asked for, then follow it for the rest of the visit.
  useEffect(() => {
    const apply = () => {
      const fromUrl = new URLSearchParams(window.location.search).get("kind");
      setKind(isKind(fromUrl) ? fromUrl : null);
    };

    apply();
    window.addEventListener("popstate", apply);
    return () => window.removeEventListener("popstate", apply);
  }, []);

  function choose(next: ProjectKind | null) {
    setKind(next);
    const url = new URL(window.location.href);
    if (next) url.searchParams.set("kind", next);
    else url.searchParams.delete("kind");
    window.history.replaceState(null, "", url);
  }

  const shown = kind ? projects.filter((p) => p.kind === kind) : projects;

  return (
    <>
      <div className="filters">
        <div className="filter-row" role="group" aria-label="Filter by kind">
          <span className="t-mono filter-legend" aria-hidden="true">
            Kind
          </span>
          <button
            type="button"
            className="chip t-mono"
            aria-pressed={kind === null}
            onClick={() => choose(null)}
          >
            All
          </button>
          {kinds.map((k) => (
            <button
              key={k}
              type="button"
              className="chip t-mono"
              aria-pressed={kind === k}
              onClick={() => choose(kind === k ? null : k)}
            >
              {projectKinds[k]}
            </button>
          ))}
        </div>
      </div>

      <p className="t-mono filter-count" role="status">
        {shown.length} {shown.length === 1 ? "project" : "projects"}
      </p>

      <ul className="proj-grid">
        {shown.map((p, i) => (
          <Reveal
            as="li"
            key={`${kind ?? "all"}-${p.slug}`}
            variant="image"
            delay={i * 90}
          >
            <Link href={`/work/${p.slug}/`} className="proj-card">
              {p.cover ? (
                /* A portrait cover is a phone screenshot and a square one is
                   a logo. Letterboxing them into the same frame as the
                   landscape ones keeps the grid even. */
                <div className={workCoverClass(p.cover)}>
                  <Image
                    src={p.cover.src}
                    alt={p.cover.alt}
                    width={p.cover.width}
                    height={p.cover.height}
                    sizes="(max-width: 56rem) 92vw, 46vw"
                    loading={workCoverLoading(i)}
                  />
                </div>
              ) : (
                /* No screenshot yet: set the name instead of faking one. */
                <div className="proj-cover proj-cover-type" aria-hidden="true">
                  <span className="t-head split split-on">{p.title}</span>
                </div>
              )}
              <div className="proj-meta">
                <span className="t-mono proj-status">{p.status}</span>
                <span className="t-mono proj-year">
                  {projectKinds[p.kind]} · {p.year}
                </span>
              </div>
              <h2 className="t-head proj-title">{p.title}</h2>
              <p className="proj-tagline">{p.tagline}</p>
            </Link>
          </Reveal>
        ))}
      </ul>
    </>
  );
}
