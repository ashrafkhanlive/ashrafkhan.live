'use client';

import { useEffect, useRef } from 'react';

export function CustomCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    let raf = 0;
    let x = -9999;
    let y = -9999;
    let prevX = -9999;
    let tiltDeg = 0;
    let settleTimer = 0;
    let isHovering = false;
    let pillText = '';

    function getLabel(target: EventTarget | null): string {
      if (!(target instanceof Element)) return '';
      const cursorTarget = target.closest('[data-cursor]');
      if (cursorTarget) {
        const cursorLabel = cursorTarget.getAttribute('data-cursor');
        if (
          cursorLabel &&
          cursorLabel !== 'Click or drag' &&
          cursorLabel !== 'انقر أو اسحب'
        ) {
          return cursorLabel;
        }
      }

      const projectLink = target.closest(
        'a[href^="/projects/"], a[href^="/ar/projects/"]'
      ) as HTMLAnchorElement | null;
      if (projectLink) {
        const heading = projectLink.querySelector('h2, h3');
        if (heading && heading.textContent) return heading.textContent.trim();
        const text = (projectLink.textContent || '').replace(/\s+/g, ' ').trim();
        if (text) return text;
        const slug = projectLink.pathname.split('/').filter(Boolean).pop();
        if (slug) {
          return slug
            .split('-')
            .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
            .join(' ');
        }
      }

      const dragCard = target.closest('[draggable="false"][data-cursor]');
      if (dragCard) {
        const cursorAttr = dragCard.getAttribute('data-cursor') || '';
        if (cursorAttr === 'Click or drag' || cursorAttr === 'انقر أو اسحب') {
          const image = dragCard.querySelector('img');
          const title = image && image.alt ? image.alt : '';
          return title ? `${title} • ${cursorAttr}` : cursorAttr;
        }
      }
      return '';
    }

    function isInteractive(target: EventTarget | null): boolean {
      if (!(target instanceof Element)) return false;
      return !!target.closest(
        'a, button, [role="button"], [role="tab"], input, textarea, select, summary, [data-cursor], .list-rise, .bg-card, [draggable="false"], .cursor-pointer'
      );
    }

    function renderFrame() {
      raf = 0;
      const rootEl = rootRef.current;
      const tiltEl = tiltRef.current;
      const pillEl = pillRef.current;
      if (!rootEl) return;

      rootEl.style.transform = `translate3d(${x - 4}px,${y - 3}px,0)`;
      if (tiltEl) {
        tiltEl.style.transform = `rotate(${tiltDeg.toFixed(1)}deg)`;
      }
      if (pillEl && pillText) {
        const pw = pillEl.offsetWidth || 100;
        const ph = pillEl.offsetHeight || 28;
        const px = Math.min(Math.max(x + 22, 10), window.innerWidth - pw - 10);
        const py = Math.min(Math.max(y + 22, 10), window.innerHeight - ph - 10);
        pillEl.style.transform = `translate3d(${px}px,${py}px,0)`;
        pillEl.style.opacity = '1';
      } else if (pillEl) {
        pillEl.style.opacity = '0';
      }
    }

    function handleMove(event: MouseEvent | PointerEvent) {
      const rootEl = rootRef.current;
      const pillEl = pillRef.current;
      const tiltEl = tiltRef.current;
      if (!rootEl) return;

      document.documentElement.classList.add('ac-cursor-enabled');
      x = event.clientX;
      y = event.clientY;
      if (prevX !== -9999) {
        const dx = x - prevX;
        tiltDeg = Math.max(-14, Math.min(14, dx * 0.45));
      }
      prevX = x;
      if (settleTimer) window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => {
        tiltDeg = 0;
        if (tiltEl) tiltEl.style.transform = 'rotate(0deg)';
      }, 110);

      rootEl.classList.add('is-visible');
      const nextHover = isInteractive(event.target);
      if (nextHover !== isHovering) {
        isHovering = nextHover;
        rootEl.classList.toggle('is-hovering', isHovering);
      }

      const nextText = getLabel(event.target);
      if (nextText !== pillText) {
        pillText = nextText;
        if (pillEl) pillEl.textContent = pillText;
      }

      if (!raf) raf = window.requestAnimationFrame(renderFrame);
    }

    function handleMouseDown(event: MouseEvent) {
      const rootEl = rootRef.current;
      if (!rootEl) return;
      rootEl.classList.add('is-clicking');
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const puff = document.createElement('div');
      puff.className = 'ac-click-puff';
      puff.style.left = `${event.clientX}px`;
      puff.style.top = `${event.clientY}px`;
      document.body.appendChild(puff);
      window.setTimeout(() => puff.remove(), 340);
    }

    function handleMouseUp() {
      rootRef.current?.classList.remove('is-clicking');
    }

    function hideCursor() {
      document.documentElement.classList.remove('ac-cursor-enabled');
      rootRef.current?.classList.remove('is-visible', 'is-clicking');
      if (pillRef.current) pillRef.current.style.opacity = '0';
      prevX = -9999;
    }

    document.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('mousedown', handleMouseDown, { passive: true });
    document.addEventListener('mouseup', handleMouseUp, { passive: true });
    document.addEventListener('mouseleave', hideCursor);
    window.addEventListener('blur', hideCursor);

    return () => {
      document.removeEventListener('mousemove', handleMove);
      document.removeEventListener('pointermove', handleMove);
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', hideCursor);
      window.removeEventListener('blur', hideCursor);
      document.documentElement.classList.remove('ac-cursor-enabled');
      if (raf) window.cancelAnimationFrame(raf);
      if (settleTimer) window.clearTimeout(settleTimer);
    };
  }, []);

  return (
    <>
      <div id="ac-cursor-root" ref={rootRef} aria-hidden="true">
        <div className="ac-cursor-tilt" ref={tiltRef}>
          <div className="ac-cursor-art">
            <svg
              width="34"
              height="34"
              viewBox="0 0 36 36"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                className="ac-arrow-rim"
                d="M5.5 4.2 C5.2 2.8, 6.8 1.9, 8.2 2.6 L28.4 13.4 C30.1 14.3, 29.8 16.9, 27.9 17.4 L19.6 19.6 C18.8 19.8, 18.2 20.4, 17.9 21.2 L14.8 29.1 C14.1 30.9, 11.5 30.8, 10.9 29.0 Z"
              />
              <path
                className="ac-arrow-fill"
                d="M5.5 4.2 C5.2 2.8, 6.8 1.9, 8.2 2.6 L28.4 13.4 C30.1 14.3, 29.8 16.9, 27.9 17.4 L19.6 19.6 C18.8 19.8, 18.2 20.4, 17.9 21.2 L14.8 29.1 C14.1 30.9, 11.5 30.8, 10.9 29.0 Z"
              />
              <path
                d="M9.1 5.6 C9.6 5.1, 10.4 5.2, 11.2 5.6 L19.2 10.0 C19.8 10.3, 19.6 11.2, 18.9 11.2 L12.0 11.5 C10.7 11.5, 9.7 10.6, 9.3 9.3 L8.7 6.8 C8.6 6.3, 8.7 5.9, 9.1 5.6 Z"
                fill="rgba(255,255,255,0.68)"
              />
              <path
                className="ac-sparkle"
                d="M26 20.5 L27.3 23.7 L30.5 25 L27.3 26.3 L26 29.5 L24.7 26.3 L21.5 25 L24.7 23.7 Z"
                fill="#FDE68A"
                stroke="#4A3728"
                strokeWidth="1.2"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
      <div id="ac-cursor-pill" ref={pillRef} aria-hidden="true" />
    </>
  );
}
