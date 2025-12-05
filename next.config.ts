import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // eslint: {
  //   ignoreDuringBuild: true,
  // },
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
