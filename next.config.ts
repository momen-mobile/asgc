import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  experimental: {
    // Lets the static 404 carry its own <html lang dir> even though the site
    // uses one root layout per locale.
    globalNotFound: true,
  },
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
