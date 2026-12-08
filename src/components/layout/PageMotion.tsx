'use client';

import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

interface PageMotionProps {
  children: React.ReactNode;
}

export function PageMotion({ children }: PageMotionProps) {
  const pathname = usePathname() || '/';
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = Array.from(
      root.querySelectorAll<HTMLElement>('.rise-in, .rise-in-group')
    );

    targets.forEach((el) => {
      if (el.classList.contains('rise-in-group')) {
        const items = el.querySelectorAll<HTMLElement>(':scope > .rise-in-item');
        items.forEach((item, idx) => {
          item.style.setProperty('--rise-i', String(idx));
        });
      }
      if (reduced) {
        el.removeAttribute('data-armed');
        el.setAttribute('data-inview', 'true');
      } else {
        el.removeAttribute('data-inview');
        el.setAttribute('data-armed', 'true');
      }
    });

    if (reduced) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-inview', 'true');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );

    let rafId = 0;
    rafId = window.requestAnimationFrame(() => {
      for (const el of targets) {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) {
          el.setAttribute('data-inview', 'true');
        } else {
          observer.observe(el);
        }
      }
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [pathname]);

  return (
    <div key={pathname} ref={containerRef} className="page-enter">
      {children}
    </div>
  );
}
