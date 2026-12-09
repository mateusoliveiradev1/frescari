// Signed-in and sign-in areas are tools, not pages to browse from: no
// footer there. Every other route (home, catalog, storefronts, audience
// pages, tools, legal pages, 404) gets the site footer.
const APP_AREA_PREFIXES = [
  "/admin",
  "/auth",
  "/conta",
  "/dashboard",
  "/onboarding",
  "/sucesso",
];

export function isFooterVisible(pathname: string): boolean {
  return !APP_AREA_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}
