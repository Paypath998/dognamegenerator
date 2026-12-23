import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog-posts";
import { trustPageRoutes } from "@/data/trust-pages";
import { TOOL_ROUTES } from "@/lib/tool-routes";

const siteUrl = "https://dognamegenerator.online";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...TOOL_ROUTES.map((tool) => ({
      url: `${siteUrl}${tool.href}`,
      lastModified: "2026-12-23",
      changeFrequency: "monthly" as const,
      priority: tool.href === "/" ? 1 : 0.8,
    })),
    {
      url: `${siteUrl}/blog`,
      lastModified: "2026-12-23",
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
    ...blogPosts.map((post) => ({
      url: `${siteUrl}/blog/${post.slug}`,
      lastModified: post.dateModified ?? "2026-12-14",
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    ...trustPageRoutes.map((page) => ({
      url: `${siteUrl}${page.href}`,
      lastModified: "2026-12-23",
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
    {
      url: `${siteUrl}/sitemap`,
      lastModified: "2026-12-23",
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}
