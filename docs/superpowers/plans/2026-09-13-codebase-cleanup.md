# Codebase Cleanup Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Remove confirmed dead code and redundant tooling, repair the work-card regression, simplify shared contracts, and make one command verify the complete static site.

**Architecture:** Keep the existing App Router and static-export architecture. Consolidate stable cross-runtime configuration in dependency-free modules, isolate wall URL behavior behind pure helpers, and replace Tailwind's unused utility pipeline with a small explicit reset while retaining the existing authored design system.

**Tech Stack:** Next.js 16.3.4, React 19, TypeScript, Node 22, CSS, Sharp, ESLint, Prettier.

**Spec:** The approved code-quality review in the task immediately preceding this plan.

## Global Constraints

- Preserve the user's existing edits in `src/app/photos/page.tsx` and `src/content/site.ts`.
- Preserve static export behavior and Cloudflare Pages deployment.
- Preserve both Codex (`.agents/skills`) and Claude (`.claude/skills`) skill discovery.
- Write regression tests before behavioral fixes.
- Do not change gallery content, artwork, photographs, or project copy except to remove confirmed unused fields/comments.

---

### Task 1: Regression coverage and verification entrypoint

**Files:**

- Create: `src/lib/work-card.test.mjs`
- Modify: `package.json`
- Modify: `.prettierrc`
- Create: `.prettierignore`

**Interfaces:**

- Produces `workCoverClass(cover)` coverage for portrait and landscape covers.
- Produces `npm test`, `npm run typecheck`, `npm run format:check`, and `npm run verify`.

- [x] Add a test that expects `"proj-cover proj-cover-portrait"` for a portrait cover and `"proj-cover"` for a landscape cover.
- [x] Run it and confirm it fails because `workCoverClass` does not exist.
- [x] Add verification scripts and scope Prettier away from generated output and vendored skills.
- [x] Run the existing standalone tests through `npm test`.

### Task 2: Fix work-card class composition and remove dead runtime code

**Files:**

- Create: `src/lib/work-card.ts`
- Modify: `src/app/work/page.tsx`
- Modify: `src/lib/deal.ts`
- Modify: `src/content/site.ts`
- Modify: `src/app/globals.css`
- Delete: `assets/JetBrainsMono-Medium.ttf`
- Modify: `tsconfig.json`

**Interfaces:**

- Produces `workCoverClass(cover: { width: number; height: number }): string`.
- Removes `dealNext`, `site.fullName`, `.wrap-narrow`, `--cyan`, and unused JavaScript typechecking configuration.

- [x] Implement `workCoverClass` minimally and use it on the work index.
- [x] Run the new regression test and confirm it passes.
- [x] Remove confirmed unreferenced code, CSS, configuration, and font asset.
- [x] Run lint and TypeScript checks.

### Task 3: Consolidate image and URL contracts

**Files:**

- Create: `config/image-variants.json`
- Modify: `src/lib/wall.ts`
- Modify: `scripts/variants.mjs`
- Create: `src/lib/wall-url.ts`
- Create: `src/lib/wall-url.test.mjs`
- Modify: `src/components/Wall.tsx`
- Create: `src/lib/preload-image.ts`
- Modify: `src/components/DrawingTeaser.tsx`
- Modify: `src/components/Lightbox.tsx`

**Interfaces:**

- `image-variants.json` contains `widths` and `nearDuplicateRatio`.
- `parseWallUrl(search, axes, pieces)` returns selected option indexes and an open id.
- `buildWallUrl(pathname, selection, plate, axes)` returns a stable relative URL.
- `preloadImage(piece, sizes, decode)` prepares the responsive image and optionally waits for decode.

- [x] Add failing URL-codec tests for valid filters, invalid filters, conflicting plate/filter links, and stable query ordering.
- [x] Add the shared variant configuration and update both consumers.
- [x] Implement and integrate the pure URL codec until its tests pass.
- [x] Consolidate duplicate browser image-preload setup without changing teaser decode gating.
- [x] Run all unit tests.

### Task 4: Remove the unused Tailwind pipeline

**Files:**

- Modify: `src/app/globals.css`
- Modify: `package.json`
- Modify: `package-lock.json`
- Delete: `postcss.config.mjs`
- Modify: `.prettierrc`

**Interfaces:**

- The global stylesheet owns an explicit minimal reset; no Tailwind processing remains.

- [x] Record the base-element behavior currently supplied by Tailwind preflight.
- [x] Replace the Tailwind import and theme bridge with the minimal reset required by existing components.
- [x] Remove Tailwind and its Prettier/PostCSS plugins from dependencies and configuration.
- [x] Build and inspect all primary routes at desktop and mobile widths.

### Task 5: Deduplicate repository tooling and refresh documentation

**Files:**

- Create: `scripts/sync-agent-skills.mjs`
- Modify: `package.json`
- Modify: `.gitignore`
- Delete: duplicated tracked files under `.claude/skills/`
- Modify: `README.md`
- Modify: `docs/design-system.md`
- Modify: `docs/site-checklist.md`
- Delete: `docs/superpowers/plans/2026-09-13-site-motion-system.md`

**Interfaces:**

- `npm run skills:sync` copies canonical `.agents/skills` into the ignored `.claude/skills` path for Claude discovery.

- [x] Add a deterministic sync script and ignore local Claude settings/generated skill copies.
- [x] Remove only byte-identical tracked Claude copies; retain Claude-only skills and launcher configuration.
- [x] Replace boilerplate README content with actual setup, content, preview, verification, and deployment instructions.
- [x] Remove stale design-token/layout references and identify dated audit counts as snapshots.
- [x] Remove the completed execution plan while retaining its concise design specification.

### Task 6: Final verification

**Files:**

- Verify all modified files and generated export output.

**Interfaces:**

- `npm run verify` is the complete quality gate.

- [x] Run `npm run skills:sync` and verify both skill directories contain the shared skills.
- [x] Run `npm run format`, then confirm `npm run format:check` is clean.
- [x] Run `npm run verify` and inspect its complete output.
- [x] Inspect Git status and diff to confirm user content edits were preserved and no generated build output is tracked.
