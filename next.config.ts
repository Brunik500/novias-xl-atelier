import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // All public routes are generated at build time and served directly by Apache.
  output: "export",
  images: {
    // The default image optimizer requires a Next.js server at request time.
    // Source assets are already production-ready and can be served as files.
    unoptimized: true,
  },
};

export default nextConfig;
