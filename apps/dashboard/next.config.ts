import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@dhaulagiri/core", "@dhaulagiri/tokens"],
};

export default nextConfig;
