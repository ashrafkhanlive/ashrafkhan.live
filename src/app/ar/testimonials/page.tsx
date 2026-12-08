import type { Metadata } from 'next';
import { PAGE_META } from '@/data/meta';
import { buildPageMetadata } from '@/lib/metadata';
import { JsonLd } from '@/components/ui/JsonLd';
import { TestimonialsShowcase } from '@/components/testimonials/TestimonialsShowcase';

export const metadata: Metadata = buildPageMetadata(
  PAGE_META.ar.testimonials,
  'ar',
  '/testimonials'
);

export default function ArabicTestimonialsPage() {
  const meta = PAGE_META.ar.testimonials;
  return (
    <>
      <JsonLd scripts={[...meta.headJsonLd, ...meta.mainJsonLd]} />
      <TestimonialsShowcase locale="ar" />
    </>
  );
}
