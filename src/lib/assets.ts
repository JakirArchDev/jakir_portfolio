const basePath = import.meta.env.BASE_URL.replace(/\/$/, '');

/**
 * Media paths in the content files start at the site root ("/images/…", "/videos/…").
 * This puts the deploy base path in front of them, so they also load when the site is served
 * from a sub-path such as GitHub Pages ("/<repo>/"). Other URLs are returned unchanged.
 */
export function withBase(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  if (basePath && (path === basePath || path.startsWith(`${basePath}/`))) return path;
  return `${basePath}${path}`;
}
