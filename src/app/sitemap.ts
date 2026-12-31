import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: "", priority: 1 },
    { path: "/features", priority: 0.9 },
    { path: "/school-management-software", priority: 0.9 },
    { path: "/security", priority: 0.8 },
    { path: "/contact", priority: 0.7 },
    { path: "/app", priority: 0.6 },
    { path: "/privacy", priority: 0.3 },
    { path: "/delete-account", priority: 0.2 },
  ];

  return pages.map(({ path, priority }) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority,
  }));
}
