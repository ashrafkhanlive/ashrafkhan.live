'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { TESTIMONIALS_DATA } from '@/data/testimonials';
import type { Locale, TestimonialItem } from '@/types/portfolio';
import './testimonials.css';

interface TestimonialsShowcaseProps {
  locale: Locale;
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
      <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg className="tm-star" viewBox="0 0 24 24" aria-hidden="true">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

function QuoteMarkIcon() {
  return (
    <svg
      className="tm-quote-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
      <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
    </svg>
  );
}

function TestimonialArticle({
  item,
  featured = false,
  flashed = false,
  isAr,
  onCardMouseMove,
}: {
  item: TestimonialItem;
  featured?: boolean;
  flashed?: boolean;
  isAr: boolean;
  onCardMouseMove: (e: React.MouseEvent<HTMLElement>) => void;
}) {
  return (
    <article
      id={featured ? undefined : item.id}
      className={`tm-card ${featured ? 'tm-card-featured' : 'tm-enter tm-entered'} ${
        flashed ? 'tm-flash' : ''
      }`}
      data-topic={item.topicId}
      onMouseMove={onCardMouseMove}
    >
      <div>
        <header className="tm-card-top">
          <div className="tm-author">
            <img
              className="tm-avatar-img"
              src={item.avatarUrl}
              alt={item.name}
              width={48}
              height={48}
              loading="lazy"
            />
            <div className="tm-author-meta">
              <div className="tm-name-row">
                <h3 className="tm-name">{item.name}</h3>
              </div>
              <p className="tm-role">{item.role}</p>
              <p className="tm-project">{item.companyOrProject}</p>
            </div>
          </div>
          <a
            className="tm-linkedin-link"
            href={item.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={
              isAr ? `ملف لينكدإن لـ ${item.name}` : `LinkedIn profile for ${item.name}`
            }
          >
            <LinkedInIcon />
          </a>
        </header>

        <div className="tm-rating-row">
          <div
            className="tm-stars"
            aria-label={
              isAr ? `${item.rating} من 5 نجوم` : `${item.rating} out of 5 stars`
            }
          >
            {Array.from({ length: item.rating }).map((_, idx) => (
              <StarIcon key={idx} />
            ))}
          </div>
          <span className="tm-topic-pill">{item.topicLabel}</span>
        </div>

        <blockquote className="tm-quote">
          <QuoteMarkIcon />
          <p>{item.feedback}</p>
        </blockquote>
      </div>

      <footer className="tm-card-footer">
        <span>{item.relationship}</span>
        <span className="tm-card-tag">{item.footerTag}</span>
      </footer>
    </article>
  );
}

export function TestimonialsShowcase({ locale }: TestimonialsShowcaseProps) {
  const data = TESTIMONIALS_DATA[locale];
  const isAr = locale === 'ar';

  const [selectedTopic, setSelectedTopic] = useState('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isHoverPaused, setIsHoverPaused] = useState(false);
  const [stageAnimClass, setStageAnimClass] = useState('');
  const [flashedId, setFlashedId] = useState<string | null>(null);
  const touchStartX = useRef(0);
  const transitioningRef = useRef(false);

  const totalSlides = data.items.length;

  const filteredItems = useMemo(() => {
    if (selectedTopic === 'all') return data.items;
    return data.items.filter((item) => item.topicId === selectedTopic);
  }, [data.items, selectedTopic]);

  const goToSlide = useCallback(
    (nextIndex: number, direction: number) => {
      if (totalSlides === 0 || transitioningRef.current) return;
      const wrapped = ((nextIndex % totalSlides) + totalSlides) % totalSlides;
      if (wrapped === activeIndex) return;

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (prefersReduced) {
        setActiveIndex(wrapped);
        return;
      }

      transitioningRef.current = true;
      const leaveClass = direction >= 0 ? 'is-leaving-next' : 'is-leaving-prev';
      const enterClass = direction >= 0 ? 'is-entering-next' : 'is-entering-prev';
      setStageAnimClass(leaveClass);

      window.setTimeout(() => {
        setActiveIndex(wrapped);
        setStageAnimClass(enterClass);
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            setStageAnimClass('');
            transitioningRef.current = false;
          });
        });
      }, 190);
    },
    [activeIndex, totalSlides]
  );

  useEffect(() => {
    if (isPaused || isHoverPaused || totalSlides <= 1) return;
    const timer = window.setInterval(() => {
      goToSlide(activeIndex + 1, 1);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [activeIndex, isPaused, isHoverPaused, totalSlides, goToSlide]);

  useEffect(() => {
    const handleHash = () => {
      const hashId = decodeURIComponent(window.location.hash.slice(1));
      if (!hashId) return;
      setSelectedTopic('all');
      window.setTimeout(() => {
        const el = document.getElementById(hashId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setFlashedId(hashId);
          window.setTimeout(() => setFlashedId(null), 1800);
        }
      }, 60);
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const activeItem = data.items[activeIndex] ?? data.items[0];

  return (
    <section
      className="tm-showcase"
      data-tm-showcase=""
      aria-labelledby="testimonials-heading"
    >
      <div className="tm-orb tm-orb-primary" aria-hidden="true" />
      <div className="tm-orb tm-orb-secondary" aria-hidden="true" />
      <div className="tm-inner">
        <header className="tm-header">
          <h1 id="testimonials-heading" className="tm-heading">
            {data.heading}
          </h1>
          <p className="tm-subtitle">{data.subtitle}</p>
          <div className="tm-stack-row">
            <span className="tm-stack-label">{data.stackLabel}</span>
            {data.stack.map((tech) => (
              <span key={tech} className="tm-stack-chip">
                {tech}
              </span>
            ))}
          </div>
        </header>

        <div
          className="tm-carousel"
          data-tm-carousel=""
          role="region"
          aria-roledescription="carousel"
          aria-label={isAr ? 'شريط التوصيات' : 'Testimonials slider'}
          tabIndex={0}
          onMouseEnter={() => setIsHoverPaused(true)}
          onMouseLeave={() => setIsHoverPaused(false)}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') {
              goToSlide(activeIndex + (isAr ? -1 : 1), isAr ? -1 : 1);
            } else if (e.key === 'ArrowLeft') {
              goToSlide(activeIndex + (isAr ? 1 : -1), isAr ? 1 : -1);
            }
          }}
          onTouchStart={(e) => {
            touchStartX.current = e.changedTouches[0].clientX;
          }}
          onTouchEnd={(e) => {
            const deltaX = e.changedTouches[0].clientX - touchStartX.current;
            if (Math.abs(deltaX) > 45) {
              const dir = deltaX < 0 ? 1 : -1;
              goToSlide(activeIndex + dir, dir);
            }
          }}
        >
          <div className="tm-carousel-topbar">
            <div className="tm-carousel-status">
              <span className="tm-pulse-dot" aria-hidden="true" />
              <span>
                {data.spotlightLabel}{' '}
                <span data-tm-counter="">
                  {activeIndex + 1} / {totalSlides}
                </span>
              </span>
            </div>
            <div className="tm-carousel-controls">
              <button
                type="button"
                className="tm-ctrl-btn"
                aria-label={
                  isPaused
                    ? isAr
                      ? 'استئناف العرض التلقائي'
                      : 'Resume slider autoplay'
                    : isAr
                      ? 'إيقاف العرض التلقائي'
                      : 'Pause slider autoplay'
                }
                onClick={() => setIsPaused((v) => !v)}
              >
                {isPaused ? (
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <polygon points="6 3 20 12 6 21 6 3" />
                  </svg>
                ) : (
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <rect x="6" y="4" width="4" height="16" />
                    <rect x="14" y="4" width="4" height="16" />
                  </svg>
                )}
              </button>
              <button
                type="button"
                className="tm-ctrl-btn"
                aria-label={isAr ? 'التوصية السابقة' : 'Previous testimonial'}
                onClick={() => goToSlide(activeIndex - 1, -1)}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                className="tm-ctrl-btn"
                aria-label={isAr ? 'التوصية التالية' : 'Next testimonial'}
                onClick={() => goToSlide(activeIndex + 1, 1)}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>

          <div className="tm-carousel-viewport">
            <div className={`tm-slide-stage ${stageAnimClass}`}>
              {activeItem && (
                <TestimonialArticle
                  item={activeItem}
                  featured
                  isAr={isAr}
                  onCardMouseMove={handleCardMouseMove}
                />
              )}
            </div>
          </div>

          <div className="tm-dots">
            {data.items.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-label={
                    isAr ? `عرض التوصية ${idx + 1}` : `Show testimonial ${idx + 1}`
                  }
                  className={`tm-dot ${active ? 'is-active' : ''}`}
                  aria-current={active ? 'true' : undefined}
                  onClick={() => goToSlide(idx, idx >= activeIndex ? 1 : -1)}
                />
              );
            })}
          </div>
        </div>

        <div
          className="tm-filters"
          role="tablist"
          aria-label={
            isAr ? 'تصفية التوصيات حسب الموضوع' : 'Filter testimonials by topic'
          }
        >
          {data.filters.map((topic) => {
            const active = selectedTopic === topic.id;
            return (
              <button
                key={topic.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`tm-filter-btn ${active ? 'is-active' : ''}`}
                onClick={() => setSelectedTopic(topic.id)}
              >
                {topic.label}
              </button>
            );
          })}
        </div>

        <div className="tm-grid" data-tm-grid="">
          {filteredItems.map((item) => (
            <TestimonialArticle
              key={item.id}
              item={item}
              flashed={flashedId === item.id}
              isAr={isAr}
              onCardMouseMove={handleCardMouseMove}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
