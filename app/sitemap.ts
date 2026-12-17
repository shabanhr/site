import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config";
import { getWritings } from "@/content/writing/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const date = new Date().toISOString();

  const routes = ["", "/about", "/facts", "/writing"].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: date,
  }));

  const entries = getWritings().map((writing) => ({
    url: `${SITE_URL}/writing/${writing.slug}`,
    lastModified: writing.date,
  }));

  return [...routes, ...entries];
}
