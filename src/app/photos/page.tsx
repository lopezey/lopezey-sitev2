import type { Metadata } from "next";
import { PhotoWall } from "@/components/PhotoWall";
import { photos, photoYear } from "@/content/photos";

export const metadata: Metadata = {
  title: "Photographs",
  description: "Photographs by Eder. Shot on a Canon EOS Rebel T3.",
  alternates: { canonical: "/photos/" },
};

export default function PhotosPage() {
  const years = [...new Set(photos.map(photoYear))].sort((a, b) => a - b);
  const span =
    years.length > 1 ? `${years[0]}–${years[years.length - 1]}` : `${years[0]}`;

  return (
    <>
      <section className="art-head">
        <div className="wrap">
          <p className="t-mono art-eyebrow">
            {photos.length} photographs · {span}
          </p>
          <h1 className="t-display t-display-long split split-on">Photographs</h1>
          <p className="t-prose-lg art-blurb">
            Daylight and after dark, all of it close to home. Shot on a Canon
            EOS Rebel T3 and left more or less as the camera saw it.
          </p>
        </div>
      </section>

      <section className="section art-body" aria-label="Photographs">
        <div className="wrap">
          <div className="rule-ticked" />
          <PhotoWall />
        </div>
      </section>
    </>
  );
}
