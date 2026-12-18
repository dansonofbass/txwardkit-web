import type { MetadataRoute } from 'next';
import { docs } from '@/lib/docs';
import { siteUrl } from '@/lib/site';
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl();
  return base
    ? ['', '/playground', ...docs.map((d) => `/docs/${d.slug}`)].map(
        (path) => ({ url: new URL(path, base).href }),
      )
    : [];
}
