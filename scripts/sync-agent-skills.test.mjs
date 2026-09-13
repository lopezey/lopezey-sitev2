import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

let sync = {};

try {
  sync = await import("./sync-agent-skills.mjs");
} catch {
  // The test intentionally lands before the synchronization script exists.
}

assert.equal(
  typeof sync.syncAgentSkills,
  "function",
  "syncAgentSkills must expose deterministic directory synchronization",
);

const root = await mkdtemp(path.join(tmpdir(), "lopezey-skills-"));
const source = path.join(root, "agents");
const target = path.join(root, "claude");

try {
  await mkdir(path.join(source, "shared"), { recursive: true });
  await mkdir(path.join(target, "shared"), { recursive: true });
  await mkdir(path.join(target, "claude-only"), { recursive: true });
  await writeFile(path.join(source, "shared", "SKILL.md"), "canonical\n");
  await writeFile(path.join(target, "shared", "stale.txt"), "stale\n");
  await writeFile(path.join(target, "claude-only", "SKILL.md"), "keep\n");

  await sync.syncAgentSkills(source, target);

  assert.equal(
    await readFile(path.join(target, "shared", "SKILL.md"), "utf8"),
    "canonical\n",
  );
  await assert.rejects(readFile(path.join(target, "shared", "stale.txt")));
  assert.equal(
    await readFile(path.join(target, "claude-only", "SKILL.md"), "utf8"),
    "keep\n",
    "Claude-only skills must not be removed",
  );
} finally {
  await rm(root, { recursive: true, force: true });
}

console.log("agent skill synchronization: ok");
