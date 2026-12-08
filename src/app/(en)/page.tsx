import type { Metadata } from 'next';
import { PAGE_META } from '@/data/meta';
import { buildPageMetadata } from '@/lib/metadata';
import { HomePageView } from '@/components/home/HomePageView';

export const metadata: Metadata = buildPageMetadata(
  PAGE_META.en.home,
  'en',
  '/'
);

export default function HomePage() {
  return <HomePageView locale="en" />;
}
