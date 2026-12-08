import type { Metadata } from 'next';
import { PAGE_META } from '@/data/meta';
import { buildPageMetadata } from '@/lib/metadata';
import { AboutPageView } from '@/components/about/AboutPageView';

export const metadata: Metadata = buildPageMetadata(
  PAGE_META.ar.about,
  'ar',
  '/about'
);

export default function ArabicAboutPage() {
  return <AboutPageView locale="ar" />;
}
