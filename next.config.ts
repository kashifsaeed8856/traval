import type { NextConfig } from "next";

const isIndexableDeployment = process.env.VERCEL_ENV
  ? process.env.VERCEL_ENV === "production"
  : process.env.NODE_ENV === "production" || process.env.NODE_ENV === "development";
const robotsHeader = isIndexableDeployment ? "index, follow" : "noindex, follow";

const nextConfig: NextConfig = {
  images: { remotePatterns: [{ protocol: "https", hostname: "salmansports.com", pathname: "/wp-content/uploads/**" }] },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: robotsHeader }],
      },
    ];
  },
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
