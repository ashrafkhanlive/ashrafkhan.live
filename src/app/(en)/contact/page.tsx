import type { Metadata } from 'next';
import { PAGE_META } from '@/data/meta';
import { buildPageMetadata } from '@/lib/metadata';
import { ContactPageView } from '@/components/contact/ContactPageView';

export const metadata: Metadata = buildPageMetadata(
  PAGE_META.en.contact,
  'en',
  '/contact'
);

export default function ContactPage() {
  return <ContactPageView locale="en" />;
}
