import type { Metadata } from 'next';
import { PAGE_META } from '@/data/meta';
import { buildPageMetadata } from '@/lib/metadata';
import { AboutPageView } from '@/components/about/AboutPageView';

export const metadata: Metadata = buildPageMetadata(
  PAGE_META.en.about,
  'en',
  '/about'
);

export default function AboutPage() {
  return <AboutPageView locale="en" />;
}
