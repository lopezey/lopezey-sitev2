/**
 * Writes the home page log line for new drawings and photos, so `npm run art`
 * and `npm run photo` keep src/content/log.ts current on their own.
 */

import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const LOG = path.join(process.cwd(), "src", "content", "log.ts");

const WALLS = {
  art: { project: "Drawings", href: "/art/", one: "drawing" },
  photo: { project: "Photos", href: "/photos/", one: "photo" },
};

/** Today where the script runs, as YYYY-MM-DD. */
function today() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/**
 * The log source with a line for the new pieces on top. Several pieces on one
 * day share a line, so a busy day can't push everything else off the page.
 */
export function withLogEntry(source, { wall, ids, title, date = today() }) {
  if (ids.length === 0) return source;

  const { project, href, one } = WALLS[wall];
  const eol = source.includes("\r\n") ? "\r\n" : "\n";
  let text = source.replaceAll("\r\n", "\n");

  const anchor = "export const log: LogEntry[] = [\n";
  if (!text.includes(anchor)) {
    throw new Error("Could not find the log array in src/content/log.ts.");
  }

  const sameDay = new RegExp(
    `  \\{\\n    date: "${date}",\\n    project: "${project}",\\n[\\s\\S]*?\\n  \\},\\n`,
  );
  const several = ids.length > 1 || sameDay.test(text);
  text = text.replace(sameDay, "");

  const name = title?.trim();
  const note = several
    ? `Added new ${one}s.`
    : name
      ? `Added ${name} to the ${one}s.`
      : `Added a new ${one}.`;

  const entry = `  {
    date: "${date}",
    project: "${project}",
    note: ${JSON.stringify(note)},
    href: "${several ? href : `${href}?plate=${ids[0]}`}",
  },
`;

  // A function, so a "$" in a title is never read as a replacement pattern.
  return text.replace(anchor, () => anchor + entry).replaceAll("\n", eol);
}

/** Adds the line to src/content/log.ts. */
export async function addLogEntry(options) {
  const source = await readFile(LOG, "utf8");
  await writeFile(LOG, withLogEntry(source, options), "utf8");
}
