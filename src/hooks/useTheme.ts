'use client';

import type React from 'react';
import { useCallback, useSyncExternalStore } from 'react';

export type ThemeMode = 'light' | 'dark';

const STORAGE_KEY = 'portfolio-theme';
const THEME_EVENT = 'portfolio-theme-change';

function getResolvedTheme(): ThemeMode {
  if (typeof document === 'undefined') return 'dark';
  return document.documentElement.classList.contains('dark') ? 'dark' : 'light';
}

function subscribe(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  const handler = () => callback();
  window.addEventListener(THEME_EVENT, handler);
  window.addEventListener('storage', handler);
  const observer = new MutationObserver(handler);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  });
  return () => {
    window.removeEventListener(THEME_EVENT, handler);
    window.removeEventListener('storage', handler);
    observer.disconnect();
  };
}

export function applyTheme(theme: ThemeMode) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.classList.remove('dark', 'light');
  root.classList.add(theme);
  root.style.colorScheme = theme;
  if (document.body) {
    document.body.classList.remove('dark', 'light');
    document.body.classList.add(theme);
  }
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // ignore storage errors
  }
  window.dispatchEvent(new Event(THEME_EVENT));
}

type DocumentWithTransition = Document & {
  startViewTransition?: (callback: () => void) => { finished: Promise<void> };
};

export function useTheme() {
  const theme = useSyncExternalStore<ThemeMode>(
    subscribe,
    getResolvedTheme,
    () => 'dark'
  );

  const toggleTheme = useCallback((event?: React.MouseEvent<HTMLElement>) => {
    const next: ThemeMode = getResolvedTheme() === 'dark' ? 'light' : 'dark';
    const doc = document as DocumentWithTransition;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!doc.startViewTransition || reduced) {
      applyTheme(next);
      return;
    }

    const rect = event?.currentTarget?.getBoundingClientRect();
    const x =
      event && event.clientX > 0
        ? event.clientX
        : rect
          ? rect.left + rect.width / 2
          : window.innerWidth / 2;
    const y =
      event && event.clientY > 0
        ? event.clientY
        : rect
          ? rect.top + rect.height / 2
          : window.innerHeight / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const root = document.documentElement;
    root.style.setProperty('--vt-x', `${x}px`);
    root.style.setProperty('--vt-y', `${y}px`);
    root.style.setProperty('--vt-r', `${radius}px`);

    doc.startViewTransition(() => {
      applyTheme(next);
    });
  }, []);

  return { theme, toggleTheme };
}
