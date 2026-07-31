import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Silence ESLint during production builds (prevents unknown option errors)
  eslint: {
    ignoreDuringBuilds: true,
  },
  /* other config options can be added here */
};

export default nextConfig;
