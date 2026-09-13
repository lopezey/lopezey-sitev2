# lopezey.com

Personal portfolio for games, web work, drawings, and photography. It is a
Next.js 16 App Router project exported as static files and deployed to
Cloudflare Pages.

## Local development

Use the Node version in `.nvmrc`, then install and run the development server:

```sh
npm install
npm run dev
```

Open <http://localhost:3000>. Shared agent skills are canonical in
`.agents/skills`; `npm install` copies them into `.claude/skills` for Claude
Code while preserving Claude-only skills.

## Content

Site copy and gallery manifests live in `src/content`. Artwork and photographs
should be added through the ingestion scripts so dimensions and responsive
WebP variants stay synchronized:

```sh
npm run art -- path/to/drawing.png --year 2026
npm run photo -- path/to/photo.CR2
npm run variants
npm run icons
```

The scripts print any descriptions or metadata that still need to be filled
in. Projects and their detail pages are defined in `src/content/projects.ts`.

## Verification

```sh
npm run verify
```

This runs unit tests, ESLint, strict TypeScript checks, formatting checks, the
static build, and exported-site validation. To preview the production export:

```sh
npm run build
npm start
```

## Deployment

Deploy the generated `out/` directory to Cloudflare Pages. The project has no
server runtime, database, API routes, Server Actions, middleware, or ISR.
Cloudflare reads response headers from `public/_headers`.

Design and operational notes live in `docs/design-system.md` and
`docs/site-checklist.md`.
