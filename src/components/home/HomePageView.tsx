import React from 'react';
import { PAGE_META } from '@/data/meta';
import { JsonLd } from '@/components/ui/JsonLd';
import type { Locale } from '@/types/portfolio';
import { HeroSection } from './HeroSection';
import { BentoGrid } from './BentoGrid';

interface HomePageViewProps {
  locale: Locale;
}

export function HomePageView({ locale }: HomePageViewProps) {
  const meta = PAGE_META[locale].home;

  return (
    <>
      <JsonLd scripts={[...meta.headJsonLd, ...meta.mainJsonLd]} />
      <HeroSection locale={locale} />
      <div className="border-border my-4 border-t" />
      <BentoGrid locale={locale} />
    </>
  );
}
