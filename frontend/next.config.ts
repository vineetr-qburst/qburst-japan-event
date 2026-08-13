import type { NextConfig } from "next";

const strapiUrl = (
  process.env.STRAPI_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:1337"
).replace(/\/$/, "");

const nextConfig: NextConfig = {
  // Static export only for production. `next dev` needs a server so /api
  // can be rewritten to Strapi (avoids browser CORS to a second origin).
  ...(process.env.NODE_ENV === "production" ? { output: "export" as const } : {}),
  allowedDevOrigins: ["*.ngrok-free.app", "*.ngrok.io"],
  async rewrites() {
    return [
      { source: "/api/:path*", destination: `${strapiUrl}/api/:path*` },
      { source: "/uploads/:path*", destination: `${strapiUrl}/uploads/:path*` },
    ];
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
