export type Theme = "light" | "dark";

export const themeGround = {
  light: "#f4f1ea",
  dark: "#111013",
} as const;

export const themeAccent = {
  light: { red: "#d51a23", blue: "#1b4fe0" },
  dark: { red: "#ff3b45", blue: "#4d7dff" },
} as const;

export const lightGroundRgb = { r: 244, g: 241, b: 234, alpha: 1 } as const;

export function resolveTheme(): Theme {
  const attr = document.documentElement.getAttribute("data-theme");
  if (attr === "light" || attr === "dark") return attr;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function syncMetaThemeColor(theme: Theme) {
  document
    .querySelectorAll('meta[name="theme-color"]')
    .forEach((el) => el.setAttribute("content", themeGround[theme]));
}

export function applyTheme(next: Theme): number {
  const root = document.documentElement;
  root.classList.add("theme-changing");
  root.setAttribute("data-theme", next);
  syncMetaThemeColor(next);
  try {
    localStorage.setItem("theme", next);
  } catch {
    /* Choice won't survive a reload, but this visit is still correct. */
  }
  return window.setTimeout(
    () => root.classList.remove("theme-changing"),
    280,
  );
}
