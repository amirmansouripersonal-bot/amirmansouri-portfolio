import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return [
    { url: `${base}/fa`, alternates: { languages: { fa: `${base}/fa`, en: `${base}/en` } } },
    { url: `${base}/en`, alternates: { languages: { fa: `${base}/fa`, en: `${base}/en` } } },
  ];
}
