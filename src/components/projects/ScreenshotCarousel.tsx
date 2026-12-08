'use client';

import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import type { Locale, ProjectScreenshot } from '@/types/portfolio';

interface ScreenshotCarouselProps {
  screenshots: ProjectScreenshot[];
  locale: Locale;
}

export function ScreenshotCarousel({
  screenshots,
  locale,
}: ScreenshotCarouselProps) {
  const [index, setIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);

  const isAr = locale === 'ar';
  const total = screenshots.length;
  const current = screenshots[index] ?? screenshots[0];

  const goTo = (next: number) => {
    if (total === 0) return;
    setIndex(((next % total) + total) % total);
  };

  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') setFullscreen(false);
      else if (ev.key === 'ArrowRight') goTo(index + 1);
      else if (ev.key === 'ArrowLeft') goTo(index - 1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fullscreen, index, total]);

  if (!current) return null;

  return (
    <>
      <div
        aria-label={isAr ? 'لقطات شاشة المشروع' : 'Project screenshots'}
        aria-roledescription="carousel"
        className="space-y-3"
        role="group"
      >
        <div
          className="border-border bg-card relative mx-auto cursor-zoom-in overflow-hidden rounded-xl border"
          style={{
            aspectRatio: '1.7777777777777777',
            width: 'min(100%, calc(78vh * 1.7777777777777777))',
          }}
        >
          <div
            className="absolute inset-0 select-none"
            draggable={false}
            style={{ touchAction: 'pan-y' }}
            onClick={() => setFullscreen(true)}
          >
            <img
              alt={current.alt}
              className="absolute inset-0 h-full w-full object-contain select-none"
              decoding="async"
              draggable={false}
              src={current.src}
            />
          </div>

          {total > 1 && (
            <>
              <button
                aria-label={isAr ? 'اللقطة السابقة' : 'Previous screenshot'}
                className="group/prev absolute inset-y-0 left-0 z-10 w-[30%] focus-visible:outline-none cursor-w-resize"
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goTo(index - 1);
                }}
              >
                <span className="absolute top-1/2 left-2.5 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white opacity-70 ring-1 ring-white/10 backdrop-blur-sm transition-all duration-200 group-hover/prev:scale-105 group-hover/prev:bg-black/60 group-hover/prev:opacity-100 group-focus-visible/prev:opacity-100 sm:left-3">
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </span>
              </button>

              <button
                aria-label={isAr ? 'اللقطة التالية' : 'Next screenshot'}
                className="group/next absolute inset-y-0 right-0 z-10 w-[30%] focus-visible:outline-none cursor-e-resize"
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goTo(index + 1);
                }}
              >
                <span className="absolute top-1/2 right-2.5 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white opacity-70 ring-1 ring-white/10 backdrop-blur-sm transition-all duration-200 group-hover/next:scale-105 group-hover/next:bg-black/60 group-hover/next:opacity-100 group-focus-visible/next:opacity-100 sm:right-3">
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </span>
              </button>
            </>
          )}

          <div className="pointer-events-none absolute bottom-3 z-30 right-3">
            <span
              className="rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white/90 backdrop-blur-md"
              dir="ltr"
            >
              {index + 1} / {total}
            </span>
          </div>

          <div className="absolute bottom-3 z-30 left-3">
            <button
              aria-label={isAr ? 'فتح بملء الشاشة' : 'Open fullscreen'}
              className="pointer-events-auto cursor-pointer rounded-full bg-black/55 p-1.5 text-white/80 backdrop-blur-md transition-colors duration-150 hover:bg-black/70 hover:text-white focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:outline-none"
              data-cursor={isAr ? 'فتح بملء الشاشة' : 'Open fullscreen'}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setFullscreen(true);
              }}
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          aria-label={isAr ? 'لقطات شاشة المشروع' : 'Project screenshots'}
          className="flex [scrollbar-width:thin] overflow-x-auto gap-2.5 pb-0.5"
          role="tablist"
        >
          {screenshots.map((shot, idx) => {
            const active = idx === index;
            return (
              <button
                key={shot.src}
                aria-label={
                  isAr ? `عرض اللقطة ${idx + 1}` : `View screenshot ${idx + 1}`
                }
                aria-selected={active}
                className={`relative block shrink-0 cursor-pointer overflow-hidden transition-all duration-300 focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-primary h-14 rounded-lg border sm:h-16 ${
                  active
                    ? 'border-primary ring-primary/30 ring-2 brightness-100'
                    : 'border-border hover:border-foreground/30 brightness-75 hover:brightness-90'
                }`}
                role="tab"
                style={{ aspectRatio: '1.7777777777777777' }}
                type="button"
                onClick={() => goTo(idx)}
              >
                <div className="bg-muted relative h-full w-full">
                  <img
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                    decoding="async"
                    loading="lazy"
                    src={shot.src}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {fullscreen && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={current.alt}
          onClick={(e) => {
            if (e.target === e.currentTarget) setFullscreen(false);
          }}
        >
          <button
            type="button"
            aria-label={isAr ? 'إغلاق' : 'Close'}
            onClick={() => setFullscreen(false)}
            className="absolute right-4 top-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/15 text-2xl text-white hover:bg-white/25"
          >
            ×
          </button>
          <img
            src={current.src}
            alt={current.alt}
            className="max-h-[90vh] max-w-[95vw] rounded-xl object-contain shadow-2xl"
          />
        </div>
      )}
    </>
  );
}
