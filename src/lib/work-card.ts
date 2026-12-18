export function workCoverClass(cover: { width: number; height: number }) {
  return [
    "proj-cover",
    cover.width <= cover.height ? "proj-cover-portrait" : "",
  ]
    .filter(Boolean)
    .join(" ");
}

export function workCoverLoading(index: number): "eager" | "lazy" {
  return index < 4 ? "eager" : "lazy";
}
