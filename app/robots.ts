import type { MetadataRoute } from "next";
import { siteConfig } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = siteConfig.siteUrl ?? "https://example.com";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    ...(siteConfig.siteUrl ? { sitemap: `${baseUrl}/sitemap.xml` } : {}),
  };
}
