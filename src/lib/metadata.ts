import type { Metadata } from 'next';
import type { Locale, PageMetaData } from '@/types/portfolio';

function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, '');
  const prod = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (prod) return `https://${prod.replace(/\/+$/, '')}`;
  const preview = process.env.VERCEL_URL?.trim();
  if (preview) return `https://${preview.replace(/\/+$/, '')}`;
  return 'https://ashrafkhan.live';
}

export const SITE_URL = resolveSiteUrl();

export function buildPageMetadata(
  meta: PageMetaData,
  locale: Locale,
  enPath: string
): Metadata {
  const normalizedEnPath = enPath === '/' ? '' : enPath;
  const enUrl = `${SITE_URL}${normalizedEnPath}`;
  const arUrl = `${SITE_URL}/ar${normalizedEnPath}`;
  const currentUrl = locale === 'ar' ? arUrl : enUrl;

  return {
    title: meta.title,
    description: meta.description,
    keywords: meta.keywords,
    applicationName: 'Ashraf Khan',
    authors: [{ name: 'Ashraf Khan', url: SITE_URL }],
    creator: 'Ashraf Khan',
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    alternates: {
      canonical: meta.canonical || currentUrl,
      languages: {
        en: enUrl,
        ar: arUrl,
        'x-default': enUrl,
      },
      types: {
        'text/markdown': `${SITE_URL}/api/md?path=${encodeURIComponent(
          locale === 'ar' ? `/ar${normalizedEnPath}` : enPath
        )}`,
      },
    },
    openGraph: {
      title: meta.ogTitle || meta.title,
      description: meta.ogDescription || meta.description,
      url: currentUrl,
      siteName: 'Ashraf Khan',
      locale: locale === 'ar' ? 'ar_PS' : 'en_US',
      alternateLocale: locale === 'ar' ? ['en_US'] : ['ar_PS'],
      type: meta.ogType || 'website',
      images: [
        {
          url: meta.ogImage || `${SITE_URL}/assets/og/og-main.jpg`,
          width: 1200,
          height: 630,
          alt: meta.ogImageAlt || (locale === 'ar' ? 'أشرف خان' : 'Ashraf Khan'),
          type: 'image/jpeg',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      creator: '@ashrafkhan',
      title: meta.ogTitle || meta.title,
      description: meta.ogDescription || meta.description,
      images: [
        {
          url: meta.ogImage || `${SITE_URL}/assets/og/og-main.jpg`,
          alt: meta.ogImageAlt || (locale === 'ar' ? 'أشرف خان' : 'Ashraf Khan'),
          width: 1200,
          height: 630,
        },
      ],
    },
  };
}
