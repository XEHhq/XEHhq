import { org } from "@/config/site";

import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const base = org.siteUrl;

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: base ? `${base}/sitemap.xml` : undefined,
  };
}
