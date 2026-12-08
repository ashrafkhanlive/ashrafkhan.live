import React from 'react';
import { ACHIEVEMENTS_DATA } from '@/data/achievements';
import { PAGE_META } from '@/data/meta';
import { JsonLd } from '@/components/ui/JsonLd';
import type { Locale } from '@/types/portfolio';
import { AchievementGrid } from './AchievementGrid';

interface AchievementsPageViewProps {
  locale: Locale;
}

export function AchievementsPageView({ locale }: AchievementsPageViewProps) {
  const data = ACHIEVEMENTS_DATA[locale];
  const meta = PAGE_META[locale].achievements;

  return (
    <>
      <JsonLd scripts={[...meta.headJsonLd, ...meta.mainJsonLd]} />
      <h1 className="text-2xl font-medium">{data.title}</h1>
      <p className="text-muted-foreground pt-2 border-foreground/20 mb-6 border-b border-dashed pb-6">
        {data.subtitle}
      </p>
      <section className="space-y-4">
        <AchievementGrid items={data.items} locale={locale} />
      </section>
    </>
  );
}
