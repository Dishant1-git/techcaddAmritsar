import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Don't advertise the framework in every response header.
  poweredByHeader: false,

  images: {
    // WebP only (the default). AVIF is much more CPU-heavy to encode on the
    // server for a small extra saving, so it stays off.
    formats: ["image/webp"],
    // No source image is wider than ~1.8k px, so the default 2048 and 3840
    // widths would only make the server encode extra copies for nothing.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    // Files in /public rarely change, so keep each optimized copy for 31 days
    // instead of re-encoding it every 4 hours (the default). If you replace an
    // image under the same name, delete .next/cache/images or rename the file.
    minimumCacheTTL: 2678400,
  },
};

export default nextConfig;
