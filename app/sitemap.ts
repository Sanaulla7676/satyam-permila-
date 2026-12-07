import type { MetadataRoute } from "next"
import { occasions } from "@/lib/occasion-data"
import { pricePackages } from "@/lib/pricing"
import { collections } from "@/lib/collections"
import { allDesigns } from "@/lib/catalog"
import { absoluteUrl } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  const staticPaths = [
    { path: "/", priority: 1, changeFrequency: "weekly" as const },
    { path: "/pricing", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/occasions", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/articles", priority: 0.8, changeFrequency: "weekly" as const },
    { path: "/mehndi-guide", priority: 0.85, changeFrequency: "monthly" as const },
    { path: "/faq", priority: 0.75, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "yearly" as const },
    { path: "/designs", priority: 0.75, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.55, changeFrequency: "yearly" as const },
    { path: "/services", priority: 0.65, changeFrequency: "monthly" as const },
    { path: "/gallery", priority: 0.7, changeFrequency: "weekly" as const },
  ]

  const urls = [
    ...staticPaths.map((item) => ({
      url: absoluteUrl(item.path),
      lastModified,
      changeFrequency: item.changeFrequency,
      priority: item.priority,
    })),
    ...occasions.map((occasion) => ({
      url: absoluteUrl(`/occasions/${occasion.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...pricePackages.map((item) => ({
      url: absoluteUrl(`/packages/${item.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...collections.map((collection) => ({
      url: absoluteUrl(`/designs/${collection.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...allDesigns.map((design) => ({
      url: absoluteUrl(`/design/${design.slug}`),
      lastModified,
      changeFrequency: "yearly" as const,
      priority: 0.55,
    })),
  ]

  return Array.from(new Map(urls.map((item) => [item.url, item])).values())
}
