#!/usr/bin/env node
/**
 * Rebuild the responsive variants for every drawing and photograph.
 *
 *   npm run variants
 *
 * `npm run art` and `npm run photo` write variants for the piece they ingest,
 * so this exists for the backfill and for whenever the ladder in
 * scripts/variants.mjs changes. Idempotent: safe to run whenever.
 */

import path from "node:path";
import process from "node:process";
import sharp from "sharp";
import { originalsIn, writeVariants } from "./variants.mjs";

const DIRS = [
  path.join(process.cwd(), "public", "art"),
  path.join(process.cwd(), "public", "photo"),
];

let files = 0;
let written = 0;

for (const dir of DIRS) {
  let originals;
  try {
    originals = await originalsIn(dir);
  } catch {
    console.log(
      `  · ${path.relative(process.cwd(), dir)} — not present, skipped`,
    );
    continue;
  }

  for (const file of originals) {
    const { width } = await sharp(file).metadata();
    if (!width) {
      console.error(`  ✗ could not read ${file}`);
      continue;
    }
    const steps = await writeVariants(file, width);
    files += 1;
    written += steps.length;
    const rel = path.relative(process.cwd(), file);
    console.log(
      steps.length
        ? `  ✓ ${rel}  ${width}px → ${steps.join(", ")}`
        : `  · ${rel}  ${width}px — too small for any step`,
    );
  }
}

console.log(`\n  ${written} variants across ${files} images.\n`);
