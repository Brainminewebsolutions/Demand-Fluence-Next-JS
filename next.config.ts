import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.demandfluence.com",
      },
      {
        protocol: "https",
        hostname: "cdn.trustindex.io",
      },
    ],
  },
};

export default nextConfig;
