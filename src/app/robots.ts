import type { MetadataRoute } from "next";
const SITE_URL = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "schody-craft-schody.vercel.app"}`;
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] }, sitemap: `${SITE_URL}/sitemap.xml` };
}
