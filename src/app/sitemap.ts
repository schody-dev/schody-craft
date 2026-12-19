import type { MetadataRoute } from "next";
const SITE_URL = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "schody-craft-schody.vercel.app"}`;
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/wydarzenia", "/menu", "/rezerwacja", "/kontakt", "/parrot"].map((path) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : path === "/parrot" ? 0.6 : 0.8,
  }));
}
