import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    // Static export has no image optimisation server at runtime.
    // Serve images as-is; optimise them at the CDN/hosting layer instead.
    unoptimized: true,
  },
};

export default nextConfig;
