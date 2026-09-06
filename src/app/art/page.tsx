import type { Metadata } from "next";
import { ArtWall } from "@/components/ArtWall";
import { drawings } from "@/content/art";

export const metadata: Metadata = {
  title: "Drawings",
  description: "Character work and digital painting by Eder.",
  alternates: { canonical: "/art/" },
};

export default function ArtPage() {
  return (
    <>
      <section className="art-head">
        <div className="wrap">
          <p className="t-mono art-eyebrow">
            {drawings.length} pieces · 2024&ndash;2025
          </p>
          <h1 className="t-display split split-on">Drawings</h1>
          <p className="t-prose-lg art-blurb">
            Character work and digital painting. The only thing I make with no
            build step, no bug tracker, and nobody to ship it to.
          </p>
        </div>
      </section>

      <section className="section art-body" aria-label="Gallery">
        <div className="wrap">
          <div className="rule-ticked" />
          <ArtWall />
        </div>
      </section>
    </>
  );
}
