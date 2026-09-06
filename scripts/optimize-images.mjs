/**
 * One-off image optimizer. Run with:
 *   node scripts/optimize-images.mjs <source-file> <output-name> [max-long-edge]
 *
 * Writes public/art/<output-name>.webp at quality 82, resized so the long edge
 * is at most 1800px. Never upscales: a source already smaller than the cap is
 * re-encoded at its native size.
 *
 * After running, add or update the matching entry in src/content/art.ts with
 * the width and height this prints, or images will shift as they load.
 */
import sharp from "sharp";
import fs from "node:fs";

const [src, name, maxArg] = process.argv.slice(2);
if (!src || !name) {
  console.error(
    "usage: node scripts/optimize-images.mjs <source> <name> [max]",
  );
  process.exit(1);
}
const MAX = Number(maxArg) || 1800;

const meta = await sharp(src).metadata();
const pipeline = sharp(src);
if (Math.max(meta.width, meta.height) > MAX) {
  pipeline.resize({
    width: meta.width >= meta.height ? MAX : undefined,
    height: meta.height > meta.width ? MAX : undefined,
    withoutEnlargement: true,
  });
}
const out = `./public/art/${name}.webp`;
const info = await pipeline.webp({ quality: 82, effort: 5 }).toFile(out);
console.log(
  `${out}\n  ${meta.width}x${meta.height} ${Math.round(fs.statSync(src).size / 1024)}KB` +
    ` -> ${info.width}x${info.height} ${Math.round(info.size / 1024)}KB`,
);
console.log(`\n  width: ${info.width},\n  height: ${info.height},`);
