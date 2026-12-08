'use client';

import React, { useEffect, useState } from 'react';
import { PROFILE_IMAGE_SRC, SITE_DATA } from '@/data/site';
import type { Locale } from '@/types/portfolio';

interface ProfileLightboxProps {
  locale: Locale;
  size: number;
  buttonClassName: string;
}

export function ProfileLightbox({
  locale,
  size,
  buttonClassName,
}: ProfileLightboxProps) {
  const [open, setOpen] = useState(false);
  const copy = SITE_DATA[locale];

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={buttonClassName}
        aria-label={copy.viewProfileLabel}
      >
        <div className="overflow-hidden rounded-full">
          <img
            alt={copy.name}
            loading="lazy"
            width={size}
            height={size}
            decoding="async"
            className="rounded-full border-border border-2"
            src={PROFILE_IMAGE_SRC}
          />
        </div>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div
            className="relative w-full max-w-sm overflow-hidden rounded-2xl border border-neutral-200 bg-white p-4 shadow-2xl dark:border-neutral-800 dark:bg-neutral-950"
            role="dialog"
            aria-modal="true"
            aria-label={copy.name}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute right-3 top-3 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-white text-lg text-neutral-700 shadow dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200"
              aria-label={copy.closeLabel}
            >
              ×
            </button>
            <img
              src={PROFILE_IMAGE_SRC}
              alt={copy.name}
              className="aspect-square w-full rounded-xl object-cover"
            />
            <p className="mt-3 text-center text-sm font-medium text-neutral-800 dark:text-neutral-200">
              {copy.profileLightboxCaption}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
