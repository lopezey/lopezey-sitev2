"use client";

import { Wall } from "./Wall";
import { photoAxes, photoCaption, photos } from "@/content/photos";

/** Binds the photographs to the shared wall. See ArtWall for why this exists. */
export function PhotoWall() {
  return (
    <Wall
      pieces={photos}
      caption={photoCaption}
      axes={photoAxes}
      kind="photo"
      noun={{ one: "photograph", many: "photographs" }}
    />
  );
}
