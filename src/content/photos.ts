import { axisFrom } from "@/lib/wall";

/**
 * A photograph.
 *
 * `shot` is read straight off the CR2 by `npm run photo`, so it is the
 * camera's record rather than anything typed by hand. `title` is optional, the
 * same as for drawings — name what deserves a name.
 */
export type Photo = {
  id: string;
  /** Omit or leave empty to show the photo as "Untitled". */
  title?: string;
  /** ISO date of capture, from EXIF. */
  taken: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  shot: {
    camera: string;
    /** Pre-formatted, e.g. "1/13s" — EXIF stores an awkward rational. */
    exposure: string;
    aperture: string;
    iso: number;
    focalLength: string;
  };
};

/**
 * Files live in public/photo/ as webp, resized to a 2400px long edge at
 * quality 82 — larger than the drawings because photographs carry detail that
 * rewards it. Add work with `npm run photo -- <file.CR2>` (a folder works too).
 *
 * Shot on a Canon EOS Rebel T3. The CR2s hold a full-resolution
 * camera-rendered JPEG preview, which is what gets resized; sharp cannot
 * decode Canon raw directly.
 */
export const photos: Photo[] = [
  {
    id: "zinnias",
    title: "Flowers", // optional — empty shows "Untitled"
    taken: "2025-08-27",
    src: "/photo/zinnias.webp",
    alt: "A stepping-stone path running between dense beds of red, orange and white zinnias, with trees and bright overcast sky above.",
    width: 1600,
    height: 2400,
    shot: {
      camera: "Canon EOS REBEL T3",
      exposure: "1/160s",
      aperture: "f/8",
      iso: 100,
      focalLength: "18mm",
    },
  },
  {
    id: "nest",
    title: "Nest", // optional — empty shows "Untitled"
    taken: "2025-08-27",
    src: "/photo/nest.webp",
    alt: "Two swallow chicks looking out from a mud nest wedged where the plywood and beams of a barn roof meet.",
    width: 2400,
    height: 1600,
    shot: {
      camera: "Canon EOS REBEL T3",
      exposure: "1/100s",
      aperture: "f/5.6",
      iso: 320,
      focalLength: "55mm",
    },
  },
  {
    id: "bridge",
    title: "Bridge", // optional — empty shows "Untitled"
    taken: "2025-08-26",
    src: "/photo/bridge.webp",
    alt: "Looking up the tower of a lit pedestrian suspension bridge at night, its cables fanning out in magenta and orange, a second tower glowing blue-green beyond.",
    width: 1600,
    height: 2400,
    shot: {
      camera: "Canon EOS REBEL T3",
      exposure: "1/13s",
      aperture: "f/3.5",
      iso: 3200,
      focalLength: "18mm",
    },
  },
  {
    id: "park-path",
    title: "", // optional — empty shows "Untitled"
    taken: "2025-08-26",
    src: "/photo/park-path.webp",
    alt: "A pale concrete path curving between planted beds and young trees in a park at night, lamplight catching the leaves overhead.",
    width: 2400,
    height: 1600,
    shot: {
      camera: "Canon EOS REBEL T3",
      exposure: "1/8s",
      aperture: "f/3.5",
      iso: 3200,
      focalLength: "18mm",
    },
  },
  {
    id: "riverfront",
    title: "", // optional — empty shows "Untitled"
    taken: "2025-08-26",
    src: "/photo/riverfront.webp",
    alt: "A tree-lined promenade at night, thrown out of focus, receding toward a brightly lit skyscraper with street lamps trailing away on either side.",
    width: 2400,
    height: 1600,
    shot: {
      camera: "Canon EOS REBEL T3",
      exposure: "1/13s",
      aperture: "f/4.5",
      iso: 3200,
      focalLength: "33mm",
    },
  },
  {
    id: "alley",
    title: "", // optional — empty shows "Untitled"
    taken: "2025-08-26",
    src: "/photo/alley.webp",
    alt: "A person in a khaki jacket standing lit by flash in a narrow brick alley at night, a graffitied dumpster to one side and lit storefronts far behind.",
    width: 2400,
    height: 1600,
    shot: {
      camera: "Canon EOS REBEL T3",
      exposure: "1/10s",
      aperture: "f/3.5",
      iso: 3200,
      focalLength: "18mm",
    },
  },
  {
    id: "skyline",
    title: "", // optional — empty shows "Untitled"
    taken: "2025-08-24",
    src: "/photo/skyline.webp",
    alt: "The Omaha skyline seen from a distance across low green riverbank, a construction crane beside a half-built tower under flat summer cloud.",
    width: 2400,
    height: 1600,
    shot: {
      camera: "Canon EOS REBEL T3",
      exposure: "1/800s",
      aperture: "f/9",
      iso: 100,
      focalLength: "163mm",
    },
  },
];

/** "Untitled — 1/13s · f/3.5 · ISO 3200 · 18mm" */
export function photoCaption(p: Photo): string {
  const name = p.title?.trim() || "Untitled";
  const { exposure, aperture, iso, focalLength } = p.shot;
  return `${name} — ${exposure} · ${aperture} · ISO ${iso} · ${focalLength}`;
}

/** Year of capture, for the filter chips and the page eyebrow. */
export function photoYear(p: Photo): number {
  return Number(p.taken.slice(0, 4));
}

/**
 * Only appears once there are photographs from more than one year — a filter
 * with a single option is noise.
 */
export const photoAxes = [
  axisFrom<Photo, number>("Year", photos, photoYear, (a, b) => b - a),
].filter((axis) => axis !== null);
