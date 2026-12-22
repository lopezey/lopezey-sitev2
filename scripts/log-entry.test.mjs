import assert from "node:assert/strict";
import test from "node:test";
import { withLogEntry } from "./log-entry.mjs";

const base = `export const log: LogEntry[] = [
  {
    date: "2026-12-20",
    project: "Gear HUD",
    note: "Released it.",
    href: "/work/gear-hud/",
  },
];
`;
const date = "2026-12-22";

test("a new piece goes on top and links to itself", () => {
  const out = withLogEntry(base, { wall: "art", ids: ["sunset"], date });
  assert.ok(out.indexOf("Added a new drawing.") < out.indexOf("Released it."));
  assert.match(out, /href: "\/art\/\?plate=sunset"/);
});

test("a title is used when there is one", () => {
  const out = withLogEntry(base, {
    wall: "photo",
    ids: ["a"],
    title: 'My "$&" photo',
    date,
  });
  assert.ok(out.includes('note: "Added My \\"$&\\" photo to the photos."'));
});

test("several pieces on one day share one line", () => {
  const first = withLogEntry(base, { wall: "art", ids: ["one"], date });
  const out = withLogEntry(first, { wall: "art", ids: ["two"], date });
  assert.equal(out.match(/project: "Drawings"/g).length, 1);
  assert.match(out, /note: "Added new drawings\.",\n    href: "\/art\/"/);
  assert.ok(out.includes("Released it."));
});

test("replacing a piece adds nothing, and line endings are kept", () => {
  assert.equal(withLogEntry(base, { wall: "art", ids: [], date }), base);
  const crlf = base.replaceAll("\n", "\r\n");
  const out = withLogEntry(crlf, { wall: "art", ids: ["one"], date });
  assert.equal(out.replaceAll("\r\n", "").includes("\n"), false);
});
