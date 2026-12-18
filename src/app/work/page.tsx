import { pageMetadata } from "@/lib/metadata";
import { WorkGrid } from "@/components/WorkGrid";
import { projects } from "@/content/projects";

export const metadata = pageMetadata(
  "Work",
  "Games, a Discord bot, game mods and websites I've made.",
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
            Games I&apos;ve made in Godot (released under Citradox), a Discord
            bot, some mods, and the occasional website.
          </p>
        </div>
      </section>

      <section className="section" aria-label="Projects">
        <div className="wrap">
          <div className="rule-ticked" />
          <WorkGrid />
        </div>
      </section>
    </>
  );
}
