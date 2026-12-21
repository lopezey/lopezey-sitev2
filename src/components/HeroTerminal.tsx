import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { TerminalShell } from "@/components/TerminalShell";
import { drawings } from "@/content/art";
import { log } from "@/content/log";
import { photos } from "@/content/photos";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

/** One shell prompt line. */
function Prompt({ children }: { children?: ReactNode }) {
  return (
    <p className="term-line">
      <span className="term-user">eder@lopezey</span>:~$ {children}
    </p>
  );
}

/** A bio or neofetch link: internal routes use Link, the rest open a tab. */
function TermLink({ href, children }: { href: string; children: ReactNode }) {
  return href.startsWith("http") ? (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  ) : (
    <Link href={href}>{children}</Link>
  );
}

/** The terminal's eight colour blocks, as neofetch prints them: the palette. */
const swatches = [
  "#111013",
  "#d51a23",
  "#ff3b45",
  "#1b4fe0",
  "#4d7dff",
  "#5f5d66",
  "#9b98a3",
  "#f0ede6",
];

/**
 * The home page opens as a terminal: neofetch with the AsaBot plushie as the
 * logo, then the bio as `cat about.txt`. The window stays dark in both
 * themes, the way a terminal does, so its colours are fixed rather than read
 * from the theme tokens.
 */
export function HeroTerminal() {
  return (
    <TerminalShell
      projects={projects.map((p) => ({ slug: p.slug, title: p.title }))}
      drawingsCount={drawings.length}
      photosCount={photos.length}
      logEntries={log.map((l) => ({
        date: l.date,
        project: l.project,
        note: l.note,
      }))}
    >
      <Prompt>neofetch</Prompt>
        <div className="term-fetch">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="term-logo"
            src="/work/asabot-pixel.png"
            alt="The AsaBot plushie as pixel art"
            width={48}
            height={48}
          />
          <dl className="term-info">
            <div className="term-host">
              <span className="term-user">eder</span>@
              <span className="term-user">lopezey</span>
            </div>
            <div className="term-dashes" aria-hidden="true">
              -------------
            </div>
            <div>
              <dt>Engine</dt>
              <dd>Godot 4</dd>
            </div>
            <div>
              <dt>Shell</dt>
              <dd>TypeScript</dd>
            </div>
            <div>
              <dt>Host</dt>
              <dd>
                Unraid, running <TermLink href="/work/asabot/">AsaBot</TermLink>
              </dd>
            </div>
            <div>
              <dt>Games</dt>
              <dd>
                <TermLink href="/work/cribbage/">Cribbage!</TermLink>,{" "}
                <TermLink href="/work/untitled-roguelite/">
                  Untitled Roguelite
                </TermLink>
                , <TermLink href="/work/folly/">Folly</TermLink>
              </dd>
            </div>
            <div>
              <dt>Mods</dt>
              <dd>
                {projects
                  .filter((project) => project.kind === "mod")
                  .map(({ slug, title }, index) => (
                    <Fragment key={slug}>
                      {index > 0 && ", "}
                      <TermLink href={`/work/${slug}/`}>{title}</TermLink>
                    </Fragment>
                  ))}
              </dd>
            </div>
            <div>
              <dt>Web</dt>
              <dd>
                <TermLink href="/work/grim-lucius/">Grim Lucius</TermLink>
              </dd>
            </div>
            <div>
              <dt>Drawings</dt>
              <dd>
                <TermLink href="/art/">{drawings.length}</TermLink>
              </dd>
            </div>
            <div>
              <dt>Photos</dt>
              <dd>
                <TermLink href="/photos/">{photos.length}</TermLink>
              </dd>
            </div>
            <div>
              <dt>Uptime</dt>
              <dd>last update {log[0].date}</dd>
            </div>
            <div className="term-swatches" aria-hidden="true">
              {swatches.map((c) => (
                <span key={c} style={{ background: c }} />
              ))}
            </div>
          </dl>
        </div>

        <Prompt>cat about.txt</Prompt>
        <h1 className="term-name split split-on">{site.headline}</h1>
        <div className="term-bio">
          {site.bio.map((para, i) => (
            <p key={i}>
              {para.map((part, j) =>
                typeof part === "string" ? (
                  part
                ) : "em" in part ? (
                  <em key={j}>{part.em}</em>
                ) : (
                  <TermLink key={j} href={part.href}>
                    {part.text}
                  </TermLink>
                ),
              )}
            </p>
          ))}
        </div>
    </TerminalShell>
  );
}
