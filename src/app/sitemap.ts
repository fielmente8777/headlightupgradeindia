import type { MetadataRoute } from "next";
import { gallery, heroPhoto } from "@/content/photos";
import { siteUrl } from "@/lib/url";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date("2026-12-29"),
      changeFrequency: "monthly",
      priority: 1,
      images: [heroPhoto, ...gallery].map((photo) => `${siteUrl}${photo.src}`),
    },
  ];
}
