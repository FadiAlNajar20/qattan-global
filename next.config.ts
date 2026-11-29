import type { NextConfig } from "next";

/**
 * Static HTML export for Cloudflare Pages.
 *
 * - `output: "export"` emits a fully static site into `out/`.
 * - `trailingSlash: false` keeps the existing URL shape (`/en/about`), emitted
 *   as `out/en/about.html`, which Cloudflare Pages serves extension-less.
 * - `images.unoptimized` is required: the default Next.js image optimizer
 *   needs a server. Local assets are already pre-compressed WebP files.
 *
 * Locale detection for `/` (formerly `src/proxy.ts`) lives in
 * `functions/_middleware.ts` as a Cloudflare Pages Function.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: false,
  productionBrowserSourceMaps: false,
  images: {
    unoptimized: true,
  },
  experimental: {
    // The root layout is the dynamic `[locale]` segment, so the site-wide 404
    // (`out/404.html`) must be a standalone document: `app/global-not-found.tsx`.
    globalNotFound: true,
  },
};

export default nextConfig;
