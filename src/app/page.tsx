import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { caption, drawings } from "@/content/art";
import { photos } from "@/content/photos";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import { formatDate } from "@/lib/date";

/** A short, deliberately uneven pull from the gallery for the teaser strip. */
const teaser = ["red-glove", "offset", "hillside", "witch-cat"]
  .map((id) => drawings.find((d) => d.id === id))
  .filter((d): d is NonNullable<typeof d> => Boolean(d));

export default function Home() {
  return (
    <>
      {/* ---- Hero ------------------------------------------------------- */}
      <section className="hero">
        <div className="wrap">
          <p className="t-mono hero-eyebrow">{site.eyebrow}</p>

          <h1 className="t-display t-display-long hero-title">
            {site.headline.map((line, i) => (
              <Reveal key={line} delay={i * 90} className="hero-line">
                {line}
              </Reveal>
            ))}
          </h1>

          <Reveal delay={320}>
            <p className="t-prose-lg hero-intro">{site.intro}</p>
          </Reveal>

          {/* One button per room, in the order the page presents them. Work
              leads: it is what someone deciding whether to hire me came for. */}
          <Reveal delay={420}>
            <div className="hero-actions">
              <Link href="/work/" className="btn btn-solid t-mono">
                Work
              </Link>
              <Link href="/art/" className="btn t-mono">
                Drawings
              </Link>
              <Link href="/photos/" className="btn t-mono">
                Photographs
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---- Now -------------------------------------------------------- */}
      <section className="section" aria-labelledby="now-h">
        <div className="wrap">
          <div className="rule-ticked" />
          <div className="band-head">
            <h2 id="now-h" className="t-head split split-on">
              Now
            </h2>
            <p className="t-mono band-meta">
              As of {formatDate(site.now.updated)}
            </p>
          </div>

          <ul className="now-grid">
            {site.now.items.map((item, i) => (
              <Reveal as="li" key={item.title} delay={i * 80}>
                <Link href={item.href} className="now-card">
                  <span className="t-mono now-label">{item.label}</span>
                  <span className="t-sub now-title">{item.title}</span>
                  <span className="now-note">{item.note}</span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---- Work ------------------------------------------------------- */}
      <section className="section" aria-labelledby="work-h">
        <div className="wrap">
          <div className="rule-ticked" />
          <div className="band-head">
            <h2 id="work-h" className="t-head split split-on">
              Work
            </h2>
            <Link href="/work/" className="link t-mono">
              All projects
            </Link>
          </div>

          <ul className="work-list">
            {projects.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={i * 70}>
                <Link href={`/work/${p.slug}/`} className="work-row">
                  <span className="t-mono work-year">{p.year}</span>
                  <span className="t-head work-title">{p.title}</span>
                  <span className="work-tagline">{p.tagline}</span>
                  <span className="t-mono work-status">{p.status}</span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---- Drawings: a generous, scrollable reel ----------------------- */}
      <section className="section" aria-labelledby="art-h">
        <div className="wrap">
          <div className="rule-ticked" />
          <div className="band-head">
            <h2 id="art-h" className="t-head split split-on">
              Drawings
            </h2>
            <Link href="/art/" className="link t-mono">
              All {drawings.length} pieces
            </Link>
          </div>

          <ul className="teaser-strip">
            {teaser.map((d, i) => (
              <Reveal as="li" key={d.id} variant="image" delay={i * 90}>
                <Link href="/art/" className="teaser-plate">
                  <Image
                    src={d.src}
                    alt={d.alt}
                    width={d.width}
                    height={d.height}
                    sizes="(max-width: 700px) 72vw, 24vw"
                  />
                  <span className="t-mono plate-caption">{caption(d)}</span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---- Photographs: a contact sheet -------------------------------
          Deliberately not a second reel. Uniform cropped frames with frame
          numbers borrow the proof-sheet idiom, which suits photographs and
          keeps the two visual sections from reading as the same block twice. */}
      <section className="section" aria-labelledby="photo-h">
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
                <Link href="/photos/" className="sheet-cell">
                  <span className="sheet-frame">
                    <Image
                      src={p.src}
                      alt={p.alt}
                      fill
                      sizes="(max-width: 48rem) 45vw, 18vw"
                      style={{ objectFit: "cover" }}
                    />
                  </span>
                  <span className="t-mono sheet-index">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ---- About ------------------------------------------------------ */}
      <section className="section" id="about" aria-labelledby="about-h">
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
