import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Tooling checked out alongside the site, not part of it.
    ".agents/**",
    ".claude/**",
  ]),
  // The gallery uses plain <img> on purpose. This site is `output: "export"`
  // with `images.unoptimized`, under which next/image emits no srcSet and
  // strips any that is handed to it — so the rule's advice is backwards here:
  // <img> plus the widths from scripts/variants.mjs is the *lower*-bandwidth
  // option, and the only one where `sizes` does anything at all.
  {
    files: [
      "src/components/Plate.tsx",
      "src/components/Lightbox.tsx",
      "src/app/page.tsx",
    ],
    rules: { "@next/next/no-img-element": "off" },
  },
]);

export default eslintConfig;
