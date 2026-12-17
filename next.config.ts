import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        hostname: "storage.shabanhaider.com",
        protocol: "https",
      },
    ],
  },
};

export default nextConfig;
