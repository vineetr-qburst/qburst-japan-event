/**
 * In `next dev`, call same-origin `/api/...` and let next.config rewrites
 * proxy to Strapi. In production static export there is no proxy — use the
 * public Strapi URL.
 */
export const API_BASE =
  process.env.NODE_ENV === "development"
    ? ""
    : (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/$/, "");
