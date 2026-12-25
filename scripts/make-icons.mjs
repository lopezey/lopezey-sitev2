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

/** How much of a tile the mark spans. See the maskable note in main(). */
const TILE_SCALE = 0.72;

/** The mark alone, on transparency. */
async function mark(svg, size) {
  return sharp(Buffer.from(svg), { density: (72 * size) / 16 })
    .resize(size, size)
    .ensureAlpha()
    .png({ compressionLevel: 9 })
    .toBuffer();
}

/**
 * The mark on paper, for home screens. iOS ignores transparency and composites
 * icons onto black, and Android wants a filled square to crop.
 */
async function tile(svg, size) {
  return sharp({
    create: { width: size, height: size, channels: 4, background: PAPER },
  })
    .composite([{ input: await mark(svg, Math.round(size * TILE_SCALE)) }])
    .png({ compressionLevel: 9 })
    .toBuffer();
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
  const svg = await fs.readFile(SOURCE, "utf8").catch(() => {
    throw new Error(`No source mark at ${path.relative(root, SOURCE)}`);
  });

  console.log("Rastering src/app/icon.svg\n");

  // 180 is the size iOS asks for. It rounds the corners itself.
  await write(
    path.join(root, "src", "app", "apple-icon.png"),
    await tile(svg, 180),
  );

  await write(
    path.join(root, "src", "app", "favicon.ico"),
    ico([
      { size: 16, data: await mark(svg, 16) },
      { size: 32, data: await mark(svg, 32) },
      { size: 48, data: await mark(svg, 48) },
    ]),
  );

  await write(path.join(root, "public", "icon-192.png"), await tile(svg, 192));

  // Also the maskable icon. Android crops those to whatever shape the launcher
  // likes and guarantees only a centred circle of radius 0.4 of the canvas. The
  // mark's outermost ink, the far edge of either ghost, sits 0.538 of its own
  // box from centre, so TILE_SCALE brings it to 0.387 and nothing is cut. That
  // lets the manifest use one file for both purposes.
  await write(path.join(root, "public", "icon-512.png"), await tile(svg, 512));

  console.log("\nDone. src/app/manifest.ts points at the public/ pair.");
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
