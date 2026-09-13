import { srcSetFor, type Piece } from "./wall.ts";

export function responsiveImageAttributes(piece: Piece, sizes: string) {
  return { src: piece.src, srcSet: srcSetFor(piece), sizes };
}

export function preloadImage(piece: Piece, sizes: string) {
  const attributes = responsiveImageAttributes(piece, sizes);
  const image = new Image();
  image.sizes = attributes.sizes;
  if (attributes.srcSet) image.srcset = attributes.srcSet;
  image.src = attributes.src;
  return image;
}
