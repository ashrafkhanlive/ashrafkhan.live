'use client';

import React, { useEffect, useState } from 'react';
import { MoveUpRight } from 'lucide-react';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import type { AchievementItem, Locale } from '@/types/portfolio';

interface AchievementGridProps {
  items: AchievementItem[];
  locale: Locale;
}

export function AchievementGrid({ items, locale }: AchievementGridProps) {
  const [active, setActive] = useState<AchievementItem | null>(null);
  const isAr = locale === 'ar';

  useEffect(() => {
    if (!active) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
    };
  }, [active]);

  return (
    <>
      <div
        className="rise-in-group grid grid-cols-1 gap-4 sm:grid-cols-2 md:auto-rows-[1fr] md:grid-cols-3"
        style={{ '--rise-stagger': '0.05s' } as React.CSSProperties}
      >
        {items.map((item) => (
          <div
            key={item.id}
            className="rise-in-item relative flex h-full w-full"
            role="button"
            tabIndex={0}
            aria-haspopup="dialog"
            style={{ cursor: 'pointer' }}
            onClick={() => setActive(item)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActive(item);
              }
            }}
          >
            <div aria-hidden="true" className="absolute -top-20" id={item.id} />
            <div className="h-full w-full cursor-pointer">
              <SpotlightCard className="group font-en flex h-full flex-col border-neutral-200 text-left dark:border-neutral-800">
                <div className="bg-muted relative overflow-hidden rounded-t-xl">
                  <div className="overflow-hidden">
                    <img
                      alt={item.imageAlt}
                      className="h-44 min-h-45 w-full rounded-t-xl object-cover transition-transform duration-500 group-hover:scale-105"
                      decoding="async"
                      height={250}
                      loading="lazy"
                      src={item.imageSrc}
                      width={500}
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 flex items-center justify-center gap-2 rounded-t-xl bg-black/60 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  >
                    <span className="text-sm font-medium">{item.hoverLabel}</span>
                    <MoveUpRight size={20} />
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between space-y-3 p-4">
                  <div className="space-y-2">
                    <h2 className="text-sm font-medium text-neutral-900 dark:text-neutral-200">
                      <button
                        aria-haspopup="dialog"
                        className="focus-visible:after:outline-foreground/50 block w-full cursor-pointer text-left after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus-visible:outline-none! focus-visible:after:outline-2 focus-visible:after:-outline-offset-2"
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActive(item);
                        }}
                      >
                        <span className="line-clamp-2">{item.title}</span>
                      </button>
                    </h2>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400">
                      {item.organization}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-2">
                      {item.badges.map((badge) => (
                        <span
                          key={badge}
                          className="rounded-full border border-neutral-300 bg-neutral-100 px-2 py-0.5 text-[10px] text-neutral-600 capitalize dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-400"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                    <div className="border-t border-neutral-100 pt-2 dark:border-neutral-800">
                      <p className="text-[10px] text-neutral-500 uppercase dark:text-neutral-400">
                        {item.issuedText}
                      </p>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </div>
          </div>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 transition-opacity duration-150"
          style={{ background: 'rgba(15, 23, 42, 0.18)' }}
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActive(null);
          }}
        >
          <section
            className="relative max-h-[82vh] w-full max-w-[420px] overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xl transition-transform duration-150 dark:border-neutral-700 dark:bg-neutral-950"
            style={{ width: '420px', maxWidth: 'calc(100vw - 32px)' }}
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              className="absolute right-3 top-3 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-neutral-200 bg-white text-xl leading-none text-neutral-700 shadow-md dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200"
              aria-label={isAr ? 'إغلاق' : 'Close'}
            >
              ×
            </button>

            <div className="flex items-center justify-center overflow-hidden border-b border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900">
              <img
                src={active.imageSrc}
                alt={`${active.title} certificate`}
                className="block max-h-[52vh] w-full object-contain"
              />
            </div>

            <div className="p-5">
              <h2 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
                {active.title}
              </h2>
              <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                {active.organization}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {active.badges.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-neutral-300 bg-neutral-100 px-2 py-1 text-[10px] capitalize text-neutral-600 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300"
                  >
                    {badge}
                  </span>
                ))}
              </div>
              <div className="mt-3 border-t border-neutral-100 pt-3 dark:border-neutral-800">
                <p className="text-[10px] uppercase text-neutral-500 dark:text-neutral-400">
                  {active.issuedText}
                </p>
                <p className="mt-3 text-[10px] uppercase text-neutral-500 dark:text-neutral-400">
                  {isAr ? 'رابط الشهادة' : 'Credential URL'}
                </p>
                <a
                  href={active.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 block break-all text-xs text-[#a62e38] underline underline-offset-2 dark:text-red-400"
                >
                  {active.credentialUrl}
                </a>
                <a
                  href={active.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center rounded-lg bg-[#a62e38] px-4 py-2.5 text-sm font-medium text-white"
                >
                  {isAr ? 'عرض الشهادة' : 'Open credential'}
                </a>
              </div>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
