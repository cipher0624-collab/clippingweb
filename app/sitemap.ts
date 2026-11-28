import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://clippingrewards.in';

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
    },
    {
      url: baseUrl + "/book",
      lastModified: new Date(),
    },
    {
      url: baseUrl + "/privacy",
      lastModified: new Date(),
    },
    {
      url: baseUrl + "/terms",
      lastModified: new Date(),
    },
    { url: baseUrl + '/contact', lastModified: new Date() },
    { url: baseUrl + '/refunds', lastModified: new Date() },
    { url: baseUrl + '/content-authorization', lastModified: new Date() },
    { url: baseUrl + '/results-disclaimer', lastModified: new Date() },
  ];
}
