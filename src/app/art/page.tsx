import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { drawings } from "@/content/art";

export const metadata: Metadata = {
  title: "Drawings",
  description: "Digital paintings and character art by Eder.",
};

export default function ArtPage() {
  return (
    // The gallery surface. Same type, same accent, warmer and lower contrast
    // than the rest of the site so the work carries the colour instead of
    // competing with the ground.
    <div
      data-surface="gallery"
      className="bg-base text-ink flex min-h-dvh flex-1 flex-col"
    >
      <Nav />

      <main id="main" className="flex-1">
        <div className="mx-auto max-w-[1180px] px-5 py-20 sm:px-8 sm:py-28">
          <h1 className="text-5xl leading-[0.98] font-medium tracking-tighter sm:text-7xl">
            Drawings
          </h1>
          <p className="text-muted mt-6 max-w-[46ch] text-lg leading-relaxed">
            Character work and digital painting. This is the part of my week
            that has no build step.
          </p>

          <div className="mt-16">
            <Gallery drawings={drawings} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
