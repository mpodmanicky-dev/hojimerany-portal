import { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/constants/site";

export default function robots(): MetadataRoute.Robots {
  const disallowed = ["/api/", "/_next/"];

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: disallowed,
      },
      // Explicitne povolené AI / Agentic Search crawlery (AEO / GEO)
      {
        userAgent: [
          "Google-Extended",
          "OAI-SearchBot",
          "GPTBot",
          "PerplexityBot",
          "ClaudeBot",
          "Applebot-Extended",
        ],
        allow: ["/", "/llms.txt"],
        disallow: disallowed,
      },
    ],
    host: SITE_CONFIG.url,
    sitemap: `${SITE_CONFIG.url}/sitemap.xml`,
  };
}
