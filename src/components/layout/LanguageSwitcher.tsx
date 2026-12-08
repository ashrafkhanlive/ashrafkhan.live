'use client';

import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import type { Locale } from '@/types/portfolio';

interface LanguageSwitcherProps {
  locale: Locale;
}

export function LanguageSwitcher({ locale }: LanguageSwitcherProps) {
  const pathname = usePathname() || '/';
  const router = useRouter();

  const switchTo = (target: Locale) => {
    if (target === locale) return;
    const search = typeof window !== 'undefined' ? window.location.search : '';
    if (target === 'ar') {
      const nextPath = pathname === '/' ? '/ar' : `/ar${pathname}`;
      router.push(`${nextPath}${search}`);
    } else {
      const nextPath = pathname.startsWith('/ar')
        ? pathname.slice(3) || '/'
        : pathname;
      router.push(`${nextPath}${search}`);
    }
  };

  return (
    <div className="bg-secondary/50 flex items-center rounded-full p-1">
      <button
        type="button"
        onClick={() => switchTo('en')}
        className={`relative rounded-full px-3 py-1 text-xs font-medium transition-all duration-200 cursor-pointer ${
          locale === 'en'
            ? 'bg-primary text-primary-foreground shadow-sm'
            : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => switchTo('ar')}
        className={`relative rounded-full px-3 py-1 text-xs font-medium transition-all duration-200 cursor-pointer ${
          locale === 'ar'
            ? 'bg-primary text-primary-foreground shadow-sm'
            : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        AR
      </button>
    </div>
  );
}
