import { pageMetadata } from "@/lib/metadata";
import { ArtWall } from "@/components/ArtWall";

export const metadata = pageMetadata(
  "Drawings",
  "Character work and digital painting by Eder.",
  "/art/",
);

export default function ArtPage() {
  return (
    <>
      <section className="art-head">
        <div className="wrap">
          <h1 className="t-display split split-on">Drawings</h1>
          <p className="t-prose-lg art-blurb">
            Character work, studies, and digital painting. I make these mostly
            because I enjoy making them.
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
