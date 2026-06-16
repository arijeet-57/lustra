import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@lustra/ui", "@lustra/db", "@lustra/config"],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**.r2.cloudflarestorage.com" },
      { protocol: "https", hostname: "lh3.googleusercontent.com" },
    ],
  },
  experimental: {
    serverActions: { allowedOrigins: ["localhost:3000"] },
  },
};

export default nextConfig;
