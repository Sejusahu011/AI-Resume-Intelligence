import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  serverExternalPackages: ["pdf-parse"],
  webpack: (config, { isServer }) => {
    if (!isServer) {
      // Prevent client-side bundle from trying to import node modules
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
        canvas: false,
        encoding: false,
      };
    }
    return config;
  },
};

export default nextConfig;
