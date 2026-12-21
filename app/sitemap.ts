import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{
    url: "https://lume-studio-sala-40a1.vercel.app/",
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 1,
  }];
}