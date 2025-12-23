import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://sunilbalami.dev";

  return [
    { url: `${base}/`, lastModified: new Date() },
    { url: `${base}/projects`, lastModified: new Date() },
    { url: `${base}/ai`, lastModified: new Date() },
    { url: `${base}/contact`, lastModified: new Date() },
  ];
}
