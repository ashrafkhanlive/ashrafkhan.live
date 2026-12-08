'use client';

import React, { useState } from 'react';
import type { HomePhotoCard } from '@/data/home';

interface PhotoDeckProps {
  photos: HomePhotoCard[];
  cursorLabel: string;
}

const TRANSFORMS = [
  'scale(0.76) rotateZ(11deg)',
  'scale(0.82) rotateZ(5deg)',
  'scale(0.88) rotateZ(-1deg)',
  'scale(0.94) rotateZ(-5deg)',
];

export function PhotoDeck({ photos, cursorLabel }: PhotoDeckProps) {
  const [order, setOrder] = useState<HomePhotoCard[]>(photos);

  const cycleNext = () => {
    setOrder((prev) => {
      if (prev.length <= 1) return prev;
      const top = prev[prev.length - 1];
      return [top, ...prev.slice(0, prev.length - 1)];
    });
  };

  return (
    <div className="flex items-center justify-center pb-2">
      <div
        className="relative"
        style={{ width: '100px', height: '150px', perspective: '600px' }}
      >
        {order.map((photo, idx) => (
          <div
            key={photo.id}
            role="button"
            tabIndex={0}
            aria-label={photo.alt}
            data-cursor={cursorLabel}
            draggable={false}
            onClick={cycleNext}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                cycleNext();
              }
            }}
            className="absolute cursor-grab select-none touch-none transition-transform duration-300"
          >
            <div
              className="border-border relative overflow-hidden rounded-2xl border-4"
              style={{
                width: '100px',
                height: '150px',
                transformOrigin: '90% 90%',
                transform: TRANSFORMS[idx] ?? TRANSFORMS[TRANSFORMS.length - 1],
              }}
            >
              <img
                alt={photo.alt}
                src={photo.src}
                loading="lazy"
                decoding="async"
                className="pointer-events-none h-full w-full object-cover"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
