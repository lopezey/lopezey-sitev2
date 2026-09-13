#!/usr/bin/env node

import { cp, mkdir, readdir, rm } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath, pathToFileURL } from "node:url";

export async function syncAgentSkills(sourceRoot, targetRoot) {
  await mkdir(targetRoot, { recursive: true });
  const entries = await readdir(sourceRoot, { withFileTypes: true });

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const source = path.join(sourceRoot, entry.name);
    const sourceFiles = await readdir(source);
    if (!sourceFiles.includes("SKILL.md")) continue;

    const target = path.join(targetRoot, entry.name);
    await rm(target, { recursive: true, force: true });
    await cp(source, target, { recursive: true });
  }
}

const invokedPath = process.argv[1]
  ? pathToFileURL(path.resolve(process.argv[1])).href
  : "";

if (import.meta.url === invokedPath) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
  await syncAgentSkills(
    path.join(root, ".agents", "skills"),
    path.join(root, ".claude", "skills"),
  );
  console.log("Synchronized shared agent skills into .claude/skills.");
}
