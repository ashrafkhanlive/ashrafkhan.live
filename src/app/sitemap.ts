import type { MetadataRoute } from 'next';
import { PROJECTS_DATA } from '@/data/projects';
import { SITE_URL } from '@/lib/metadata';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths: { path: string; changeFrequency: 'weekly' | 'monthly'; priority: number }[] = [
    { path: '', changeFrequency: 'weekly', priority: 1 },
    { path: '/about', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/projects', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/achievements', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/career', changeFrequency: 'monthly', priority: 0.7 },
    { path: '/testimonials', changeFrequency: 'monthly', priority: 0.6 },
    { path: '/contact', changeFrequency: 'monthly', priority: 0.7 },
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const item of staticPaths) {
    const enUrl = `${SITE_URL}${item.path}`;
    const arUrl = `${SITE_URL}/ar${item.path}`;
    const languages = { en: enUrl, ar: arUrl, 'x-default': enUrl };

    entries.push({
      url: enUrl,
      changeFrequency: item.changeFrequency,
      priority: item.priority,
      images: item.path === '' ? [`${SITE_URL}/assets/images/profile-ashraf.jpeg`] : undefined,
      alternates: { languages },
    });
    entries.push({
      url: arUrl,
      changeFrequency: item.changeFrequency,
      priority: item.priority,
      images: item.path === '' ? [`${SITE_URL}/assets/images/profile-ashraf.jpeg`] : undefined,
      alternates: { languages },
    });
  }

  for (const proj of PROJECTS_DATA.en) {
    const enUrl = `${SITE_URL}/projects/${proj.slug}`;
    const arUrl = `${SITE_URL}/ar/projects/${proj.slug}`;
    const languages = { en: enUrl, ar: arUrl, 'x-default': enUrl };
    entries.push({
      url: enUrl,
      changeFrequency: 'monthly',
      priority: 0.7,
      alternates: { languages },
    });
    entries.push({
      url: arUrl,
      changeFrequency: 'monthly',
      priority: 0.7,
      alternates: { languages },
    });
  }

  return entries;
}
