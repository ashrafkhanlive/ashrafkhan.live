import type { MetadataRoute } from 'next';
import { PROJECTS_DATA } from '@/data/projects';
import { SITE_URL } from '@/lib/metadata';

interface SitemapRouteConfig {
  path: string;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>;
  priority: number;
  images?: string[];
}

const STATIC_ROUTES: SitemapRouteConfig[] = [
  {
    path: '',
    changeFrequency: 'weekly',
    priority: 1,
    images: [`${SITE_URL}/assets/images/profile-ashraf.jpeg`],
  },
  { path: '/about', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/projects', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/achievements', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/career', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/testimonials', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/contact', changeFrequency: 'monthly', priority: 0.7 },
];

/**
 * Fetches unique project slugs from the portfolio data source.
 */
async function fetchProjectSlugs(): Promise<string[]> {
  return Array.from(new Set(PROJECTS_DATA.en.map((project) => project.slug)));
}

/**
 * Builds localized English and Arabic sitemap entries with hreflang alternates.
 */
function createLocalizedEntries(
  route: SitemapRouteConfig,
  lastModified: Date
): MetadataRoute.Sitemap {
  const enUrl = `${SITE_URL}${route.path}`;
  const arUrl = `${SITE_URL}/ar${route.path}`;
  const languages = {
    en: enUrl,
    ar: arUrl,
    'x-default': enUrl,
  };

  const sharedFields = {
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
    alternates: { languages },
    ...(route.images ? { images: route.images } : {}),
  };

  return [
    { url: enUrl, ...sharedFields },
    { url: arUrl, ...sharedFields },
  ];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const projectSlugs = await fetchProjectSlugs();

  const projectRoutes: SitemapRouteConfig[] = projectSlugs.map((slug) => ({
    path: `/projects/${slug}`,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...STATIC_ROUTES, ...projectRoutes].flatMap((route) =>
    createLocalizedEntries(route, lastModified)
  );
}
