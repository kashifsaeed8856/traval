const isProductionDeployment = process.env.VERCEL_ENV
  ? process.env.VERCEL_ENV === "production"
  : process.env.NODE_ENV === "production";

export const isIndexableDeployment = isProductionDeployment || process.env.NODE_ENV === "development";
export const canonicalSiteUrl = isProductionDeployment
  ? (process.env.NEXT_PUBLIC_SITE_URL ?? "https://salmansports.com").replace(/\/$/, "")
  : process.env.NODE_ENV === "development"
    ? "http://localhost:3000"
    : "https://salmansports.com";
