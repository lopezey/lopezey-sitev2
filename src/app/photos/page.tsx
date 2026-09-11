import { pageMetadata } from "@/lib/metadata";
import { PhotoWall } from "@/components/PhotoWall";
import { photos, photoYear } from "@/content/photos";

export const metadata = pageMetadata(
  "Photographs",
  "Photographs by Eder. Shot on a Canon EOS Rebel T3.",
  "/photos/",
);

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
          <h1 className="t-display t-display-long split split-on">
            Photographs
          </h1>
          <p className="t-prose-lg art-blurb">
            Photos from around home, during the day and after dark. I shoot them on an
            old Canon EOS Rebel T3 and usually leave them pretty close to how they came
            out of the camera.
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
