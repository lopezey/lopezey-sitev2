import type { Metadata } from "next";
import Link from "next/link";
import { DrawingTeaser } from "@/components/DrawingTeaser";
import { HeroTerminal } from "@/components/HeroTerminal";
import { Reveal } from "@/components/Reveal";
import { photos } from "@/content/photos";
import { log, type LogEntry } from "@/content/log";
import { projectKinds, projects, type ProjectKind } from "@/content/projects";
import { site } from "@/content/site";
import { formatDate } from "@/lib/date";
import { srcSetFor } from "@/lib/wall";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/** How much the home page shows before the reader asks for more. */
const LOG_SHOWN = 5;
const WORK_SHOWN = 2;

function LogRow({ entry }: { entry: LogEntry }) {
  return (
    <Link href={entry.href} className="log-row">
      <time className="t-mono log-date" dateTime={entry.date}>
        {entry.date.split("-").join(".")}
      </time>
      <span className="t-sub log-project">{entry.project}</span>
      <span className="log-note">{entry.note}</span>
    </Link>
  );
}

export default function Home() {
  const olderLog = log.slice(LOG_SHOWN);

  return (
    <>
      {/* ---- Hero ------------------------------------------------------- */}
      <section className="hero hero-term">
        <div className="wrap">
          <HeroTerminal />
        </div>
      </section>

      {/* ---- Log --------------------------------------------------------
          Dated lines rather than a "Now" card: each entry admits its own
          age, so the section cannot quietly go stale. */}
      <section className="section home-section" aria-labelledby="log-h">
        <div className="wrap">
          <div className="rule-ticked" />
          <div className="band-head">
            <h2 id="log-h" className="t-head split split-on">
              Log
            </h2>
            <p className="t-mono band-meta">
              Updated {formatDate(log[0].date)}
            </p>
          </div>

          <ol className="log-list">
            {log.slice(0, LOG_SHOWN).map((entry, i) => (
              <Reveal
                as="li"
                key={`${entry.date}-${entry.project}`}
                delay={i * 70}
              >
                <LogRow entry={entry} />
              </Reveal>
            ))}
          </ol>

          {olderLog.length > 0 && (
            <details className="log-older">
              <summary className="t-mono">
                <span className="log-more">Show older</span>
                <span className="log-less">Hide older</span>
              </summary>
              <ol className="log-list">
                {olderLog.map((entry) => (
                  <li key={`${entry.date}-${entry.project}`}>
                    <LogRow entry={entry} />
                  </li>
                ))}
              </ol>
            </details>
          )}
        </div>
      </section>

      {/* ---- Work: an index by kind -------------------------------------
          One column per kind of thing, so the range is visible before any
          single project is. The Work page has the covers. */}
      <section className="section home-section" aria-labelledby="work-h">
        <div className="wrap">
          <div className="rule-ticked" />
          <div className="band-head">
            <h2 id="work-h" className="t-head split split-on">
              Work
            </h2>
            <Link href="/work/" className="link t-mono">
              All {projects.length} projects
            </Link>
          </div>

          <div className="index-grid">
            {(Object.keys(projectKinds) as ProjectKind[]).map((kind, col) => {
              const items = projects.filter((p) => p.kind === kind);
              return (
                <Reveal key={kind} delay={col * 80} className="index-col">
                  <h3 className="t-mono index-kind">
                    <Link href={`/work/?kind=${kind}`} className="link">
                      {projectKinds[kind]}
                    </Link>
                    <span className="index-count">{items.length}</span>
                  </h3>
                  <ul className="index-list">
                    {items.slice(0, WORK_SHOWN).map((p) => (
                      <li key={p.slug}>
                        <Link href={`/work/${p.slug}/`} className="index-item">
                          <span className="t-sub index-title">{p.title}</span>
                          <span className="index-short">{p.short}</span>
                          <span className="t-mono index-status">
                            {p.status}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---- Drawings: a generous, scrollable reel ----------------------- */}
      <section className="section home-section" aria-labelledby="art-h">
        <div className="wrap">
          <div className="rule-ticked" />
          <DrawingTeaser />
        </div>
      </section>

      {/* ---- Photographs: a contact sheet -------------------------------
          Deliberately not a second reel. Uniform cropped frames with frame
          numbers borrow the proof-sheet idiom, which suits photographs and
          keeps the two visual sections from reading as the same block twice. */}
      <section className="section home-section" aria-labelledby="photo-h">
        <div className="wrap">
          <div className="rule-ticked" />
          <div className="band-head">
            <h2 id="photo-h" className="t-head split split-on">
              Photographs
            </h2>
            <Link href="/photos/" className="link t-mono">
              All {photos.length} frames
            </Link>
          </div>

          <ul className="sheet">
            {photos.map((p, i) => (
              <Reveal as="li" key={p.id} variant="image" delay={i * 55}>
                {/* The frame number is the proof-sheet idiom and stays visible,
                    but it is a terrible name for a link. The photograph's own
                    description is the accessible name instead. */}
                <Link
                  href={`/photos/?plate=${p.id}`}
                  className="sheet-cell"
                  aria-label={`Frame ${String(i + 1).padStart(2, "0")}: ${p.alt}`}
                >
                  <span className="sheet-frame">
                    {/* The frame is a fixed 3:2 window; the image fills it
                        from CSS rather than through next/image's fill, which
                        buys nothing once optimization is off. */}
                    <img
                      src={p.src}
                      srcSet={srcSetFor(p)}
                      alt=""
                      sizes="(max-width: 48rem) 45vw, 18vw"
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                  <span className="t-mono sheet-index" aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---- About ------------------------------------------------------ */}
      <section
        className="section home-section"
        id="about"
        aria-labelledby="about-h"
      >
        <div className="wrap">
          <div className="rule-ticked" />
          <div className="band-head">
            <h2 id="about-h" className="t-head split split-on">
              About
            </h2>
          </div>

          <div className="about-body">
            {site.about.map((para, i) => (
              <Reveal key={i} delay={i * 80}>
                <p className="t-prose">{para}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
