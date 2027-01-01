import type { MetadataRoute } from "next";
import { canonicalSiteUrl, isIndexableDeployment } from "@/lib/site-seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: isIndexableDeployment ? `${canonicalSiteUrl}/sitemap.xml` : undefined,
  };
}
