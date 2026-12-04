import type { NextConfig } from "next";

// Static export: the whole site is prerendered to `out/` and can be served
// from any static host (GitHub Pages, Netlify, S3, Vercel...).
// NEXT_PUBLIC_BASE_PATH is set by the GitHub Pages workflow when the site is
// served from a sub-path (e.g. /ollessosenergy.com); it is empty on a custom domain.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
