import type { MetadataRoute } from "next";

import { dresses } from "@/lib/data/dresses";

export const dynamic = "force-static";

function getSiteUrl() {
  return (
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000")
  ).replace(/\/$/, "");
}

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const publicRoutes = [
    { path: "", changeFrequency: "weekly" as const, priority: 1 },
    { path: "/coleccion", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/nuestra-historia", changeFrequency: "monthly" as const, priority: 0.6 },
    { path: "/disenos-personalizados", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/agenda-tu-experiencia", changeFrequency: "monthly" as const, priority: 0.8 },
    { path: "/cita-online", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/politicas-para-novias", changeFrequency: "monthly" as const, priority: 0.5 },
  ];

  return [
    ...publicRoutes.map(({ path, changeFrequency, priority }) => ({
      url: `${siteUrl}${path}`,
      changeFrequency,
      priority,
    })),
    ...dresses.map((dress) => ({
      url: `${siteUrl}/vestidos/${dress.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
      images: [`${siteUrl}${dress.heroImage.src}`],
    })),
  ];
}
