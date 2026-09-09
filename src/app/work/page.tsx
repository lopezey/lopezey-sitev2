import { pageMetadata } from "@/lib/metadata";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { projects } from "@/content/projects";

export const metadata = pageMetadata(
  "Work",
  "Games and sites I've built: Cribbage!, Shapes, Grim Lucius.",
  "/work/",
);

export default function WorkIndex() {
  return (
    <>
      <section className="art-head">
        <div className="wrap">
          <p className="t-mono art-eyebrow">{projects.length} projects</p>
          <h1 className="t-display split split-on">Work</h1>
          <p className="t-prose-lg art-blurb">
            Games built in Godot and shipped as Citradox, plus the occasional
            web project when the problem is type and hierarchy rather than
            netcode.
          </p>
        </div>
      </section>

      <section className="section" aria-label="Projects">
        <div className="wrap">
          <div className="rule-ticked" />
          <ul className="proj-grid">
            {projects.map((p, i) => (
              <Reveal as="li" key={p.slug} variant="image" delay={i * 90}>
                <Link href={`/work/${p.slug}/`} className="proj-card">
                  {p.cover ? (
                    /* A portrait cover is a phone screenshot. Letterboxing it
                       into the same frame as the landscape ones keeps the grid
                       even and reads as "this one is a mobile app". */
                    <div
                      className={`proj-cover${
                        p.cover.width < p.cover.height
                          ? "proj-cover-portrait"
                          : ""
                      }`}
                    >
                      <Image
                        src={p.cover.src}
                        alt={p.cover.alt}
                        width={p.cover.width}
                        height={p.cover.height}
                        sizes="(max-width: 56rem) 92vw, 46vw"
                        loading={i === 0 ? "eager" : "lazy"}
                      />
                    </div>
                  ) : (
                    /* No screenshot yet — set the name instead of faking one. */
                    <div
                      className="proj-cover proj-cover-type"
                      aria-hidden="true"
                    >
                      <span className="t-head split split-on">{p.title}</span>
                    </div>
                  )}
                  <div className="proj-meta">
                    <span className="t-mono proj-status">{p.status}</span>
                    <span className="t-mono proj-year">{p.year}</span>
                  </div>
                  <h2 className="t-head proj-title">{p.title}</h2>
                  <p className="proj-tagline">{p.tagline}</p>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
