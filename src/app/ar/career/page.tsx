import type { Metadata } from 'next';
import { PAGE_META } from '@/data/meta';
import { buildPageMetadata } from '@/lib/metadata';
import { CareerPageView } from '@/components/career/CareerPageView';

export const metadata: Metadata = buildPageMetadata(
  PAGE_META.ar.career,
  'ar',
  '/career'
);

export default function ArabicCareerPage() {
  return <CareerPageView locale="ar" />;
}
