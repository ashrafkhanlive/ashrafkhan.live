import type { Metadata } from 'next';
import { PAGE_META } from '@/data/meta';
import { buildPageMetadata } from '@/lib/metadata';
import { CareerPageView } from '@/components/career/CareerPageView';

export const metadata: Metadata = buildPageMetadata(
  PAGE_META.en.career,
  'en',
  '/career'
);

export default function CareerPage() {
  return <CareerPageView locale="en" />;
}
