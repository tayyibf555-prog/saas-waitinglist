import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the workspace root to this project (a parent lockfile exists in the
  // home directory and would otherwise be inferred as the root).
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;
