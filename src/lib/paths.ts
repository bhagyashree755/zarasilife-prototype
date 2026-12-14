/** Public asset URL that respects the GitHub Pages base path. */
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL;
  return `${base}${path.replace(/^\//, "")}`;
}

/** Router basename without a trailing slash. `/` in a root deploy. */
export function routerBasename(): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return base || "/";
}
