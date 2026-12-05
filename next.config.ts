import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_PERF_LAB: process.env.PERF_LAB === "1" ? "1" : "0",
  },
  // Proxy API calls to NestJS backend
  async rewrites() {
    return [
      {
        source: "/nest/:path*",
        destination: `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"}/:path*`,
      },
    ];
  },
  experimental: {
    serverActions: {
      allowedOrigins: ["localhost:3001"],
    },
  },
};

export default nextConfig;
