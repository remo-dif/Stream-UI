import type { NextConfig } from "next";
import { PHASE_PRODUCTION_SERVER } from "next/constants";

const nextConfig: NextConfig = {
  ...(process.env.PERF_LAB === "1" && process.env.PERF_LAB_SOURCEMAPS === "1"
    ? { productionBrowserSourceMaps: true }
    : {}),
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

export default function config(phase: string) {
  if (phase === PHASE_PRODUCTION_SERVER && process.env.PERF_LAB === "1") {
    const { PERF_LAB_SECRET: secret, PERF_LAB_TOKEN: token } = process.env;
    if (!secret || !token || !/^[a-f0-9]{64}$/.test(secret) ||
        !/^[a-f0-9]{64}$/.test(token) || secret === token) {
      throw new Error("Lab startup requires separate PERF_LAB_SECRET and PERF_LAB_TOKEN values");
    }
  }
  return nextConfig;
}
