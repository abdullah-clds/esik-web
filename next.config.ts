import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Default allowlist is [75]. The 4K hero needs a higher ceiling for deep
    // scroll-zoom sharpness — see docs/DECISIONS.md (hero image quality ADR).
    qualities: [75, 90, 95],
  },
};

export default nextConfig;
