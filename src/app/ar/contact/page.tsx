import type { Metadata } from 'next';
import { PAGE_META } from '@/data/meta';
import { buildPageMetadata } from '@/lib/metadata';
import { ContactPageView } from '@/components/contact/ContactPageView';

export const metadata: Metadata = buildPageMetadata(
  PAGE_META.ar.contact,
  'ar',
  '/contact'
);

export default function ArabicContactPage() {
  return <ContactPageView locale="ar" />;
}
