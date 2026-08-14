import type { NextConfig } from "next";

const strapiUrl = (
  process.env.STRAPI_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:1337"
).replace(/\/$/, "");

/**
 * Build mode for production:
 * - `export` (default in production) → static SSG (`out/`), no Node server
 * - `app` → `next start` Node server (rewrites to Strapi work)
 * - `standalone` → Docker-friendly Node server (`.next/standalone`)
 *
 * Dev (`next dev`) never sets output so the local server + rewrites work.
 */
const nextOutput =
  process.env.NEXT_OUTPUT ??
  (process.env.NODE_ENV === "production" ? "export" : undefined);

const isStaticExport = nextOutput === "export";

const nextConfig: NextConfig = {
  ...(nextOutput === "export" ? { output: "export" as const } : {}),
  ...(nextOutput === "standalone" ? { output: "standalone" as const } : {}),
  allowedDevOrigins: ["*.ngrok-free.app", "*.ngrok.io"],
  // Rewrites are not supported with `output: "export"` — SSG browsers call
  // NEXT_PUBLIC_API_URL directly. App/standalone keep the /api proxy.
  ...(!isStaticExport
    ? {
        async rewrites() {
          return [
            { source: "/api/:path*", destination: `${strapiUrl}/api/:path*` },
            {
              source: "/uploads/:path*",
              destination: `${strapiUrl}/uploads/:path*`,
            },
          ];
        },
      }
    : {}),
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
