'use client';

import { useEffect } from 'react';
import type { Locale } from '@/types/portfolio';

interface LocaleSyncProps {
  locale: Locale;
}

export function LocaleSync({ locale }: LocaleSyncProps) {
  useEffect(() => {
    const html = document.documentElement;
    html.lang = locale;
    html.dir = locale === 'ar' ? 'rtl' : 'ltr';
    if (locale === 'ar') {
      document.body.classList.remove('font-en');
      document.body.classList.add('font-ar');
    } else {
      document.body.classList.remove('font-ar');
      document.body.classList.add('font-en');
    }
  }, [locale]);

  return null;
}
