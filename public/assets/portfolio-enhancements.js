/* Portfolio client-side enhancements (shared by local dev and Vercel static deploy) */

// --- skills_script ---
(function () {
  function initSkills() {
    const allButton = Array.from(document.querySelectorAll('button')).find((button) => {
      const t = button.textContent.trim();
      return t.startsWith('All') || t.startsWith('الكل');
    });
    if (!allButton) return;

    const filterContainer = allButton.parentElement;
    if (!filterContainer) return;
    const cardContainer = filterContainer.nextElementSibling;
    if (!cardContainer) return;

    const isAr = document.documentElement.lang === 'ar';
    const buttons = Array.from(filterContainer.querySelectorAll('button'));
    const cardName = (card) => {
      if (card.dataset && card.dataset.skill) return card.dataset.skill;
      return card.textContent.replace(/\s+/g, ' ').trim();
    };
    const existingCards = new Map();
    cardContainer.querySelectorAll(':scope > div').forEach((card) => {
      existingCards.set(cardName(card), card);
    });

    const categories = {
      All: null,
      Main: ['JavaScript', 'TypeScript', 'React.js', 'Next.js', 'Java', 'Spring Boot'],
      Frontend: ['HTML', 'CSS', 'Bootstrap', 'Tailwind CSS', 'JavaScript', 'TypeScript', 'React.js', 'React Table', 'React Hook Form', 'React Router', 'Vite', 'Redux', 'Next.js', 'Framer Motion', 'Radix UI', '@dnd-kit', 'jQuery'],
      Backend: ['Prisma', 'PHP', 'Laravel', 'Drizzle', 'Java', 'Spring Boot'],
      Database: ['PostgreSQL', 'MySQL', 'SQLite', 'MongoDB', 'Firebase', 'Supabase'],
      Tools: ['Docker', 'AI', 'npm', 'Yarn', 'GitHub', 'Sentry']
    };

    const labelAliases = {
      All: ['All', 'الكل'],
      Main: ['Main', 'الأساسية'],
      Frontend: ['Frontend'],
      Backend: ['Backend'],
      Database: ['Database', 'قواعد البيانات'],
      Tools: ['Tools', 'الأدوات']
    };

    function resolveCategoryKey(button) {
      const text = button.textContent.trim();
      for (const [key, aliases] of Object.entries(labelAliases)) {
        if (aliases.some((alias) => text.startsWith(alias))) return key;
      }
      return null;
    }

    function setCount(key, count) {
      const button = buttons.find((item) => resolveCategoryKey(item) === key);
      const badge = button && button.querySelector('span');
      if (badge) badge.textContent = String(count);
    }

    const icons = {
      Java: '<svg viewBox="0 0 24 24" class="h-4 w-4 shrink-0" fill="none" stroke="#ea580c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" x2="6" y1="2" y2="4"/><line x1="10" x2="10" y1="2" y2="4"/><line x1="14" x2="14" y1="2" y2="4"/></svg>',
      'Spring Boot': '<svg viewBox="0 0 24 24" class="h-4 w-4 shrink-0" fill="#6db33f" aria-hidden="true"><path d="M20.2 3.8a15.3 15.3 0 0 0-3.1 2.4A9.9 9.9 0 0 0 12 4.8C6.5 4.8 2 9.3 2 14.8c0 2.5.9 4.8 2.4 6.5.2.2.5.3.8.2 4.1-1.3 8.1-4.1 10.6-7.6.2-.3.1-.7-.2-.9-.3-.2-.7-.1-.9.2-2.2 3-5.7 5.5-9.3 6.7-.9-1.4-1.4-3.1-1.4-4.9 0-4.4 3.6-8 8-8 1.6 0 3.1.5 4.3 1.3-1.9 2.2-4.6 4.1-7.8 5.2-.4.1-.6.5-.5.9.1.4.5.6.9.5 4.1-1.4 7.5-4 9.7-7 1.3 1.4 2.1 3.3 2.1 5.4 0 4.4-3.6 8-8 8-1 0-2-.2-2.9-.5-.4-.1-.8.1-.9.5-.1.4.1.8.5.9 1.1.4 2.2.6 3.3.6 5.5 0 10-4.5 10-10 0-3.7-2-6.9-5-8.6.9-.6 1.8-1 2.6-1.3.4-.1.6-.6.5-1-.2-.4-.6-.6-1-.4z"/></svg>'
    };

    function makeCard(name) {
      if (existingCards.has(name)) return;
      const wrapper = document.createElement('div');
      wrapper.dataset.skill = name;
      const iconHtml = icons[name] || ('<span class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-neutral-700 text-xs text-white">' + name.substring(0, 1) + '</span>');
      wrapper.innerHTML =
        '<div class="flex items-center gap-2 rounded-full border border-neutral-300 bg-neutral-100 px-4 py-2 shadow-sm dark:border-neutral-700 dark:bg-neutral-800">' +
        iconHtml + '<span class="text-sm whitespace-nowrap text-neutral-800 dark:text-neutral-200">' +
        name + '</span></div>';
      cardContainer.appendChild(wrapper);
      existingCards.set(name, wrapper);
    }

    makeCard('Java');
    makeCard('Spring Boot');
    setCount('All', cardContainer.querySelectorAll(':scope > div').length);
    setCount('Main', categories.Main.length);
    setCount('Backend', categories.Backend.length);

    function showCategory(key) {
      const names = categories[key];
      cardContainer.querySelectorAll(':scope > div').forEach((card) => {
        card.hidden = names !== null && !names.includes(cardName(card));
      });
      buttons.forEach((button) => {
        const active = resolveCategoryKey(button) === key;
        const badge = button.querySelector('span');
        if (active) {
          button.style.backgroundColor = '#a62e38';
          button.style.color = '#fff';
          button.style.border = '0';
          if (badge) badge.style.color = '#fff';
        } else {
          button.style.removeProperty('background-color');
          button.style.removeProperty('color');
          button.style.removeProperty('border');
          button.classList.add('border', 'border-neutral-300', 'text-neutral-600');
          if (badge) badge.style.removeProperty('color');
        }
      });
    }

    if (!window.__portfolioSkillsBound) {
      window.__portfolioSkillsBound = true;
      document.addEventListener('click', (event) => {
        const button = event.target.closest('button');
        if (!button) return;
        const key = resolveCategoryKey(button);
        if (key && button.closest('div') === filterContainer) showCategory(key);
      }, true);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initSkills);
  else initSkills();
})();

// --- achievement_card_modal_script ---
(function () {
  function initAchievementCardModal() {
    if (!document.querySelector('.rise-in-group')) return;
    const credentials = {
      'Full Stack Development Internship': 'https://drive.google.com/file/d/124DFwEpIq9ipZS-1DK9n3Y3bNjq7xCoZ/view?usp=sharing',
      'Software Engineer': 'https://www.hackerrank.com/certificates/2e527aa835fb',
      'Problem Solving': 'https://www.hackerrank.com/certificates/4883b8e392b9'
    };
    let backdrop = null;

    function closeModal() {
      if (!backdrop) return;
      backdrop.classList.add('opacity-0');
      backdrop.querySelector('section').classList.add('scale-95');
      window.setTimeout(() => {
        backdrop.remove();
        backdrop = null;
        document.body.style.overflow = '';
      }, 160);
    }

    function openModal(card) {
      const title = card.querySelector('h2');
      const name = title ? title.textContent.trim() : '';
      const credential = credentials[name];
      if (!credential) return;
      const isAr = document.documentElement.lang === 'ar';

      const image = card.querySelector('img');
      const organization = card.querySelector('p.text-xs');
      const date = card.querySelector('.border-t p');
      const badges = Array.from(card.querySelectorAll('.flex.flex-wrap.gap-2 span'));

      backdrop = document.createElement('div');
      backdrop.className = 'fixed inset-0 z-[100] flex items-center justify-center p-4 opacity-0 transition-opacity duration-150';
      backdrop.style.background = 'rgba(15, 23, 42, 0.18)';
      backdrop.setAttribute('role', 'presentation');

      const modal = document.createElement('section');
      modal.className = 'relative max-h-[82vh] w-full max-w-[420px] scale-95 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-2xl transition-transform duration-150 dark:border-neutral-700 dark:bg-neutral-950';
      modal.style.width = '420px';
      modal.style.maxWidth = 'calc(100vw - 32px)';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-label', name);

      const close = document.createElement('button');
      close.type = 'button';
      close.className = 'absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-neutral-200 bg-white text-xl leading-none text-neutral-700 shadow-md dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200';
      close.style.position = 'absolute';
      close.style.right = '12px';
      close.style.top = '12px';
      close.setAttribute('aria-label', isAr ? 'إغلاق' : 'Close');
      close.textContent = '×';
      close.addEventListener('click', closeModal);

      const visual = document.createElement('div');
      visual.className = 'flex items-center justify-center overflow-hidden border-b border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900';
      const imgSrc = image ? (image.getAttribute('src') || image.currentSrc) : '';
      if (imgSrc) {
        const preview = document.createElement('img');
        preview.src = imgSrc;
        preview.alt = name + ' certificate';
        preview.className = 'max-h-[52vh] w-full object-contain';
        preview.style.width = '100%';
        preview.style.height = 'auto';
        preview.style.maxHeight = '52vh';
        preview.style.objectFit = 'contain';
        preview.style.display = 'block';
        visual.appendChild(preview);
      }

      const details = document.createElement('div');
      details.className = 'p-5';
      details.innerHTML =
        '<h2 class="text-base font-semibold text-neutral-900 dark:text-neutral-100"></h2>' +
        '<p class="mt-1 text-xs text-neutral-500 dark:text-neutral-400"></p>' +
        '<div class="mt-3 flex flex-wrap gap-2"></div>' +
        '<div class="mt-3 border-t border-neutral-100 pt-3 dark:border-neutral-800">' +
          '<p class="text-[10px] uppercase text-neutral-500 dark:text-neutral-400"></p>' +
          '<p class="mt-3 text-[10px] uppercase text-neutral-500 dark:text-neutral-400">' + (isAr ? 'رابط الشهادة' : 'Credential URL') + '</p>' +
          '<a class="mt-1 block break-all text-xs text-[#a62e38] underline underline-offset-2 dark:text-red-400" target="_blank" rel="noopener noreferrer"></a>' +
          '<a class="mt-4 inline-flex w-full items-center justify-center rounded-lg bg-[#a62e38] px-4 py-2.5 text-sm font-medium text-white" target="_blank" rel="noopener noreferrer">' + (isAr ? 'عرض الشهادة' : 'Open credential') + '</a>' +
        '</div>';
      details.querySelector('h2').textContent = name;
      details.querySelectorAll('p')[0].textContent = organization ? organization.textContent.trim() : '';
      details.querySelectorAll('p')[1].textContent = date ? date.textContent.trim() : '';
      badges.forEach((badge) => {
        const item = document.createElement('span');
        item.className = 'rounded-full border border-neutral-300 bg-neutral-100 px-2 py-1 text-[10px] capitalize text-neutral-600 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300';
        item.textContent = badge.textContent.trim();
        details.querySelector('.flex.flex-wrap').appendChild(item);
      });
      const credentialLinks = details.querySelectorAll('a');
      credentialLinks.forEach((link) => {
        link.href = credential;
      });
      credentialLinks[0].textContent = credential;

      modal.appendChild(close);
      modal.appendChild(visual);
      modal.appendChild(details);
      backdrop.appendChild(modal);
      document.body.appendChild(backdrop);
      document.body.style.overflow = 'hidden';
      window.requestAnimationFrame(() => {
        backdrop.classList.remove('opacity-0');
        modal.classList.remove('scale-95');
        close.focus();
      });

      backdrop.addEventListener('click', (event) => {
        if (event.target === backdrop) closeModal();
      });
    }

    document.querySelectorAll('.rise-in-item').forEach((card) => {
      if (card.dataset.cardModal) return;
      card.dataset.cardModal = 'true';
      const title = card.querySelector('h2');
      const name = title ? title.textContent.trim() : '';
      if (!credentials[name]) return;
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-haspopup', 'dialog');
      card.style.cursor = 'pointer';
      card.addEventListener('click', () => openModal(card));
      card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openModal(card);
        }
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeModal();
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initAchievementCardModal);
  else initAchievementCardModal();
})();

// --- site_controls_script ---
(function () {
  function isThemeButton(button) {
    if (!button) return false;
    if (button.querySelector('svg.lucide-moon, svg.lucide-sun')) return true;
    const label = (button.textContent || '') + ' ' + (button.getAttribute('aria-label') || '') + ' ' + (button.getAttribute('data-cursor') || '');
    return /Switch to (dark|light) theme/i.test(label) || /التبديل إلى المظهر/.test(label);
  }

  function findThemeButtons() {
    return Array.from(document.querySelectorAll('button')).filter(isThemeButton);
  }

  function resolveStoredTheme() {
    let raw = 'light';
    try {
      raw = localStorage.getItem('portfolio-theme') || 'light';
    } catch (_) {}
    if (raw === 'dark' || raw === 'light') return raw;
    if (raw === 'system') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    return 'light';
  }

  function setTheme(theme) {
    const root = document.documentElement;
    root.classList.remove('dark', 'light');
    root.classList.add(theme);
    root.classList.toggle('dark', theme === 'dark');
    if (document.body) {
      document.body.classList.remove('dark', 'light');
      document.body.classList.add(theme);
    }
    root.style.colorScheme = theme;
    try { localStorage.setItem('portfolio-theme', theme); } catch (_) {}

    const isAr = root.lang === 'ar';
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    const nextLabel = isAr
      ? (nextTheme === 'dark' ? 'التبديل إلى المظهر الداكن' : 'التبديل إلى المظهر الفاتح')
      : ('Switch to ' + nextTheme + ' theme');

    findThemeButtons().forEach((button) => {
      button.setAttribute('aria-label', nextLabel);
      button.setAttribute('data-cursor', nextLabel);
    });
  }

  function initializeControls() {
    setTheme(resolveStoredTheme());

    const storedThemeGuard = () => {
      const target = resolveStoredTheme();
      if (document.documentElement.classList.contains('dark') !== (target === 'dark')) {
        setTheme(target);
      }
    };
    setInterval(storedThemeGuard, 250);

    if (!window.__portfolioControlsBound) {
      window.__portfolioControlsBound = true;

      document.addEventListener('click', (event) => {
        const themeButton = event.target.closest('button');
        if (themeButton && isThemeButton(themeButton)) {
          event.preventDefault();
          event.stopPropagation();
          event.stopImmediatePropagation();
          const isDark = document.documentElement.classList.contains('dark');
          setTheme(isDark ? 'light' : 'dark');
          return;
        }

        const languageButton = event.target.closest('button');
        if (!languageButton) return;
        const language = languageButton.textContent.trim();
        if (language !== 'EN' && language !== 'AR') return;

        const path = window.location.pathname;
        if (language === 'AR' && !path.startsWith('/ar')) {
          window.location.href = '/ar' + (path === '/' ? '/' : path);
        } else if (language === 'EN' && path.startsWith('/ar')) {
          const englishPath = path.slice(3) || '/';
          window.location.href = englishPath;
        }
      }, true);
    }
  }

  setTheme(resolveStoredTheme());

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeControls);
  } else {
    initializeControls();
  }
})();

// --- contact_form_script ---
(function () {
  if (window.__portfolioContactFormBound) return;
  window.__portfolioContactFormBound = true;

  const TARGET_EMAIL = 'ashrafkhan.connect@gmail.com';
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function initContactForm() {
    const title = document.getElementById('contact-form-title');
    if (!title) return;
    const form = title.closest('form');
    if (!form || form.dataset.gmailBound) return;
    form.dataset.gmailBound = 'true';

    const isAr = document.documentElement.lang === 'ar';
    const nameInput = form.querySelector('#contact-name, input[name="name"]');
    const emailInput = form.querySelector('#contact-email, input[name="email"]');
    const messageInput = form.querySelector('#contact-message, textarea[name="message"]');
    const submitBtn = form.querySelector('button[type="submit"]');
    const counter = form.querySelector('[class*="ContactForm-module__JtIhfa__counter"]');
    const formError = form.querySelector('[class*="ContactForm-module__JtIhfa__formError"]');
    const card = form.closest('[class*="ContactForm-module__JtIhfa__card"]');

    if (!nameInput || !emailInput || !messageInput || !submitBtn) return;

    if (card) {
      card.addEventListener('mousemove', (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', (event.clientX - rect.left) + 'px');
        card.style.setProperty('--my', (event.clientY - rect.top) + 'px');
      });
    }

    function fieldBox(input) {
      return input.closest('[data-invalid]');
    }

    function isValid() {
      const nameOk = nameInput.value.trim().length > 0;
      const emailOk = EMAIL_RE.test(emailInput.value.trim());
      const msgOk = messageInput.value.trim().length > 0;
      return { nameOk, emailOk, msgOk, allOk: nameOk && emailOk && msgOk };
    }

    function updateState(showErrors) {
      const state = isValid();
      const len = messageInput.value.length;
      if (counter) {
        counter.textContent = len + '/2000';
        counter.setAttribute('data-near', len >= 1800 ? 'true' : 'false');
        counter.style.opacity = len > 0 ? '1' : '0';
        counter.style.filter = len > 0 ? 'blur(0px)' : 'blur(3px)';
      }

      if (showErrors) {
        const nb = fieldBox(nameInput);
        const eb = fieldBox(emailInput);
        const mb = fieldBox(messageInput);
        if (nb) nb.setAttribute('data-invalid', state.nameOk ? 'false' : 'true');
        if (eb) eb.setAttribute('data-invalid', state.emailOk ? 'false' : 'true');
        if (mb) mb.setAttribute('data-invalid', state.msgOk ? 'false' : 'true');
      } else {
        [nameInput, emailInput, messageInput].forEach((inp) => {
          const box = fieldBox(inp);
          if (box && box.getAttribute('data-invalid') === 'true') {
            const ok = inp === emailInput ? EMAIL_RE.test(inp.value.trim()) : inp.value.trim().length > 0;
            if (ok) box.setAttribute('data-invalid', 'false');
          }
        });
      }

      submitBtn.setAttribute('data-tone', state.allOk ? 'awake' : 'dim');
      submitBtn.setAttribute('aria-disabled', state.allOk ? 'false' : 'true');
      return state;
    }

    [nameInput, emailInput, messageInput].forEach((inp) => {
      inp.addEventListener('input', () => {
        if (formError && formError.dataset.statusType === 'error') {
          formError.textContent = '';
          delete formError.dataset.statusType;
        }
        updateState(false);
      });
    });

    async function handleSend(event) {
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();

      if (form.getAttribute('aria-busy') === 'true') return;

      const state = updateState(true);
      if (!state.allOk) {
        if (formError) {
          formError.dataset.statusType = 'error';
          formError.style.color = '';
          formError.textContent = isAr
            ? 'يرجى إدخال الاسم والبريد الإلكتروني الصحيح والرسالة أولاً.'
            : 'Please enter your name, a valid email address, and your message.';
        }
        if (!state.nameOk) nameInput.focus();
        else if (!state.emailOk) emailInput.focus();
        else messageInput.focus();
        return;
      }

      const senderName = nameInput.value.trim();
      const senderEmail = emailInput.value.trim();
      const messageBody = messageInput.value.trim();
      const labelSpan = submitBtn.querySelector('span');
      const originalBtnHtml = labelSpan ? labelSpan.innerHTML : '';

      form.setAttribute('aria-busy', 'true');
      submitBtn.setAttribute('aria-disabled', 'true');
      if (labelSpan) {
        labelSpan.textContent = isAr ? 'جارٍ الإرسال...' : 'Sending...';
      }
      if (formError) {
        formError.textContent = '';
        delete formError.dataset.statusType;
      }

      try {
        let result = null;
        try {
          const resp = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
              name: senderName,
              email: senderEmail,
              message: messageBody,
              botcheck: ''
            })
          });
          result = await resp.json();
          if (!resp.ok || !result.ok) {
            result = null;
          }
        } catch (_) {
          result = null;
        }

        if (!result) {
          const directResp = await fetch('https://formsubmit.co/ajax/' + TARGET_EMAIL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify({
              name: senderName,
              email: senderEmail,
              _replyto: senderEmail,
              _subject: (isAr ? 'رسالة تواصل من ' : 'Portfolio Contact from ') + senderName,
              _captcha: 'false',
              message: messageBody
            })
          });
          const directJson = await directResp.json();
          const msgText = String(directJson.message || '');
          const isOk = String(directJson.success).toLowerCase() === 'true';
          const needsAct = /activat/i.test(msgText);
          if (!isOk && !needsAct) {
            throw new Error(msgText || 'Unable to send message right now.');
          }
          result = { ok: true, needsActivation: needsAct, message: msgText };
        }

        if (formError) {
          formError.dataset.statusType = 'success';
          formError.style.color = 'inherit';
          formError.innerHTML =
            '<div class="border-border bg-secondary/40 text-foreground mt-3 rounded-xl border px-4 py-3 text-xs leading-relaxed sm:text-sm">' +
              '<p class="font-medium"></p>' +
              '<p class="text-muted-foreground mt-1 text-xs"></p>' +
            '</div>';
          const ps = formError.querySelectorAll('p');
          if (result.needsActivation) {
            ps[0].textContent = isAr
              ? 'تم إرسال رسالة التفعيل إلى ' + TARGET_EMAIL + '.'
              : 'Activation email sent to ' + TARGET_EMAIL + '!';
            ps[1].textContent = isAr
              ? 'افتح بريدك الإلكتروني واضغط على رابط التفعيل (Activate Form) مرة واحدة فقط ليتم تسليم جميع الرسائل القادمة مباشرة.'
              : 'Open your inbox once and click "Activate Form" — after that, every message from this form is delivered directly.';
          } else if (result.savedLocally) {
            ps[0].textContent = isAr
              ? 'تم حفظ رسالتك محلياً بنجاح!'
              : 'Your message was saved locally!';
            ps[1].textContent = isAr
              ? 'تم تسجيل الرسالة في contact_messages.jsonl لأن خادم البريد غير متاح بدون اتصال.'
              : 'Logged in contact_messages.jsonl (external email relay is unavailable offline).';
          } else {
            ps[0].textContent = isAr
              ? 'تم إرسال رسالتك بنجاح إلى ' + TARGET_EMAIL + '!'
              : 'Your message has been sent directly to ' + TARGET_EMAIL + '!';
            ps[1].textContent = isAr
              ? 'شكراً لتواصلك، سأرد عليك قريباً.'
              : 'Thank you for reaching out. I will reply within 24 hours.';
          }
        }

        nameInput.value = '';
        emailInput.value = '';
        messageInput.value = '';
        updateState(false);
      } catch (err) {
        if (formError) {
          formError.dataset.statusType = 'error';
          formError.style.color = '';
          formError.textContent = isAr
            ? 'تعذر إرسال الرسالة حالياً. يرجى المحاولة مرة أخرى.'
            : (err && err.message ? err.message : 'Unable to send your message right now. Please try again.');
        }
      } finally {
        form.setAttribute('aria-busy', 'false');
        if (labelSpan && originalBtnHtml) {
          labelSpan.innerHTML = originalBtnHtml;
        }
        updateState(false);
      }
    }

    form.addEventListener('submit', handleSend, true);
    form.addEventListener('keydown', (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
        handleSend(event);
      }
    }, true);

    updateState(false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initContactForm);
  } else {
    initContactForm();
  }
})();

// --- floating_cursor_script ---
(function () {
  const isAr = document.documentElement.lang === 'ar';

  document.addEventListener('click', (event) => {
    const dragCard = event.target.closest('[draggable="false"][data-cursor]');
    if (!dragCard) return;
    const cursorAttr = dragCard.getAttribute('data-cursor') || '';
    if (cursorAttr !== 'Click or drag' && cursorAttr !== 'انقر أو اسحب') return;

    const image = dragCard.querySelector('img');
    if (!image) return;

    const match = (image.getAttribute('src') || '').match(/ashraf-(\d+)\.webp/);
    if (!match) return;
    const next = (Number(match[1]) % 4) + 1;
    const nextSrc = '/assets/images/ashraf-' + next + '.webp';
    image.setAttribute('src', nextSrc);
    image.setAttribute('srcset', nextSrc);

    const titles = isAr
      ? {
          1: 'أشرف خان يلتقط صورة في مرآة السيارة الجانبية',
          2: 'أشرف خان مبتسماً بنظارة وقميص داكن',
          3: 'أشرف خان بسترة داكنة',
          4: 'أشرف خان في الهواء الطلق ببدلة وقميص أبيض'
        }
      : {
          1: 'Ashraf Khan ',
          2: 'Ashraf Khan',
          3: 'Ashraf Khan ',
          4: 'Ashraf Khan '
        };
    image.setAttribute('alt', titles[next]);
  });

  if (!window.matchMedia('(pointer: fine)').matches) return;

  if (!document.getElementById('ac-cursor-styles')) {
    const acStyle = document.createElement('style');
    acStyle.id = 'ac-cursor-styles';
    acStyle.textContent = [
      '@media (pointer: fine) { html.ac-cursor-enabled, html.ac-cursor-enabled *, html.custom-cursor-active, html.custom-cursor-active * { cursor: none !important; } }',
      '#ac-cursor-root { position: fixed; left: 0; top: 0; z-index: 2147483647; pointer-events: none; will-change: transform; opacity: 0; transition: opacity 150ms ease; }',
      '#ac-cursor-root.is-visible { opacity: 1; }',
      '.ac-cursor-tilt { transform-origin: 4px 3px; transition: transform 120ms cubic-bezier(0.22, 1, 0.36, 1); will-change: transform; }',
      '.ac-cursor-art { transform-origin: 4px 3px; animation: ac-float 2.2s ease-in-out infinite; transition: transform 180ms cubic-bezier(0.34, 1.56, 0.64, 1), filter 180ms ease; filter: drop-shadow(0 3px 6px rgba(74, 55, 40, 0.24)); }',
      'html.dark .ac-cursor-art { filter: drop-shadow(0 3px 10px rgba(0, 0, 0, 0.55)) drop-shadow(0 0 6px rgba(167, 243, 208, 0.28)); }',
      '#ac-cursor-root.is-hovering .ac-cursor-art { animation: ac-hover-bounce 1.05s ease-in-out infinite; }',
      '#ac-cursor-root.is-clicking .ac-cursor-art { animation: none !important; transform: scale(0.84) rotate(-6deg) !important; transition-duration: 75ms; }',
      '.ac-arrow-fill { fill: #9BE5C4; stroke: #4A3728; stroke-width: 2.3; stroke-linecap: round; stroke-linejoin: round; transition: fill 200ms ease, stroke 200ms ease; }',
      'html.dark .ac-arrow-fill { fill: #A7F3D0; stroke: #182232; }',
      '#ac-cursor-root.is-hovering .ac-arrow-fill { fill: #FFB5C2; }',
      'html.dark #ac-cursor-root.is-hovering .ac-arrow-fill { fill: #FDA4AF; }',
      '.ac-arrow-rim { fill: none; stroke: rgba(255, 255, 255, 0.9); stroke-width: 4.2; stroke-linecap: round; stroke-linejoin: round; opacity: 0.72; }',
      'html.dark .ac-arrow-rim { stroke: rgba(255, 251, 235, 0.85); opacity: 0.82; }',
      '.ac-sparkle { opacity: 0; transform-origin: 26px 25px; transform: scale(0.4) rotate(-15deg); transition: opacity 180ms ease, transform 240ms cubic-bezier(0.34, 1.56, 0.64, 1); }',
      '#ac-cursor-root.is-hovering .ac-sparkle { opacity: 1; transform: scale(1) rotate(0deg); animation: ac-sparkle-twinkle 1.4s ease-in-out infinite; }',
      '#ac-cursor-pill { position: fixed; left: 0; top: 0; z-index: 2147483646; pointer-events: none; will-change: transform, opacity; opacity: 0; padding: 5px 12px; border-radius: 9999px; font-size: 12px; font-weight: 600; letter-spacing: 0.01em; line-height: 1.25; white-space: nowrap; transition: opacity 140ms ease, transform 90ms ease-out, background-color 180ms ease, color 180ms ease, border-color 180ms ease; box-shadow: 0 8px 20px rgba(74, 55, 40, 0.14); background-color: rgba(255, 253, 247, 0.96); color: #2B2118; border: 1.5px solid #E6D5C3; backdrop-filter: blur(8px); }',
      'html.dark #ac-cursor-pill { background-color: rgba(11, 14, 22, 0.96); color: #ffffff; border: 1.5px solid rgba(167, 243, 208, 0.45); box-shadow: 0 10px 26px rgba(0, 0, 0, 0.55); }',
      '.ac-click-puff { position: fixed; left: 0; top: 0; width: 22px; height: 22px; margin-left: -11px; margin-top: -11px; border-radius: 9999px; pointer-events: none; z-index: 2147483645; border: 2px solid #FFB5C2; background: radial-gradient(circle, rgba(253, 230, 138, 0.45) 0%, transparent 72%); animation: ac-click-pop 320ms cubic-bezier(0.22, 1, 0.36, 1) forwards; }',
      'html.dark .ac-click-puff { border-color: #A7F3D0; background: radial-gradient(circle, rgba(253, 164, 175, 0.42) 0%, transparent 72%); }',
      '@keyframes ac-float { 0%, 100% { transform: translateY(0px) scale(1); } 50% { transform: translateY(-2.5px) scale(1.015); } }',
      '@keyframes ac-hover-bounce { 0%, 100% { transform: translateY(0px) scale(1.16) rotate(-4deg); } 50% { transform: translateY(-3.5px) scale(1.22) rotate(-8deg); } }',
      '@keyframes ac-sparkle-twinkle { 0%, 100% { transform: scale(0.95) rotate(0deg); } 50% { transform: scale(1.18) rotate(18deg); } }',
      '@keyframes ac-click-pop { 0% { opacity: 0.95; transform: scale(0.45); } 100% { opacity: 0; transform: scale(1.85); } }',
      '@media (prefers-reduced-motion: reduce) { .ac-cursor-art, #ac-cursor-root.is-hovering .ac-cursor-art, #ac-cursor-root.is-hovering .ac-sparkle, .ac-click-puff { animation: none !important; } }'
    ].join(' ');
    document.head.appendChild(acStyle);
  }

  let cursorRoot = null;
  let tiltWrap = null;
  let pill = null;
  let raf = 0;
  let x = -9999;
  let y = -9999;
  let prevX = -9999;
  let tiltDeg = 0;
  let settleTimer = 0;
  let isHovering = false;
  let pillText = '';

  function ensureCursorDom() {
    if (cursorRoot) return;
    cursorRoot = document.createElement('div');
    cursorRoot.id = 'ac-cursor-root';
    cursorRoot.setAttribute('aria-hidden', 'true');
    cursorRoot.innerHTML =
      '<div class="ac-cursor-tilt"><div class="ac-cursor-art">' +
        '<svg width="34" height="34" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">' +
          '<path class="ac-arrow-rim" d="M5.5 4.2 C5.2 2.8, 6.8 1.9, 8.2 2.6 L28.4 13.4 C30.1 14.3, 29.8 16.9, 27.9 17.4 L19.6 19.6 C18.8 19.8, 18.2 20.4, 17.9 21.2 L14.8 29.1 C14.1 30.9, 11.5 30.8, 10.9 29.0 Z"/>' +
          '<path class="ac-arrow-fill" d="M5.5 4.2 C5.2 2.8, 6.8 1.9, 8.2 2.6 L28.4 13.4 C30.1 14.3, 29.8 16.9, 27.9 17.4 L19.6 19.6 C18.8 19.8, 18.2 20.4, 17.9 21.2 L14.8 29.1 C14.1 30.9, 11.5 30.8, 10.9 29.0 Z"/>' +
          '<path d="M9.1 5.6 C9.6 5.1, 10.4 5.2, 11.2 5.6 L19.2 10.0 C19.8 10.3, 19.6 11.2, 18.9 11.2 L12.0 11.5 C10.7 11.5, 9.7 10.6, 9.3 9.3 L8.7 6.8 C8.6 6.3, 8.7 5.9, 9.1 5.6 Z" fill="rgba(255,255,255,0.68)"/>' +
          '<path class="ac-sparkle" d="M26 20.5 L27.3 23.7 L30.5 25 L27.3 26.3 L26 29.5 L24.7 26.3 L21.5 25 L24.7 23.7 Z" fill="#FDE68A" stroke="#4A3728" stroke-width="1.2" stroke-linejoin="round"/>' +
        '</svg>' +
      '</div></div>';
    document.body.appendChild(cursorRoot);
    tiltWrap = cursorRoot.querySelector('.ac-cursor-tilt');

    pill = document.createElement('div');
    pill.id = 'ac-cursor-pill';
    pill.setAttribute('aria-hidden', 'true');
    document.body.appendChild(pill);
  }

  function getLabel(target) {
    if (!target || typeof target.closest !== 'function') return '';
    const cursorTarget = target.closest('[data-cursor]');
    if (cursorTarget) {
      const cursorLabel = cursorTarget.getAttribute('data-cursor');
      if (cursorLabel && cursorLabel !== 'Click or drag' && cursorLabel !== 'انقر أو اسحب') return cursorLabel;
    }

    const projectLink = target.closest('a[href^="/projects/"], a[href^="/ar/projects/"]');
    if (projectLink) {
      const heading = projectLink.querySelector('h2, h3');
      if (heading) return heading.textContent.trim();
      const text = projectLink.textContent.replace(/\s+/g, ' ').trim();
      if (text) return text;
      const slug = projectLink.pathname.split('/').filter(Boolean).pop();
      if (slug) return slug.split('-').map((part) => part.charAt(0).toUpperCase() + part.slice(1)).join(' ');
    }

    const dragCard = target.closest('[draggable="false"][data-cursor]');
    if (dragCard) {
      const cursorAttr = dragCard.getAttribute('data-cursor') || '';
      if (cursorAttr === 'Click or drag' || cursorAttr === 'انقر أو اسحب') {
        const image = dragCard.querySelector('img');
        const title = image && image.alt ? image.alt : '';
        return title ? title + ' • ' + cursorAttr : cursorAttr;
      }
    }
    return '';
  }

  function isInteractive(target) {
    if (!target || typeof target.closest !== 'function') return false;
    return !!target.closest('a, button, [role="button"], [role="tab"], input, textarea, select, summary, [data-cursor], .list-rise, .bg-card, [draggable="false"], .cursor-pointer');
  }

  function renderFrame() {
    raf = 0;
    if (!cursorRoot) return;
    cursorRoot.style.transform = 'translate3d(' + (x - 4) + 'px,' + (y - 3) + 'px,0)';
    if (tiltWrap) {
      tiltWrap.style.transform = 'rotate(' + tiltDeg.toFixed(1) + 'deg)';
    }
    if (pill && pillText) {
      const pw = pill.offsetWidth || 100;
      const ph = pill.offsetHeight || 28;
      const px = Math.min(Math.max(x + 22, 10), window.innerWidth - pw - 10);
      const py = Math.min(Math.max(y + 22, 10), window.innerHeight - ph - 10);
      pill.style.transform = 'translate3d(' + px + 'px,' + py + 'px,0)';
      pill.style.opacity = '1';
    } else if (pill) {
      pill.style.opacity = '0';
    }
  }

  function handleMove(event) {
    ensureCursorDom();
    document.documentElement.classList.add('ac-cursor-enabled');
    x = event.clientX;
    y = event.clientY;
    if (prevX !== -9999) {
      const dx = x - prevX;
      tiltDeg = Math.max(-14, Math.min(14, dx * 0.45));
    }
    prevX = x;
    if (settleTimer) clearTimeout(settleTimer);
    settleTimer = setTimeout(() => {
      tiltDeg = 0;
      if (tiltWrap) tiltWrap.style.transform = 'rotate(0deg)';
    }, 110);

    cursorRoot.classList.add('is-visible');
    const nextHover = isInteractive(event.target);
    if (nextHover !== isHovering) {
      isHovering = nextHover;
      cursorRoot.classList.toggle('is-hovering', isHovering);
    }

    const nextText = getLabel(event.target);
    if (nextText !== pillText) {
      pillText = nextText;
      if (pill) pill.textContent = pillText;
    }

    if (!raf) raf = requestAnimationFrame(renderFrame);
  }

  document.addEventListener('mousemove', handleMove, { passive: true });
  document.addEventListener('pointermove', handleMove, { passive: true });

  document.addEventListener('mousedown', (event) => {
    if (!cursorRoot) return;
    cursorRoot.classList.add('is-clicking');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const puff = document.createElement('div');
    puff.className = 'ac-click-puff';
    puff.style.transform = '';
    puff.style.left = event.clientX + 'px';
    puff.style.top = event.clientY + 'px';
    document.body.appendChild(puff);
    window.setTimeout(() => puff.remove(), 340);
  }, { passive: true });

  document.addEventListener('mouseup', () => {
    if (cursorRoot) cursorRoot.classList.remove('is-clicking');
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    document.documentElement.classList.remove('ac-cursor-enabled');
    if (cursorRoot) cursorRoot.classList.remove('is-visible', 'is-clicking');
    if (pill) pill.style.opacity = '0';
    prevX = -9999;
  });

  window.addEventListener('blur', () => {
    document.documentElement.classList.remove('ac-cursor-enabled');
    if (cursorRoot) cursorRoot.classList.remove('is-visible', 'is-clicking');
    if (pill) pill.style.opacity = '0';
    prevX = -9999;
  });

})();

// --- ui_enhancements_script ---
(function () {
  const isAr = document.documentElement.lang === 'ar';

  function initMobileMenu() {
    const toggleBtn = document.querySelector('button[aria-controls="mobile-menu"]');
    if (!toggleBtn || toggleBtn.dataset.tmMenuBound || toggleBtn.dataset.portfolioMenuBound) return;
    toggleBtn.dataset.portfolioMenuBound = 'true';
    let drawer = null;

    function closeDrawer() {
      if (!drawer) return;
      drawer.remove();
      drawer = null;
      toggleBtn.setAttribute('aria-expanded', 'false');
    }

    toggleBtn.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      if (drawer) {
        closeDrawer();
        return;
      }
      toggleBtn.setAttribute('aria-expanded', 'true');
      drawer = document.createElement('div');
      drawer.id = 'mobile-menu';
      drawer.className = 'fixed inset-x-0 top-14 sm:top-20 z-50 border-b border-border bg-card/95 backdrop-blur-xl p-4 lg:hidden';
      const links = isAr
        ? [
            ['الرئيسية', '/ar/'],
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
        links.map(([label, href]) =>
          '<a href="' + href + '" class="rounded-lg px-3 py-2 text-sm font-medium text-foreground/85 hover:bg-secondary hover:text-foreground">' + label + '</a>'
        ).join('') +
        '<a href="https://drive.google.com/file/d/1pMR0NUNj_thyRe5dYeTtWacqOOxhB4St/view?usp=drivesdk" target="_blank" rel="noopener noreferrer" class="mt-2 rounded-lg border border-border bg-secondary/40 px-3 py-2 text-sm font-medium text-foreground">' +
        (isAr ? 'تحميل السيرة الذاتية' : 'Download Resume') +
        '</a></nav>';
      document.body.appendChild(drawer);
    }, true);

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeDrawer();
    });
  }

  function initProfileLightbox() {
    if (window.__portfolioProfileLightboxBound) return;
    window.__portfolioProfileLightboxBound = true;

    let backdrop = null;
    function closeLightbox() {
      if (!backdrop) return;
      backdrop.remove();
      backdrop = null;
      document.body.style.overflow = '';
    }

    function openLightbox(src, alt) {
      closeLightbox();
      backdrop = document.createElement('div');
      backdrop.className = 'fixed inset-0 z-[120] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm';
      backdrop.setAttribute('role', 'presentation');

      const dialog = document.createElement('div');
      dialog.className = 'relative w-full max-w-sm overflow-hidden rounded-2xl border border-neutral-200 bg-white p-4 shadow-2xl dark:border-neutral-800 dark:bg-neutral-950';
      dialog.setAttribute('role', 'dialog');
      dialog.setAttribute('aria-modal', 'true');
      dialog.setAttribute('aria-label', alt || 'Ashraf Khan');

      const closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 bg-white text-lg text-neutral-700 shadow dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200';
      closeBtn.setAttribute('aria-label', isAr ? 'إغلاق' : 'Close');
      closeBtn.textContent = '×';
      closeBtn.addEventListener('click', closeLightbox);

      const img = document.createElement('img');
      img.src = src || '/assets/images/profile-ashraf.jpeg';
      img.alt = alt || (isAr ? 'أشرف خان' : 'Ashraf Khan');
      img.className = 'aspect-square w-full rounded-xl object-cover';

      const caption = document.createElement('p');
      caption.className = 'mt-3 text-center text-sm font-medium text-neutral-800 dark:text-neutral-200';
      caption.textContent = isAr ? 'أشرف خان · مطوّر Full-Stack' : 'Ashraf Khan · Full-Stack Developer';

      dialog.appendChild(closeBtn);
      dialog.appendChild(img);
      dialog.appendChild(caption);
      backdrop.appendChild(dialog);
      document.body.appendChild(backdrop);
      document.body.style.overflow = 'hidden';

      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeLightbox();
      });
    }

    document.addEventListener('click', (event) => {
      const btn = event.target.closest('button[aria-label="View profile photo"], button[aria-label="عرض الصورة الشخصية"]');
      if (!btn) return;
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      const img = btn.querySelector('img');
      openLightbox(img ? (img.getAttribute('src') || '/assets/images/profile-ashraf.jpeg') : '/assets/images/profile-ashraf.jpeg', img ? img.alt : 'Ashraf Khan');
    }, true);

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeLightbox();
    });
  }

  function initProjectCarousel() {
    const carousels = document.querySelectorAll('[role="group"][aria-roledescription="carousel"]');
    carousels.forEach((carousel) => {
      if (carousel.dataset.portfolioCarouselBound) return;
      carousel.dataset.portfolioCarouselBound = 'true';

      const tabs = Array.from(carousel.querySelectorAll('[role="tab"]'));
      if (!tabs.length) return;
      const mainImg = carousel.querySelector('div[draggable="false"] img') || carousel.querySelector('img');
      const counter = carousel.querySelector('span[dir="ltr"]');
      let index = Math.max(0, tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true'));

      function show(nextIdx) {
        index = ((nextIdx % tabs.length) + tabs.length) % tabs.length;
        const tabImg = tabs[index].querySelector('img');
        const nextSrc = tabImg ? (tabImg.getAttribute('src') || tabImg.currentSrc) : '';
        if (mainImg && nextSrc) {
          mainImg.setAttribute('src', nextSrc);
          mainImg.setAttribute('srcset', nextSrc);
          if (tabImg.alt) mainImg.setAttribute('alt', tabImg.alt);
        }
        if (counter) {
          counter.textContent = (index + 1) + ' / ' + tabs.length;
        }
        tabs.forEach((tab, idx) => {
          const active = idx === index;
          tab.setAttribute('aria-selected', active ? 'true' : 'false');
          tab.classList.toggle('ring-2', active);
          tab.classList.toggle('ring-primary', active);
          tab.classList.toggle('opacity-100', active);
          tab.classList.toggle('opacity-60', !active);
        });
      }

      const prevBtn = carousel.querySelector('button[aria-label="Previous screenshot"], button[aria-label="اللقطة السابقة"]');
      const nextBtn = carousel.querySelector('button[aria-label="Next screenshot"], button[aria-label="اللقطة التالية"]');
      if (prevBtn) {
        prevBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          show(index - 1);
        }, true);
      }
      if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          show(index + 1);
        }, true);
      }
      tabs.forEach((tab, idx) => {
        tab.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          show(idx);
        }, true);
      });

      const fsBtn = carousel.querySelector('button[aria-label="Open fullscreen"], button[aria-label*="ملء الشاشة"]');
      if (fsBtn && mainImg) {
        fsBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          const overlay = document.createElement('div');
          overlay.className = 'fixed inset-0 z-[120] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm';
          const close = () => overlay.remove();
          overlay.innerHTML = '<button type="button" aria-label="Close" class="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-2xl text-white hover:bg-white/25">×</button><img src="' + (mainImg.getAttribute('src') || mainImg.currentSrc) + '" alt="' + (mainImg.alt || '') + '" class="max-h-[90vh] max-w-[95vw] rounded-xl object-contain shadow-2xl"/>';
          overlay.addEventListener('click', (ev) => { if (ev.target === overlay || ev.target.tagName === 'BUTTON') close(); });
          document.addEventListener('keydown', function onKey(ev) { if (ev.key === 'Escape') { close(); document.removeEventListener('keydown', onKey); } });
          document.body.appendChild(overlay);
        }, true);
      }
    });
  }

  function initCopyEmail() {
    if (window.__portfolioCopyEmailBound) return;
    window.__portfolioCopyEmailBound = true;
    document.addEventListener('click', async (event) => {
      const btn = event.target.closest('button[aria-label="Copy email address"], button[aria-label="نسخ البريد الإلكتروني"]');
      if (!btn) return;
      event.preventDefault();
      event.stopPropagation();
      const email = 'ashrafkhan.connect@gmail.com';
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const ta = document.createElement('textarea');
          ta.value = email;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          document.execCommand('copy');
          ta.remove();
        }
        const origHtml = btn.innerHTML;
        const origCursor = btn.getAttribute('data-cursor');
        btn.setAttribute('data-cursor', isAr ? 'تم النسخ!' : 'Copied!');
        btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';
        window.setTimeout(() => {
          btn.innerHTML = origHtml;
          if (origCursor) btn.setAttribute('data-cursor', origCursor);
        }, 1800);
      } catch (_) {}
    }, true);
  }

  function slugifyTitle(title) {
    return String(title || '')
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  }

  function initProjectSlugRouting() {
    const links = document.querySelectorAll('a[href^="/projects/"], a[href^="/ar/projects/"]');
    links.forEach((link) => {
      const href = link.getAttribute('href') || '';
      const m = href.match(new RegExp('^(/ar)?/projects/([^/?#]+)/?$'));
      if (!m) return;
      const prefix = m[1] || '';
      let rawTitle = '';
      if (link.classList.contains('group/chip')) {
        const chipName = link.querySelector('.font-medium');
        rawTitle = chipName ? chipName.textContent : '';
      } else {
        const card = link.closest('.rise-in-item, [class*="rounded-2xl"]') || link.parentElement;
        const heading = card ? card.querySelector('h2') : null;
        const img = link.querySelector('img[alt]') || (card ? card.querySelector('img[alt]') : null);
        rawTitle = (heading && heading.textContent) || link.getAttribute('data-cursor') || (img && img.getAttribute('alt')) || '';
      }
      if (!rawTitle || rawTitle.includes(': screenshot') || rawTitle.includes(': لقطة')) return;
      const slug = slugifyTitle(rawTitle);
      if (slug) {
        link.setAttribute('href', prefix + '/projects/' + slug);
      }
    });
  }

  function initDarkHoverStates() {
    if (!document.getElementById('portfolio-dark-hover-styles')) {
      const style = document.createElement('style');
      style.id = 'portfolio-dark-hover-styles';
      style.textContent = [
        '.list-rise > a[data-cursor] .bg-secondary { border: 1px solid transparent; transition: transform 220ms ease, border-color 220ms ease, box-shadow 220ms ease; }',
        'html.dark .list-rise > a[data-cursor]:hover .bg-secondary { border-color: rgba(255,255,255,0.28); transform: translateY(-2px) scale(1.02); box-shadow: 0 10px 28px rgba(0,0,0,0.55); }',
        'html:not(.dark) .list-rise > a[data-cursor]:hover .bg-secondary { border-color: rgba(23,23,23,0.18); transform: translateY(-2px) scale(1.02); box-shadow: 0 10px 24px rgba(0,0,0,0.12); }',
        '.list-rise > a[data-cursor] .showcase-hover-overlay { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; padding: 6px; text-align: center; font-size: 11px; font-weight: 600; opacity: 0; transition: opacity 200ms ease; pointer-events: none; border-radius: inherit; }',
        'html.dark .list-rise > a[data-cursor] .showcase-hover-overlay { background: rgba(9, 12, 18, 0.92); color: #ffffff; backdrop-filter: blur(4px); }',
        'html:not(.dark) .list-rise > a[data-cursor] .showcase-hover-overlay { background: rgba(23, 23, 23, 0.88); color: #fafafa; backdrop-filter: blur(4px); }',
        '.list-rise > a[data-cursor]:hover .showcase-hover-overlay, .list-rise > a[data-cursor]:focus-visible .showcase-hover-overlay { opacity: 1; }'
      ].join(' ');
      document.head.appendChild(style);
    }

    document.querySelectorAll('.list-rise > a[data-cursor]').forEach((link) => {
      const box = link.querySelector('.relative.aspect-video');
      if (!box || box.querySelector('.showcase-hover-overlay')) return;
      const overlay = document.createElement('div');
      overlay.className = 'showcase-hover-overlay';
      overlay.textContent = link.getAttribute('data-cursor') || '';
      box.appendChild(overlay);
    });

    document.querySelectorAll('.bg-card').forEach((card) => {
      if (card.dataset.spotlightBound) return;
      const spot = card.querySelector(':scope > .pointer-events-none');
      if (!spot) return;
      card.dataset.spotlightBound = 'true';
      card.addEventListener('mousemove', (ev) => {
        const rect = card.getBoundingClientRect();
        const cx = Math.round(ev.clientX - rect.left);
        const cy = Math.round(ev.clientY - rect.top);
        const isDark = document.documentElement.classList.contains('dark');
        const glow = isDark ? 'rgba(255, 255, 255, 0.14)' : 'rgba(120, 113, 108, 0.14)';
        spot.style.background = 'radial-gradient(360px circle at ' + cx + 'px ' + cy + 'px, ' + glow + ', transparent 78%)';
        spot.style.opacity = '1';
      }, { passive: true });
      card.addEventListener('mouseleave', () => {
        spot.style.opacity = '0';
      }, { passive: true });
    });
  }

  function initAll() {
    initMobileMenu();
    initProfileLightbox();
    initProjectCarousel();
    initCopyEmail();
    initProjectSlugRouting();
    initDarkHoverStates();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initAll);
  else initAll();
})();
