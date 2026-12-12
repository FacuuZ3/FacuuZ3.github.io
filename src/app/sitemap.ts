import type { MetadataRoute } from "next";
import { profile } from "@/content/site";
import { projects } from "@/content/projects";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = profile.url;
  return [
    { url: `${base}/`, priority: 1 },
    { url: `${base}/sobre-mi/`, priority: 0.8 },
    ...projects.map((p) => ({ url: `${base}/proyectos/${p.slug}/`, priority: 0.7 })),
  ];
}
