(function () {
  function initTestimonialsShowcase() {
    const showcase = document.querySelector('[data-tm-showcase]');
    if (!showcase) return;

    const isRtl = document.documentElement.dir === 'rtl';

    // 1. Spotlight hover effect on glassmorphism cards
    showcase.addEventListener('mousemove', (event) => {
      const card = event.target.closest('.tm-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', event.clientX - rect.left + 'px');
      card.style.setProperty('--my', event.clientY - rect.top + 'px');
    });

    // 2. Staggered entrance animations (Framer Motion-style reveal)
    const gridCards = Array.from(showcase.querySelectorAll('[data-tm-grid] .tm-card'));
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      gridCards.forEach((card) => card.classList.add('tm-entered'));
    } else {
      gridCards.forEach((card, index) => {
        card.classList.add('tm-enter');
        card.style.transitionDelay = Math.min(index * 65, 320) + 'ms';
      });

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('tm-entered');
              window.setTimeout(() => {
                entry.target.style.transitionDelay = '0ms';
              }, 500);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );

      gridCards.forEach((card) => observer.observe(card));
    }

    // 3. Topic filter tabs
    const filterButtons = Array.from(showcase.querySelectorAll('[data-tm-filter]'));
    filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const topic = button.getAttribute('data-tm-filter');
        filterButtons.forEach((btn) => {
          const active = btn === button;
          btn.classList.toggle('is-active', active);
          btn.setAttribute('aria-selected', active ? 'true' : 'false');
        });

        let visibleIndex = 0;
        gridCards.forEach((card) => {
          const cardTopic = card.getAttribute('data-topic');
          const show = topic === 'all' || cardTopic === topic;
          card.hidden = !show;
          if (show) {
            card.classList.remove('tm-entered');
            card.style.transitionDelay = Math.min(visibleIndex * 55, 240) + 'ms';
            visibleIndex += 1;
            window.requestAnimationFrame(() => {
              card.classList.add('tm-entered');
            });
          }
        });
      });
    });

    // 4. Featured Carousel / Slider
    const carousel = showcase.querySelector('[data-tm-carousel]');
    if (carousel) {
      const slidesData = gridCards.map((card) => card.cloneNode(true));
      slidesData.forEach((node) => {
        node.hidden = false;
        node.classList.remove('tm-enter', 'tm-entered');
        node.classList.add('tm-card-featured');
        node.style.transitionDelay = '0ms';
        node.removeAttribute('id');
      });

      const stage = carousel.querySelector('[data-tm-stage]');
      const counter = carousel.querySelector('[data-tm-counter]');
      const dotsWrap = carousel.querySelector('[data-tm-dots]');
      const prevBtn = carousel.querySelector('[data-tm-prev]');
      const nextBtn = carousel.querySelector('[data-tm-next]');
      const togglePlayBtn = carousel.querySelector('[data-tm-autoplay]');

      let activeIndex = 0;
      let isPaused = false;
      let timer = null;
      let isTransitioning = false;
      let touchStartX = 0;

      const dots = Array.from(dotsWrap ? dotsWrap.querySelectorAll('[data-tm-dot]') : []);

      function updateMeta() {
        if (counter) {
          counter.textContent = activeIndex + 1 + ' / ' + slidesData.length;
        }
        dots.forEach((dot, idx) => {
          const active = idx === activeIndex;
          dot.classList.toggle('is-active', active);
          if (active) dot.setAttribute('aria-current', 'true');
          else dot.removeAttribute('aria-current');
        });
      }

      function renderSlide(nextIndex, direction) {
        if (!stage || slidesData.length === 0 || isTransitioning) return;
        const wrapped = ((nextIndex % slidesData.length) + slidesData.length) % slidesData.length;
        if (wrapped === activeIndex && stage.children.length > 0) return;

        if (prefersReducedMotion || stage.children.length === 0) {
          activeIndex = wrapped;
          stage.innerHTML = '';
          stage.appendChild(slidesData[activeIndex].cloneNode(true));
          updateMeta();
          return;
        }

        isTransitioning = true;
        const leaveClass = direction >= 0 ? 'is-leaving-next' : 'is-leaving-prev';
        const enterClass = direction >= 0 ? 'is-entering-next' : 'is-entering-prev';

        stage.classList.add(leaveClass);
        window.setTimeout(() => {
          activeIndex = wrapped;
          stage.classList.remove(leaveClass);
          stage.classList.add(enterClass);
          stage.innerHTML = '';
          stage.appendChild(slidesData[activeIndex].cloneNode(true));
          updateMeta();

          window.requestAnimationFrame(() => {
            window.requestAnimationFrame(() => {
              stage.classList.remove(enterClass);
              isTransitioning = false;
            });
          });
        }, 190);
      }

      function startAutoplay() {
        stopAutoplay();
        if (isPaused || slidesData.length <= 1) return;
        timer = window.setInterval(() => {
          renderSlide(activeIndex + 1, 1);
        }, 5500);
      }

      function stopAutoplay() {
        if (timer) {
          window.clearInterval(timer);
          timer = null;
        }
      }

      if (prevBtn) {
        prevBtn.addEventListener('click', () => {
          renderSlide(activeIndex - 1, -1);
          startAutoplay();
        });
      }

      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          renderSlide(activeIndex + 1, 1);
          startAutoplay();
        });
      }

      if (togglePlayBtn) {
        const playIcon = togglePlayBtn.querySelector('[data-icon-play]');
        const pauseIcon = togglePlayBtn.querySelector('[data-icon-pause]');
        togglePlayBtn.addEventListener('click', () => {
          isPaused = !isPaused;
          togglePlayBtn.setAttribute(
            'aria-label',
            isPaused ? 'Resume slider autoplay' : 'Pause slider autoplay'
          );
          if (playIcon && pauseIcon) {
            playIcon.hidden = !isPaused;
            pauseIcon.hidden = isPaused;
          }
          if (isPaused) stopAutoplay();
          else startAutoplay();
        });
      }

      dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => {
          const dir = idx >= activeIndex ? 1 : -1;
          renderSlide(idx, dir);
          startAutoplay();
        });
      });

      carousel.addEventListener('mouseenter', stopAutoplay);
      carousel.addEventListener('mouseleave', startAutoplay);
      carousel.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowRight') {
          renderSlide(activeIndex + (isRtl ? -1 : 1), isRtl ? -1 : 1);
          startAutoplay();
        } else if (event.key === 'ArrowLeft') {
          renderSlide(activeIndex + (isRtl ? 1 : -1), isRtl ? 1 : -1);
          startAutoplay();
        }
      });

      carousel.addEventListener(
        'touchstart',
        (event) => {
          touchStartX = event.changedTouches[0].clientX;
        },
        { passive: true }
      );
      carousel.addEventListener(
        'touchend',
        (event) => {
          const deltaX = event.changedTouches[0].clientX - touchStartX;
          if (Math.abs(deltaX) > 45) {
            const nextDir = deltaX < 0 ? 1 : -1;
            renderSlide(activeIndex + nextDir, nextDir);
            startAutoplay();
          }
        },
        { passive: true }
      );

      renderSlide(0, 1);
      startAutoplay();
    }

    // 5. Highlight target testimonial card when navigated via #hash
    function highlightFromHash() {
      const hashId = decodeURIComponent(window.location.hash.slice(1));
      if (!hashId) return;
      const target = document.getElementById(hashId);
      if (!target || !target.classList.contains('tm-card')) return;
      target.hidden = false;
      target.classList.add('tm-entered', 'tm-flash');
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(() => target.classList.remove('tm-flash'), 1800);
    }

    highlightFromHash();
    window.addEventListener('hashchange', highlightFromHash);
  }

  // Lightweight mobile drawer toggle fallback (since Next.js bundle is stripped on static testimonials page)
  function initMobileMenuFallback() {
    const toggleBtn = document.querySelector('button[aria-controls="mobile-menu"]');
    if (!toggleBtn || toggleBtn.dataset.tmMenuBound) return;
    toggleBtn.dataset.tmMenuBound = 'true';
    const isAr = document.documentElement.lang === 'ar';
    let drawer = null;

    function closeDrawer() {
      if (!drawer) return;
      drawer.remove();
      drawer = null;
      toggleBtn.setAttribute('aria-expanded', 'false');
    }

    toggleBtn.addEventListener('click', () => {
      if (drawer) {
        closeDrawer();
        return;
      }
      toggleBtn.setAttribute('aria-expanded', 'true');
      drawer = document.createElement('div');
      drawer.id = 'mobile-menu';
      drawer.className =
        'fixed inset-x-0 top-14 sm:top-20 z-50 border-b border-border bg-card/95 backdrop-blur-xl p-4 lg:hidden';
      const prefix = isAr ? '/ar' : '';
      const links = isAr
        ? [
            ['الرئيسية', prefix || '/'],
            ['نبذة عني', '/ar/about'],
            ['المسيرة المهنية', '/ar/career'],
            ['المشاريع', '/ar/projects'],
            ['الإنجازات', '/ar/achievements'],
            ['آراء وتوصيات', '/ar/testimonials'],
            ['تواصل معي', '/ar/contact'],
          ]
        : [
            ['Home', '/'],
            ['About', '/about'],
            ['Career', '/career'],
            ['Projects', '/projects'],
            ['Achievements', '/achievements'],
            ['Testimonials', '/testimonials'],
            ['Contact', '/contact'],
          ];
      drawer.innerHTML =
        '<nav class="flex flex-col gap-1.5">' +
        links
          .map(
            ([label, href]) =>
              '<a href="' +
              href +
              '" class="rounded-lg px-3 py-2 text-sm font-medium text-foreground/85 hover:bg-secondary hover:text-foreground">' +
              label +
              '</a>'
          )
          .join('') +
        '<a href="https://drive.google.com/file/d/1pMR0NUNj_thyRe5dYeTtWacqOOxhB4St/view?usp=drivesdk" target="_blank" rel="noopener noreferrer" class="mt-2 rounded-lg border border-border bg-secondary/40 px-3 py-2 text-sm font-medium text-foreground">' +
        (isAr ? 'تحميل السيرة الذاتية' : 'Download Resume') +
        '</a>' +
        '</nav>';
      document.body.appendChild(drawer);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      initTestimonialsShowcase();
      initMobileMenuFallback();
    });
  } else {
    initTestimonialsShowcase();
    initMobileMenuFallback();
  }
})();
