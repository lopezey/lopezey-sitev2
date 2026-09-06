"use client";

import { Wall } from "./Wall";
import { artAxes, caption, drawings } from "@/content/art";

/**
 * Binds the drawings to the shared wall.
 *
 * This wrapper exists because `caption` and the axes' `match` closures are
 * functions, and functions cannot cross the server/client boundary as props.
 * Importing them inside a client component sidesteps that entirely — the
 * server page just renders <ArtWall />.
 */
export function ArtWall() {
  return <Wall pieces={drawings} caption={caption} axes={artAxes} />;
}
