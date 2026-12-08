import React from 'react';
import { Code } from 'lucide-react';
import { ABOUT_DATA } from '@/data/about';
import { PAGE_META } from '@/data/meta';
import { RiseIn } from '@/components/ui/RiseIn';
import { JsonLd } from '@/components/ui/JsonLd';
import type { Locale } from '@/types/portfolio';
import { SkillsFilter } from './SkillsFilter';

interface AboutPageViewProps {
  locale: Locale;
}

export function AboutPageView({ locale }: AboutPageViewProps) {
  const data = ABOUT_DATA[locale];
  const meta = PAGE_META[locale].about;

  return (
    <>
      <JsonLd scripts={[...meta.headJsonLd, ...meta.mainJsonLd]} />
      <h1 className="text-2xl font-medium">{data.title}</h1>
      <p className="text-muted-foreground pt-2 border-foreground/20 mb-6 border-b border-dashed pb-6">
        {data.subtitle}
      </p>

      <h2 className="text-foreground mb-3 text-xl font-semibold">
        {data.headline}
      </h2>

      <RiseIn delay="0.05s">
        <section className="text-foreground/90 space-y-4 leading-loose">
          {data.paragraphs.map((p, idx) => (
            <div key={idx}>{p}</div>
          ))}
          <p className="text-foreground font-medium">{data.signoff}</p>
        </section>
      </RiseIn>

      <div className="border-border my-8 border-t" />

      <RiseIn delay="0s">
        <section className="space-y-6">
          <div className="space-y-2">
            <div className="text-foreground flex items-center gap-1.5 text-xl font-medium">
              <i>
                <Code size={24} />
              </i>
              <h2 className="capitalize">{data.skillsTitle}</h2>
            </div>
            <div className="text-muted-foreground flex flex-col justify-between gap-2 md:flex-row lg:items-center">
              <p>{data.skillsSubtitle}</p>
            </div>
          </div>

          <SkillsFilter locale={locale} />
        </section>
      </RiseIn>
    </>
  );
}
