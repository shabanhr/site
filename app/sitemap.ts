import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const date = new Date().toISOString();

  const routes = ["", "/about", "/facts", "/writing"].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: date,
  }));

  return routes;
}
