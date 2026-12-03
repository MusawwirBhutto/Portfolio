import type { NextConfig } from "next";

const basePath = process.env.NODE_ENV === "production" ? "/Portfolio" : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath || undefined,
  allowedDevOrigins: ["10.147.18.89"],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
