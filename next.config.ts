import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "cdn.store-assets.com",
      },
      {
        protocol: "https",
        hostname: "cdn.nona.my",
      },
    ],
  },
};

export default nextConfig;
