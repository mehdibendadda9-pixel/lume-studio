import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://lume-studio-sala-40a1.vercel.app/sitemap.xml",
  };
}