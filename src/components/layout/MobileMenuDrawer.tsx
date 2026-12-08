'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE_DATA } from '@/data/site';
import type { Locale } from '@/types/portfolio';

interface MobileMenuDrawerProps {
  locale: Locale;
}

export function MobileMenuDrawer({ locale }: MobileMenuDrawerProps) {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const open = openForPath === pathname;
  const copy = SITE_DATA[locale];

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenForPath(null);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpenForPath(open ? null : pathname)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="hover:bg-secondary flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg transition-all duration-300 sm:h-11 sm:w-11"
        aria-label={copy.toggleMenuLabel}
      >
        <div className="flex h-5 w-6 flex-col justify-between">
          <span className="bg-foreground h-0.5 w-full rounded-full transition-all duration-300" />
          <span className="bg-foreground h-0.5 w-full rounded-full transition-all duration-300" />
          <span className="bg-foreground h-0.5 w-full rounded-full transition-all duration-300" />
        </div>
      </button>

      {open && (
        <>
          <div
            aria-hidden="true"
            className="fixed inset-0 top-14 sm:top-20 z-40 bg-black/30 backdrop-blur-[1px] lg:hidden"
            onClick={() => setOpenForPath(null)}
          />
          <div
            id="mobile-menu"
            className="fixed inset-x-0 top-14 sm:top-20 z-50 border-b border-border bg-card/95 backdrop-blur-xl p-4 lg:hidden"
          >
            <nav className="flex flex-col gap-1.5">
              {copy.mobileNavItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpenForPath(null)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-foreground/85 hover:bg-secondary hover:text-foreground"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={copy.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpenForPath(null)}
                className="mt-2 rounded-lg border border-border bg-secondary/40 px-3 py-2 text-sm font-medium text-foreground"
              >
                {copy.resumeLabel}
              </a>
            </nav>
          </div>
        </>
      )}
    </>
  );
}
