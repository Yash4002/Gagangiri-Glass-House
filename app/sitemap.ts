import { MetadataRoute } from "next";
import { servicesData } from "@/lib/data/servicesData";
import { projectsData } from "@/lib/data/projectsData";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://gagangiriglasshouse.com";

  const staticPages = [
    "",
    "/about",
    "/services",
    "/projects",
    "/materials",
    "/why-us",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const servicePages = servicesData.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [...staticPages, ...servicePages];
}
