import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Exclude Supabase functions from Next.js build
  typescript: {
    ignoreBuildErrors: false,
  },
  eslint: {
    dirs: ['src'],
  }
};

export default nextConfig;
