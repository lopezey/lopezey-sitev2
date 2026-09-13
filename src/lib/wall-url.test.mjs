import assert from "node:assert/strict";

let wallUrl = {};

try {
  wallUrl = await import("./wall-url.ts");
} catch {
  // The regression test intentionally lands before the URL codec exists.
}

const pieces = [
  { id: "a", year: 2025, medium: "Digital" },
  { id: "b", year: 2026, medium: "Line art" },
];
const axes = [
  {
    legend: "Year",
    key: "year",
    options: [
      { label: "2026", slug: "2026", match: (piece) => piece.year === 2026 },
      { label: "2025", slug: "2025", match: (piece) => piece.year === 2025 },
    ],
  },
  {
    legend: "Medium",
    key: "medium",
    options: [
      {
        label: "Digital",
        slug: "digital",
        match: (piece) => piece.medium === "Digital",
      },
      {
        label: "Line art",
        slug: "line-art",
        match: (piece) => piece.medium === "Line art",
      },
    ],
  },
];

assert.equal(
  typeof wallUrl.parseWallUrl,
  "function",
  "parseWallUrl must expose URL-to-wall-state behavior",
);
assert.equal(
  typeof wallUrl.buildWallUrl,
  "function",
  "buildWallUrl must expose wall-state-to-URL behavior",
);

assert.deepEqual(wallUrl.parseWallUrl("?year=2025", axes, pieces), {
  selected: [1, null],
  openId: null,
});
assert.deepEqual(wallUrl.parseWallUrl("?year=nope", axes, pieces), {
  selected: [null, null],
  openId: null,
});
assert.deepEqual(
  wallUrl.parseWallUrl("?year=2025&plate=b", axes, pieces),
  { selected: [null, null], openId: "b" },
  "a valid linked plate must win over filters that would hide it",
);
assert.equal(
  wallUrl.buildWallUrl("/art/", [1, 1], "b", axes),
  "/art/?year=2025&medium=line-art&plate=b",
  "wall URLs must retain stable axis order",
);

console.log("wall URL codec: ok");
