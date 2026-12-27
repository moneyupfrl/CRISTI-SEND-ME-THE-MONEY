import type { MetadataRoute } from "next";
import { CATEGORY_HUBS } from "@/lib/categories";
import { getAllPosts } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["", "/about", "/privacy-policy"].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route ? "monthly" as const : "weekly" as const,
    priority: route ? 0.5 : 1,
  }));
  const guidesPage = {
    url: `${SITE_URL}/guides`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  };
  const categories = CATEGORY_HUBS.map((hub) => ({
    url: `${SITE_URL}/category/${hub.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));
  const posts = getAllPosts().map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(`${post.date}T12:00:00Z`),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));
  return [...staticPages, guidesPage, ...categories, ...posts];
}
