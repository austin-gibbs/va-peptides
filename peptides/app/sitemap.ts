import type { MetadataRoute } from "next";
import { getContentSlugs } from "@/lib/content/mdx";
import { getPeptideSlugs } from "@/lib/content/peptides";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "https://peptides.vahealthandwellness.com";
  const [peptides, categories, stacks] = await Promise.all([
    getPeptideSlugs(),
    getContentSlugs("categories"),
    getContentSlugs("stacks"),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${appUrl}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${appUrl}/peptides`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${appUrl}/how-it-works`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${appUrl}/faq`,
      changeFrequency: "monthly",
      priority: 0.6,
    },
  ];

  const peptideRoutes = peptides.map((slug) => ({
    url: `${appUrl}/peptides/${slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const categoryRoutes = categories.map((slug) => ({
    url: `${appUrl}/categories/${slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const stackRoutes = stacks.map((slug) => ({
    url: `${appUrl}/stacks/${slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...peptideRoutes, ...categoryRoutes, ...stackRoutes];
}
