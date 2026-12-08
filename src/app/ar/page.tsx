import type { Metadata } from 'next';
import { PAGE_META } from '@/data/meta';
import { buildPageMetadata } from '@/lib/metadata';
import { HomePageView } from '@/components/home/HomePageView';

export const metadata: Metadata = buildPageMetadata(
  PAGE_META.ar.home,
  'ar',
  '/'
);

export default function ArabicHomePage() {
  return <HomePageView locale="ar" />;
}
