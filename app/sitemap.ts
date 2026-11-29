import type { MetadataRoute } from "next";
import { getAllPostMeta } from "@/lib/blog";
import { getStationSlugs } from "@/lib/stations";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    "",
    "/directory",
    "/blog",
    "/tools",
    "/tools/charging-time",
    "/tools/charging-cost",
    "/tools/connectors",
    "/map",
  ];
  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "daily" : "weekly",
    priority: route === "" ? 1 : route === "/directory" ? 0.9 : 0.7,
    alternates: {
      languages: {
        en: `${SITE_URL}${route}`,
        ar: `${SITE_URL}${route}?lang=ar`,
      },
    },
  }));

  for (const slug of getStationSlugs()) {
    entries.push({
      url: `${SITE_URL}/stations/${slug}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: {
        languages: {
          en: `${SITE_URL}/stations/${slug}`,
          ar: `${SITE_URL}/stations/${slug}?lang=ar`,
        },
      },
    });
  }

  for (const post of getAllPostMeta()) {
    entries.push({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.updated ?? post.date),
      changeFrequency: "monthly",
      priority: 0.6,
      alternates: {
        languages: {
          en: `${SITE_URL}/blog/${post.slug}`,
          ar: `${SITE_URL}/blog/${post.slug}?lang=ar`,
        },
      },
    });
  }

  return entries;
}
