import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  turbopack: {
    // Pin the workspace root to this project. Without this, Turbopack walks up
    // and infers the root from the stray package.json / pnpm-lock.yaml in
    // ~/Documents, which produces inconsistent module paths in the React Client
    // Manifest ("Could not find the module ... in the React Client Manifest").
    root: __dirname,
  },
};

export default nextConfig;
