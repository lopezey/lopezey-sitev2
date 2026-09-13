#!/usr/bin/env node
/**
 * Raster the mark for the platforms that will not take an SVG.
 *
 *   npm run icons
 *
 * src/app/icon.svg is the source and stays the icon for anything that can
 * render it. Everything written here exists because some surface refuses to:
 *
 *   src/app/apple-icon.png   iOS home screen, which ignores SVG favicons and
 *                            falls back to a screenshot of the page without it
 *   src/app/favicon.ico      /favicon.ico, still requested by legacy browsers
 *                            and by link-preview scrapers that skip the markup
 *   public/icon-192.png      Android install and the manifest
 *   public/icon-512.png      the same, and doubling as the maskable icon
 *
 * Idempotent: safe to run whenever, and worth running after any edit to
 * icon.svg.
 */

import fs from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import sharp from "sharp";
import { lightGroundRgb } from "../src/lib/theme.ts";

const root = process.cwd();
const SOURCE = path.join(root, "src", "app", "icon.svg");

/** The sheet the mark is printed on. Matches --ground in the light theme. */
const PAPER = lightGroundRgb;

async function square(size) {
  return (
    sharp(SOURCE, { density: 384 })
      .resize(size, size, { fit: "contain", background: PAPER })
      // Flattened because iOS ignores transparency and composites home screen
      // icons onto black, then given an opaque alpha channel straight back:
      // the ICO decoder Next.js reads favicon.ico with rejects any embedded
      // PNG that is not RGBA, and flatten alone leaves three channels.
      .flatten({ background: PAPER })
      .ensureAlpha()
      .png({ compressionLevel: 9 })
      .toBuffer()
  );
}

/**
 * An ICO wrapping PNGs rather than the old bitmap encoding. Every browser
 * still asking for /favicon.ico has understood PNG-in-ICO for well over a
 * decade, and sharp has no .ico encoder to lean on instead.
 */
function ico(images) {
  const HEADER = 6;
  const ENTRY = 16;
  const header = Buffer.alloc(HEADER);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // 1 = icon
  header.writeUInt16LE(images.length, 4);

  let offset = HEADER + ENTRY * images.length;
  const entries = [];
  for (const { size, data } of images) {
    const entry = Buffer.alloc(ENTRY);
    // 0 in a size byte means 256. Nothing here is that big, but the encoding
    // is the encoding.
    entry.writeUInt8(size >= 256 ? 0 : size, 0);
    entry.writeUInt8(size >= 256 ? 0 : size, 1);
    entry.writeUInt8(0, 2); // palette size
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // colour planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(data.length, 8);
    entry.writeUInt32LE(offset, 12);
    entries.push(entry);
    offset += data.length;
  }

  return Buffer.concat([header, ...entries, ...images.map((i) => i.data)]);
}

async function write(file, data) {
  await fs.writeFile(file, data);
  const kb = (data.length / 1024).toFixed(1);
  console.log(`  ${path.relative(root, file)}  ${kb} kB`);
}

async function main() {
  await fs.access(SOURCE).catch(() => {
    throw new Error(`No source mark at ${path.relative(root, SOURCE)}`);
  });

  console.log("Rastering src/app/icon.svg\n");

  // 180 is the size iOS asks for. It squares and rounds the corners itself,
  // and it does not honour transparency, which is why everything above
  // flattens onto the paper colour.
  await write(
    path.join(root, "src", "app", "apple-icon.png"),
    await square(180),
  );

  await write(
    path.join(root, "src", "app", "favicon.ico"),
    ico([
      { size: 16, data: await square(16) },
      { size: 32, data: await square(32) },
      { size: 48, data: await square(48) },
    ]),
  );

  await write(path.join(root, "public", "icon-192.png"), await square(192));

  // Also the maskable icon. Android crops those to whatever shape the launcher
  // likes and guarantees only a centred circle of 80% of the canvas, but the
  // mark needs no inset to clear it: its outermost ink, the far edge of the red
  // circle, sits 23.5 of 64 units from centre, which is 0.367 of the canvas
  // against the 0.4 the crop allows. So the manifest declares this one `any
  // maskable` rather than a second, smaller file being drawn to sit inside a
  // margin it does not need.
  await write(path.join(root, "public", "icon-512.png"), await square(512));

  console.log("\nDone. src/app/manifest.ts points at the public/ pair.");
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
