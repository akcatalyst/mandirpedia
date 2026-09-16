import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    // Rails runs on :3000, Next.js on :3001
    // Frontend calls /api/rails/* → Rails http://localhost:3000/api/*
    return [
      {
        source: "/api/rails/:path*",
        destination: "http://localhost:3000/api/:path*",
      },
    ];
  },
};

export default nextConfig;
