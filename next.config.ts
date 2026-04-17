import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "doting-magpie-716.convex.cloud",
      },
      {
        protocol: "https",
        hostname: "quixotic-spaniel-765.convex.cloud",
      }
    ],
  },
};

export default nextConfig;
