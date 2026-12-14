import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // /en was the English page for EU clients; English now lives in the Romania and Spain versions.
  async redirects() {
    return [{ source: "/en", destination: "/romania", permanent: false }];
  },
};

export default nextConfig;
