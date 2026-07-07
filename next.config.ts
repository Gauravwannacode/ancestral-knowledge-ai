import type { NextConfig } from "next";

/**
 * Static-export configuration.
 *
 * The whole app must build to a static `out/` folder so it can later be wrapped
 * with Capacitor (iOS/Android) and Tauri (Windows). That means:
 *  - `output: 'export'`   → no server runtime, emit static HTML/JS
 *  - `images.unoptimized`  → the Next image optimizer needs a server; disable it
 *  - `trailingSlash`       → emit `route/index.html`, friendliest for file-based
 *                            serving inside a native shell
 *
 * Consequence: no request-time server components and no Next API routes for core
 * data. All data flows through `src/lib/api.ts` (the single data seam).
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
