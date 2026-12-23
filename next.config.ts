import type { NextConfig } from "next";

const config: NextConfig = {
  reactStrictMode: true,
  experimental: { turbopackFileSystemCacheForDev: false },
  devIndicators: false,
  images: { unoptimized: true },
};
export default config;
