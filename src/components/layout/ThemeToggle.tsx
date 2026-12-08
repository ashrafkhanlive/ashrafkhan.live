'use client';

import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import type { Locale } from '@/types/portfolio';
import { SITE_DATA } from '@/data/site';

interface ThemeToggleProps {
  locale: Locale;
}

export function ThemeToggle({ locale }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const copy = SITE_DATA[locale];
  const nextLabel =
    theme === 'dark' ? copy.switchToLightLabel : copy.switchToDarkLabel;

  return (
    <button
      type="button"
      onClick={(e) => toggleTheme(e)}
      className="bg-secondary/50 hover:bg-secondary flex cursor-pointer items-center justify-center rounded-full p-2 transition-all duration-200"
      data-cursor={nextLabel}
      aria-label={nextLabel}
    >
      <Moon
        className="lucide lucide-moon text-foreground hidden h-4 w-4 dark:block"
        aria-hidden="true"
      />
      <Sun
        className="lucide lucide-sun text-foreground h-4 w-4 dark:hidden"
        aria-hidden="true"
      />
      <span className="sr-only dark:hidden">{copy.switchToDarkLabel}</span>
      <span className="sr-only hidden dark:inline">{copy.switchToLightLabel}</span>
    </button>
  );
}
