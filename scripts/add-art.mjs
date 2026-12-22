#!/usr/bin/env node
/**
 * Add a drawing to the gallery.
 *
 *   npm run art -- ~/Pictures/new-drawing.png
 *   npm run art -- ~/Pictures/new-drawing.png --id sunset --year 2024
 *   npm run art -- ~/Pictures/new-drawing.png --title "Sunset"
 *
 * Resizes to a 1800px long edge as webp q82, writes public/art/<id>.webp, then
 * inserts the manifest entry into src/content/art.ts with the dimensions
 * already filled in. You supply the medium and the alt text. A new piece also
 * gets a line in the home page log.
 *
 * Re-running with the same id overwrites both the file and the entry, so
 * replacing a piece is safe.
 */

import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import sharp from "sharp";
import { addLogEntry } from "./log-entry.mjs";
import { writeVariants } from "./variants.mjs";
import { slugifyFilename } from "../src/lib/slug.ts";

const MAX_EDGE = 1800;
const QUALITY = 82;
const ART_DIR = path.join(process.cwd(), "public", "art");
const MANIFEST = path.join(process.cwd(), "src", "content", "art.ts");

function fail(message) {
  console.error(`\n  ✗ ${message}\n`);
  process.exit(1);
}

/** `--id foo --year 2024` alongside the positional source path. */
function parseArgs(argv) {
  const positional = [];
  const flags = {};
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg.startsWith("--")) {
      flags[arg.slice(2)] = argv[i + 1];
      i += 1;
    } else {
      positional.push(arg);
    }
  }
  return { source: positional[0], flags };
}

const { source, flags } = parseArgs(process.argv.slice(2));

if (!source) {
  fail(
    'No image given.\n    Usage: npm run art -- <file> [--id slug] [--year 2025] [--title "Name"]',
  );
}

const id = slugifyFilename(flags.id ?? path.basename(source));
if (!id) fail(`Could not derive a usable id from "${source}".`);

const year = Number(flags.year ?? new Date().getFullYear());
if (!Number.isInteger(year)) fail(`"${flags.year}" is not a valid year.`);

const outPath = path.join(ART_DIR, `${id}.webp`);

// --- resize ----------------------------------------------------------------

let info;
try {
  const image = sharp(source);
  const meta = await image.metadata();
  if (!meta.width || !meta.height)
    fail(`Could not read dimensions of ${source}.`);

  const longEdge = Math.max(meta.width, meta.height);

  info = await image
    // withoutEnlargement: pieces already under the cap keep their native size
    // rather than being upscaled into softness.
    .resize({
      width:
        meta.width >= meta.height ? Math.min(longEdge, MAX_EDGE) : undefined,
      height:
        meta.height > meta.width ? Math.min(longEdge, MAX_EDGE) : undefined,
      withoutEnlargement: true,
      fit: "inside",
    })
    .webp({ quality: QUALITY })
    .toFile(outPath);
} catch (error) {
  fail(`Could not process ${source}\n    ${error.message}`);
}

// Narrower copies beside the original, so the wall can offer a real srcSet.
let variants = [];
try {
  variants = await writeVariants(outPath, info.width, QUALITY);
} catch (error) {
  fail(`Could not write responsive variants: ${error.message}`);
}

// --- manifest --------------------------------------------------------------

const entry = `  {
    id: "${id}",
    title: ${JSON.stringify(flags.title ?? "")}, // optional — empty shows "Untitled"
    year: ${year},
    medium: "", // TODO: "Digital" or "Line art"
    src: "/art/${id}.webp",
    alt: "", // TODO: describe the drawing — this is its only description
    width: ${info.width},
    height: ${info.height},
  },
`;

const original = await readFile(MANIFEST, "utf8");
const eol = original.includes("\r\n") ? "\r\n" : "\n";
let manifest = original.replaceAll("\r\n", "\n");

// Replace in place if this id already exists, so a re-run updates rather than
// duplicating. Matches the object literal from `id:` to its closing brace.
const existing = new RegExp(
  `  \\{\\r?\\n    id: "${id}",[\\s\\S]*?\\r?\\n  \\},\\r?\\n`,
);

let action;
if (existing.test(manifest)) {
  manifest = manifest.replace(existing, () => entry);
  action = "Updated";
} else {
  const anchor = "export const drawings: Drawing[] = [\n";
  if (!manifest.includes(anchor)) {
    fail(
      "Could not find the drawings array in src/content/art.ts.\n" +
        "    Add the entry by hand:\n\n" +
        entry,
    );
  }
  // Newest work first.
  manifest = manifest.replace(anchor, () => anchor + entry);
  action = "Added";
}

await writeFile(MANIFEST, manifest.replaceAll("\n", eol), "utf8");

if (action === "Added") {
  await addLogEntry({ wall: "art", ids: [id], title: flags.title });
}

const rel = path.relative(process.cwd(), outPath);
const sizeKb = Math.round(info.size / 1024);

console.log(`
  ✓ ${rel}  ${info.width}×${info.height}  ${sizeKb} KB
  ✓ ${variants.length ? `variants at ${variants.join(", ")}px` : "no variants — already small"}
  ✓ ${action} "${id}" in src/content/art.ts
  ✓ ${action === "Added" ? "logged on the home page" : "already on the wall, so not logged again"}

  Still to fill in, in src/content/art.ts:
    medium  — "Digital" or "Line art"
    alt     — the description a screen reader gets; required
    title   — optional; leave empty to show the piece as "Untitled"

  The entry was placed first. Move it if you want it elsewhere in the run.
`);
