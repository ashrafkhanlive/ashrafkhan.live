import React from 'react';
import { MapPin } from 'lucide-react';
import { HOME_DATA } from '@/data/home';
import { PROFILE_IMAGE_SRC } from '@/data/site';
import { RiseIn } from '@/components/ui/RiseIn';
import type { Locale } from '@/types/portfolio';

interface HeroSectionProps {
  locale: Locale;
}

export function HeroSection({ locale }: HeroSectionProps) {
  const { hero } = HOME_DATA[locale];

  return (
    <RiseIn delay="0s">
      <section className="space-y-2 bg-cover bg-no-repeat">
        <div className="flex items-center gap-4">
          <img
            alt={hero.profileAlt}
            aria-hidden="true"
            className="sr-only"
            decoding="async"
            height={1200}
            width={1200}
            src={PROFILE_IMAGE_SRC}
          />
          <h1 className="text-foreground text-3xl font-medium">
            {hero.greeting}
          </h1>
        </div>
        <div className="flex items-center gap-3 text-xs sm:text-sm">
          <div className="bg-muted-foreground h-1 w-1 rounded-full" />
          <div className="text-muted-foreground">{hero.role}</div>
          <div className="text-muted-foreground flex items-center gap-1.5">
            <MapPin className="lucide lucide-map-pin h-4 w-4" aria-hidden="true" />
            <span>{hero.location}</span>
          </div>
        </div>
        <p className="text-muted-foreground pt-1 text-sm leading-relaxed">
          {hero.bio}
        </p>
      </section>
    </RiseIn>
  );
}
