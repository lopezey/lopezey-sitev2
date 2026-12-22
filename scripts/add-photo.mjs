#!/usr/bin/env node
/**
 * Add a photograph to the gallery.
 *
 *   npm run photo -- F:/DCIM/100CANON/IMG_3980.CR2 --id skyline
 *   npm run photo -- F:/DCIM/100CANON          # batch: every CR2/JPG in a folder
 *
 * Canon raw cannot be decoded by sharp — libvips is not built with support for
 * the old-style JPEG compression CR2 uses, and attempting it throws. Every CR2
 * does, however, embed a full-resolution JPEG rendered by the camera, with the
 * white balance and picture style already applied. That preview is what gets
 * resized here, which is both possible and the better-looking option.
 *
 * EXIF (camera, capture date, exposure, aperture, ISO, focal length) is read
 * from the CR2's own IFD, since the embedded preview carries none. Orientation
 * comes from there too and is applied by rotating — the preview is always
 * stored unrotated, so portrait frames arrive on their side without this.
 *
 * Re-running for the same id overwrites both the image and the manifest entry.
 * New photos also get one line between them in the home page log.
 */

import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import sharp from "sharp";
import { addLogEntry } from "./log-entry.mjs";
import { writeVariants } from "./variants.mjs";
import { slugifyFilename } from "../src/lib/slug.ts";

const MAX_EDGE = 2400;
const QUALITY = 82;
const OUT_DIR = path.join(process.cwd(), "public", "photo");
const MANIFEST = path.join(process.cwd(), "src", "content", "photos.ts");
const RAW_EXT = new Set([".cr2", ".cr3", ".jpg", ".jpeg", ".tif", ".tiff"]);

function fail(message) {
  console.error(`\n  ✗ ${message}\n`);
  process.exit(1);
}

// --- TIFF/EXIF ---------------------------------------------------------------

/**
 * Minimal TIFF IFD reader. A CR2 is a TIFF container, so the same walk finds
 * IFD0 and, through tag 0x8769, the Exif sub-IFD.
 */
function readExif(buf) {
  const little = buf.toString("ascii", 0, 2) === "II";
  const u16 = (o) => (little ? buf.readUInt16LE(o) : buf.readUInt16BE(o));
  const u32 = (o) => (little ? buf.readUInt32LE(o) : buf.readUInt32BE(o));

  const out = {};
  const IFD0 = { 0x010f: "make", 0x0110: "model", 0x0112: "orientation" };
  const EXIF = {
    0x829a: "exposure",
    0x829d: "fNumber",
    0x8827: "iso",
    0x920a: "focalLength",
    0x9003: "taken",
  };

  function walk(offset, tags, depth = 0) {
    if (depth > 2 || offset <= 0 || offset + 2 > buf.length) return;
    const count = u16(offset);
    for (let i = 0; i < count; i += 1) {
      const e = offset + 2 + i * 12;
      if (e + 12 > buf.length) return;
      const tag = u16(e);
      const type = u16(e + 2);
      const n = u32(e + 4);
      const valueOffset = u32(e + 8);

      if (tag === 0x8769) {
        walk(valueOffset, EXIF, depth + 1);
        continue;
      }

      const name = tags[tag];
      if (!name) continue;

      if (type === 2 && valueOffset + n <= buf.length) {
        // ASCII, NUL-terminated.
        out[name] = buf
          .toString("ascii", valueOffset, valueOffset + n - 1)
          .trim();
      } else if (type === 3) {
        out[name] = u16(e + 8);
      } else if (type === 4) {
        out[name] = valueOffset;
      } else if (type === 5 && valueOffset + 8 <= buf.length) {
        const num = u32(valueOffset);
        const den = u32(valueOffset + 4);
        out[name] = den ? num / den : 0;
      }
    }
  }

  walk(u32(4), IFD0);
  return out;
}

/** EXIF orientation → clockwise degrees needed to display the frame upright. */
function rotationFor(orientation) {
  return { 3: 180, 6: 90, 8: 270 }[orientation] ?? 0;
}

function formatExposure(seconds) {
  if (!seconds) return "";
  return seconds < 1
    ? `1/${Math.round(1 / seconds)}s`
    : `${+seconds.toFixed(1)}s`;
}

/**
 * The largest embedded JPEG sharp can actually decode.
 *
 * Scanning for SOI/EOI also turns up the raw sensor stream, which looks like a
 * JPEG but is not decodable — so each candidate is tried, largest first, and
 * the first one that decodes wins. That is the full-resolution preview.
 */
async function extractPreview(buf) {
  const candidates = [];
  for (let i = buf.indexOf("\xff\xd8\xff", 0, "binary"); i >= 0;) {
    const end = buf.indexOf("\xff\xd9", i + 3, "binary");
    if (end > 0) candidates.push({ start: i, end: end + 2, size: end + 2 - i });
    i = buf.indexOf("\xff\xd8\xff", i + 3, "binary");
  }
  candidates.sort((a, b) => b.size - a.size);

  for (const c of candidates) {
    const slice = buf.subarray(c.start, c.end);
    try {
      const meta = await sharp(slice).metadata();
      if (meta.width && meta.height) return { slice, meta };
    } catch {
      // Raw sensor data masquerading as a JPEG. Try the next candidate.
    }
  }
  return null;
}

// --- one file ----------------------------------------------------------------

async function processFile(source, explicitId) {
  const buf = await readFile(source);
  const ext = path.extname(source).toLowerCase();

  let input = buf;
  let exif = {};

  if (ext === ".cr2" || ext === ".cr3" || ext === ".tif" || ext === ".tiff") {
    exif = readExif(buf);
    const preview = await extractPreview(buf);
    if (!preview) {
      throw new Error(
        "No decodable JPEG preview found. Export a JPEG or TIFF from your raw editor and pass that instead.",
      );
    }
    input = preview.slice;
  } else {
    try {
      exif = readExif(buf);
    } catch {
      /* A plain JPEG without a TIFF header. Not fatal — fields stay empty. */
    }
  }

  const id = slugifyFilename(explicitId ?? path.basename(source));
  if (!id) throw new Error(`Could not derive an id from "${source}".`);

  const angle = rotationFor(exif.orientation);
  const outPath = path.join(OUT_DIR, `${id}.webp`);

  const info = await sharp(input)
    .rotate(angle)
    .resize({
      width: MAX_EDGE,
      height: MAX_EDGE,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: QUALITY })
    .toFile(outPath);

  // Narrower copies beside the original, so the wall can offer a real srcSet.
  const variants = await writeVariants(outPath, info.width, QUALITY);

  const taken = (exif.taken ?? "").slice(0, 10).replace(/:/g, "-");
  const camera = [exif.make, exif.model]
    .filter(Boolean)
    .join(" ")
    .replace(/\bCanon Canon\b/, "Canon");

  return {
    id,
    taken: /^\d{4}-\d{2}-\d{2}$/.test(taken) ? taken : "",
    width: info.width,
    height: info.height,
    variants,
    sizeKb: Math.round(info.size / 1024),
    rotated: angle,
    shot: {
      camera,
      exposure: formatExposure(exif.exposure),
      aperture: exif.fNumber ? `f/${+exif.fNumber.toFixed(1)}` : "",
      iso: exif.iso ?? 0,
      focalLength: exif.focalLength ? `${Math.round(exif.focalLength)}mm` : "",
    },
  };
}

function entryFor(p) {
  const todo = (value, hint) =>
    value ? JSON.stringify(value) : `"" /* TODO: ${hint} */`;
  return `  {
    id: ${JSON.stringify(p.id)},
    title: "", // optional — empty shows "Untitled"
    taken: ${todo(p.taken, "capture date, YYYY-MM-DD")},
    src: "/photo/${p.id}.webp",
    alt: "", // TODO: describe the photograph
    width: ${p.width},
    height: ${p.height},
    shot: {
      camera: ${todo(p.shot.camera, "camera body")},
      exposure: ${todo(p.shot.exposure, "shutter speed")},
      aperture: ${todo(p.shot.aperture, "aperture")},
      iso: ${p.shot.iso || 0},
      focalLength: ${todo(p.shot.focalLength, "focal length")},
    },
  },
`;
}

async function upsert(entries) {
  const source = await readFile(MANIFEST, "utf8");
  const eol = source.includes("\r\n") ? "\r\n" : "\n";
  let manifest = source.replaceAll("\r\n", "\n");
  const anchor = "export const photos: Photo[] = [\n";
  if (!manifest.includes(anchor)) {
    fail("Could not find the photos array in src/content/photos.ts.");
  }

  const added = [];
  const updated = [];

  for (const p of entries) {
    const entry = entryFor(p);
    const existing = new RegExp(
      `  \\{\\r?\\n    id: "${p.id}",[\\s\\S]*?\\r?\\n  \\},\\r?\\n`,
    );
    if (existing.test(manifest)) {
      manifest = manifest.replace(existing, entry);
      updated.push(p.id);
    } else {
      manifest = manifest.replace(anchor, anchor + entry);
      added.push(p.id);
    }
  }

  await writeFile(MANIFEST, manifest.replaceAll("\n", eol), "utf8");
  return { added, updated };
}

// --- main --------------------------------------------------------------------

const argv = process.argv.slice(2);
const sources = [];
let explicitId = null;

for (let i = 0; i < argv.length; i += 1) {
  if (argv[i] === "--id") {
    explicitId = argv[i + 1];
    i += 1;
  } else {
    sources.push(argv[i]);
  }
}

if (sources.length === 0) {
  fail(
    "No image given.\n" +
      "    Usage: npm run photo -- <file.CR2> [--id slug]\n" +
      "           npm run photo -- <folder>",
  );
}

// Expand any folder argument into the images it holds.
const files = [];
for (const s of sources) {
  let entries;
  try {
    entries = await readdir(s, { withFileTypes: true });
  } catch {
    files.push(s); // Not a directory: treat as a file.
    continue;
  }
  for (const e of entries) {
    if (e.isFile() && RAW_EXT.has(path.extname(e.name).toLowerCase())) {
      files.push(path.join(s, e.name));
    }
  }
}

if (files.length === 0) fail("No CR2/JPEG/TIFF files found in that path.");
if (files.length > 1 && explicitId) {
  fail("--id names a single photo; drop it when adding more than one.");
}

const results = [];
for (const file of files) {
  try {
    const r = await processFile(file, files.length === 1 ? explicitId : null);
    results.push(r);
    const vars = r.variants.length ? `  +${r.variants.length} variants` : "";
    const rot = r.rotated ? `  rotated ${r.rotated}°` : "";
    console.log(
      `  ✓ ${r.id}  ${r.width}×${r.height}  ${r.sizeKb} KB${vars}${rot}`,
    );
  } catch (error) {
    console.error(`  ✗ ${path.basename(file)}: ${error.message}`);
  }
}

if (results.length === 0) fail("Nothing was processed.");

const { added, updated } = await upsert(results);
await addLogEntry({ wall: "photo", ids: added });

console.log(`
  ${added.length} added, ${updated.length} updated in src/content/photos.ts
  ${added.length ? "Logged on the home page" : "Nothing new to log"}

  Still to fill in:
    alt     — describe each photograph; required
    title   — optional; leave empty to show as "Untitled"

  Anything the camera did not record is marked TODO in the entry.
`);
