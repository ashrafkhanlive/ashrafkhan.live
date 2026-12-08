import type { Metadata } from 'next';
import { PAGE_META } from '@/data/meta';
import { buildPageMetadata } from '@/lib/metadata';
import { AchievementsPageView } from '@/components/achievements/AchievementsPageView';

export const metadata: Metadata = buildPageMetadata(
  PAGE_META.ar.achievements,
  'ar',
  '/achievements'
);

export default function ArabicAchievementsPage() {
  return <AchievementsPageView locale="ar" />;
}
