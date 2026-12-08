'use client';

import React, { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CONTACT_DATA, CONTACT_EMAIL } from '@/data/contact';
import type { Locale } from '@/types/portfolio';
import styles from './ContactForm.module.css';

interface ContactFormProps {
  locale: Locale;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface StatusState {
  type: 'error' | 'success';
  title?: string;
  desc?: string;
  text?: string;
}

export function ContactForm({ locale }: ContactFormProps) {
  const { form: copy } = CONTACT_DATA[locale];
  const isAr = locale === 'ar';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState('');
  const [showErrors, setShowErrors] = useState(false);
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<StatusState | null>(null);
  const [spotlightOn, setSpotlightOn] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const nameOk = name.trim().length > 0;
  const emailOk = EMAIL_RE.test(email.trim());
  const msgOk = message.trim().length > 0;
  const allOk = nameOk && emailOk && msgOk;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    if (!spotlightOn) setSpotlightOn(true);
  };

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (sending) return;

    if (!allOk) {
      setShowErrors(true);
      setStatus({ type: 'error', text: copy.validationError });
      if (!nameOk) nameRef.current?.focus();
      else if (!emailOk) emailRef.current?.focus();
      else messageRef.current?.focus();
      return;
    }

    setSending(true);
    setStatus(null);

    try {
      const senderName = name.trim();
      const senderEmail = email.trim();
      const messageBody = message.trim();

      let result: {
        ok?: boolean;
        needsActivation?: boolean;
        savedLocally?: boolean;
        message?: string;
      } | null = null;

      try {
        const resp = await fetch('/api/contact', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: senderName,
            email: senderEmail,
            message: messageBody,
            botcheck,
          }),
        });
        const data = await resp.json();
        if (resp.ok && data.ok) {
          result = data;
        }
      } catch {
        result = null;
      }

      if (!result) {
        const directResp = await fetch(
          `https://formsubmit.co/ajax/${CONTACT_EMAIL}`,
          {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Accept: 'application/json',
            },
            body: JSON.stringify({
              name: senderName,
              email: senderEmail,
              _replyto: senderEmail,
              _subject: (isAr ? 'رسالة تواصل من ' : 'Portfolio Contact from ') + senderName,
              _captcha: 'false',
              message: messageBody,
            }),
          }
        );
        const directJson = await directResp.json();
        const msgText = String(directJson.message || '');
        const isOk = String(directJson.success).toLowerCase() === 'true';
        const needsAct = /activat/i.test(msgText);
        if (!isOk && !needsAct) {
          throw new Error(msgText || copy.genericError);
        }
        result = { ok: true, needsActivation: needsAct, message: msgText };
      }

      if (result.needsActivation) {
        setStatus({
          type: 'success',
          title: copy.activationTitle,
          desc: copy.activationDesc,
        });
      } else if (result.savedLocally) {
        setStatus({
          type: 'success',
          title: copy.savedLocallyTitle,
          desc: copy.savedLocallyDesc,
        });
      } else {
        setStatus({
          type: 'success',
          title: copy.sentTitle,
          desc: copy.sentDesc,
        });
      }

      setName('');
      setEmail('');
      setMessage('');
      setShowErrors(false);
    } catch (err) {
      setStatus({
        type: 'error',
        text: err instanceof Error && err.message ? err.message : copy.genericError,
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <div
      ref={cardRef}
      className={`${styles.card} border-border bg-card rounded-2xl border`}
      data-sending={sending ? 'true' : 'false'}
      data-spotlight={spotlightOn ? 'on' : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setSpotlightOn(false)}
    >
      <span aria-hidden="true" className={styles.spotFill} />
      <span aria-hidden="true" className={styles.spotEdge} />
      <span aria-hidden="true" className={styles.sweep} />

      <div className={styles.content}>
        <p aria-live="polite" className="sr-only" role="status">
          {status?.title || status?.text || ''}
        </p>
        <div className={styles.viewport}>
          <div className="relative px-5 pt-5 pb-3 sm:p-8">
            <form
              aria-busy={sending}
              aria-labelledby="contact-form-title"
              noValidate
              onSubmit={handleSubmit}
              onKeyDown={(e) => {
                if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                  e.preventDefault();
                  void handleSubmit();
                }
              }}
            >
              <header
                className={styles.enter}
                style={{ '--i': 0 } as React.CSSProperties}
              >
                <h2
                  className="text-foreground text-xl font-medium"
                  id="contact-form-title"
                >
                  {copy.title}
                </h2>
                <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed text-pretty">
                  {copy.description}
                </p>
              </header>

              <fieldset className="mt-7 min-w-0 transition-opacity duration-500">
                <div className="grid gap-x-4 gap-y-2 sm:grid-cols-2">
                  <div
                    className={styles.enter}
                    style={{ '--i': 1 } as React.CSSProperties}
                  >
                    <div
                      className={styles.field}
                      data-invalid={showErrors && !nameOk ? 'true' : 'false'}
                    >
                      <input
                        ref={nameRef}
                        autoComplete="name"
                        className={styles.control}
                        id="contact-name"
                        maxLength={80}
                        name="name"
                        placeholder=" "
                        required
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (status?.type === 'error') setStatus(null);
                        }}
                      />
                      <label className={styles.label} htmlFor="contact-name">
                        {copy.nameLabel}
                      </label>
                    </div>
                    <div className={styles.slot} />
                  </div>

                  <div
                    className={styles.enter}
                    style={{ '--i': 2 } as React.CSSProperties}
                  >
                    <div
                      className={styles.field}
                      data-invalid={showErrors && !emailOk ? 'true' : 'false'}
                    >
                      <input
                        ref={emailRef}
                        autoComplete="email"
                        className={`${styles.control} ${styles.ltrControl}`}
                        dir="ltr"
                        id="contact-email"
                        maxLength={254}
                        name="email"
                        placeholder=" "
                        required
                        spellCheck={false}
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (status?.type === 'error') setStatus(null);
                        }}
                      />
                      <label className={styles.label} htmlFor="contact-email">
                        {copy.emailLabel}
                      </label>
                    </div>
                    <div className={styles.slot} />
                  </div>
                </div>

                <div
                  className={`${styles.enter} mt-2`}
                  style={{ '--i': 3 } as React.CSSProperties}
                >
                  <div
                    className={`${styles.field} ${styles.fieldArea}`}
                    data-invalid={showErrors && !msgOk ? 'true' : 'false'}
                  >
                    <textarea
                      ref={messageRef}
                      className={`${styles.control} ${styles.controlArea}`}
                      id="contact-message"
                      maxLength={2000}
                      name="message"
                      placeholder=" "
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (status?.type === 'error') setStatus(null);
                      }}
                    />
                    <label className={styles.label} htmlFor="contact-message">
                      {copy.messageLabel}
                    </label>
                    <div className={styles.corner} />
                  </div>
                  <div className={styles.slot}>
                    <span
                      aria-hidden="true"
                      className={styles.counter}
                      data-near={message.length >= 1800 ? 'true' : 'false'}
                      style={{
                        opacity: message.length > 0 ? 1 : 0,
                        filter: message.length > 0 ? 'blur(0px)' : 'blur(3px)',
                      }}
                    >
                      {message.length} / 2000
                    </span>
                  </div>
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0 [clip:rect(0,0,0,0)]"
                >
                  <input
                    autoComplete="off"
                    name="botcheck"
                    tabIndex={-1}
                    type="text"
                    value={botcheck}
                    onChange={(e) => setBotcheck(e.target.value)}
                  />
                </div>
              </fieldset>

              <div
                className={`${styles.enter} mt-3 flex items-center justify-between gap-4 max-sm:justify-center`}
                style={{ '--i': 4 } as React.CSSProperties}
              >
                <p
                  className={`${styles.hint} hidden sm:block pointer-coarse:hidden`}
                >
                  <kbd dir="ltr">Ctrl + Enter</kbd> {copy.shortcutSuffix}
                </p>
                <div className="flex max-sm:w-full max-sm:justify-center">
                  <button
                    aria-disabled={!allOk || sending}
                    className={`${styles.submit} w-full px-6 sm:w-auto sm:min-w-44`}
                    data-tone={allOk && !sending ? 'awake' : 'dim'}
                    style={{
                      transition:
                        'background-color 450ms cubic-bezier(0.22, 1, 0.36, 1), color 450ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 450ms cubic-bezier(0.22, 1, 0.36, 1)',
                      borderRadius: '12px',
                    }}
                    type="submit"
                  >
                    <span className="flex items-center gap-2 whitespace-nowrap">
                      {sending ? copy.sendingLabel : copy.submitLabel}
                      {!sending && (
                        <ArrowUpRight
                          size={16}
                          className={styles.arrow}
                          aria-hidden="true"
                        />
                      )}
                    </span>
                  </button>
                </div>
              </div>

              <div
                className={styles.formError}
                role="alert"
                style={
                  status?.type === 'success' ? { color: 'inherit' } : undefined
                }
              >
                {status?.type === 'error' && status.text}
                {status?.type === 'success' && (
                  <div className="border-border bg-secondary/40 text-foreground mt-3 rounded-xl border px-4 py-3 text-start text-xs leading-relaxed sm:text-sm">
                    <p className="font-medium">{status.title}</p>
                    <p className="text-muted-foreground mt-1 text-xs">
                      {status.desc}
                    </p>
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
