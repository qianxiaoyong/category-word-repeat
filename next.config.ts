import type { NextConfig } from "next";

const localDevOrigin = process.env.LOCAL_DEV_ORIGIN;

const nextConfig: NextConfig = {
  devIndicators: false,
  allowedDevOrigins: [
    "127.0.0.1",
    "localhost",
    ...(localDevOrigin ? [localDevOrigin] : []),
  ],
  images: {
    unoptimized: process.env.NODE_ENV === "development",
  },
};

export default nextConfig;
