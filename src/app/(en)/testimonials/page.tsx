import type { Metadata } from 'next';
import { PAGE_META } from '@/data/meta';
import { buildPageMetadata } from '@/lib/metadata';
import { JsonLd } from '@/components/ui/JsonLd';
import { TestimonialsShowcase } from '@/components/testimonials/TestimonialsShowcase';

export const metadata: Metadata = buildPageMetadata(
  PAGE_META.en.testimonials,
  'en',
  '/testimonials'
);

export default function TestimonialsPage() {
  const meta = PAGE_META.en.testimonials;
  return (
    <>
      <JsonLd scripts={[...meta.headJsonLd, ...meta.mainJsonLd]} />
      <TestimonialsShowcase locale="en" />
    </>
  );
}
