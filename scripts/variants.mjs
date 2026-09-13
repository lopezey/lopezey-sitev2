/**
 * Responsive width variants for wall images.
 *
 * The site is a static export with next/image optimization off, so nothing
 * resizes at request time. Every width a browser might want has to exist as a
 * file, and it is cheapest to write them here, where sharp is already open.
 *
 * The ladder and the naming rule are mirrored in `src/lib/wall.ts`
 * (WIDTH_LADDER / variantSrc). Change one and change the other — the manifests
 * record nothing about variants, so the two sides agreeing is the contract.
 */

import { readdir, unlink } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import imageVariants from "../config/image-variants.json" with { type: "json" };

export const WIDTH_LADDER = imageVariants.widths;

/** Matches `name-640.webp` so a variant is never mistaken for an original. */
export const VARIANT_RE = /-(\d+)\.webp$/;

/**
 * Writes every ladder step narrower than the source, beside it.
 *
 * Steps within 15% of the original are skipped: a near-duplicate file costs a
 * download decision and saves nothing. Returns the widths actually written.
 */
export async function writeVariants(sourcePath, width, quality = 82) {
  const dir = path.dirname(sourcePath);
  const base = path.basename(sourcePath, ".webp");
  const steps = WIDTH_LADDER.filter(
    (candidate) => candidate < width * imageVariants.nearDuplicateRatio,
  );

  for (const w of steps) {
    await sharp(sourcePath)
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality })
      .toFile(path.join(dir, `${base}-${w}.webp`));
  }

  // A re-run at a smaller size can strand variants wider than the new original.
  const stale = WIDTH_LADDER.filter((w) => !steps.includes(w));
  for (const w of stale) {
    await unlink(path.join(dir, `${base}-${w}.webp`)).catch(() => {});
  }

  return steps;
}

/** Every original .webp in a directory — variants themselves are skipped. */
export async function originalsIn(dir) {
  const names = await readdir(dir);
  return names
    .filter((n) => n.endsWith(".webp") && !VARIANT_RE.test(n))
    .map((n) => path.join(dir, n));
}
