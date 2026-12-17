import type { MetadataRoute } from "next";
import { SITE_URL } from "@/config";
import { getWritings } from "@/content/writing/posts";

export default function sitemap(): MetadataRoute.Sitemap {
  const date = new Date().toISOString();

  const routes = ["", "/about", "/facts", "/writing"].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: date,
  }));

  const writings = getWritings().map((writingSlug) => ({
    url: `${SITE_URL}/writing/${writingSlug.slug}`,
    lastModified: writingSlug.date,
  }));

  return [...routes, ...writings];
}
