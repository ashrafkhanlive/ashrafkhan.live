import React from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { CONTACT_DATA } from '@/data/contact';
import { PAGE_META } from '@/data/meta';
import { RiseIn } from '@/components/ui/RiseIn';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { JsonLd } from '@/components/ui/JsonLd';
import type { ContactChannel, Locale } from '@/types/portfolio';
import { ContactForm } from './ContactForm';
import { CopyButton } from './CopyButton';

interface ContactPageViewProps {
  locale: Locale;
}

function ChannelIcon({
  id,
  size,
}: {
  id: ContactChannel['id'];
  size: number;
}) {
  if (id === 'email') {
    return (
      <svg
        fill="currentColor"
        height={size}
        width={size}
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
      </svg>
    );
  }
  if (id === 'whatsapp') {
    return (
      <svg
        fill="currentColor"
        height={size}
        width={size}
        viewBox="0 0 16 16"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232" />
      </svg>
    );
  }
  if (id === 'linkedin') {
    return (
      <svg
        fill="currentColor"
        height={size}
        width={size}
        viewBox="0 0 16 16"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z" />
      </svg>
    );
  }
  return (
    <svg
      fill="currentColor"
      height={size}
      width={size}
      viewBox="0 0 16 16"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" />
    </svg>
  );
}

export function ContactPageView({ locale }: ContactPageViewProps) {
  const data = CONTACT_DATA[locale];
  const meta = PAGE_META[locale].contact;

  return (
    <>
      <JsonLd scripts={[...meta.headJsonLd, ...meta.mainJsonLd]} />
      <h1 className="text-2xl font-medium">{data.title}</h1>
      <p className="text-muted-foreground pt-2 border-foreground/20 mb-6 border-b border-dashed pb-6">
        {data.subtitle}
      </p>

      <div className="space-y-10">
        <div className="space-y-4">
          <ContactForm locale={locale} />
          <Link
            className="group text-muted-foreground hover:text-foreground focus-visible:outline-foreground/50! inline-flex items-center gap-1.5 rounded-sm text-sm transition-colors duration-300 focus-visible:outline-2! focus-visible:outline-offset-2!"
            href={data.testimonialsHref}
          >
            {data.testimonialsLinkLabel}
            <ArrowRight
              size={14}
              className="transition-[translate] duration-300 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <RiseIn delay="0s">
          <section aria-labelledby="contact-connect-heading" className="space-y-6">
            <div className="flex items-center gap-4">
              <span
                aria-hidden="true"
                className="border-foreground/20 h-0 flex-1 border-t border-dashed"
              />
              <h2
                className="text-muted-foreground shrink-0 text-sm"
                id="contact-connect-heading"
              >
                {data.connectHeading}
              </h2>
              <span
                aria-hidden="true"
                className="border-foreground/20 h-0 flex-1 border-t border-dashed"
              />
            </div>

            <div
              className="rise-in-group grid grid-cols-1 gap-6 md:grid-cols-2"
              style={{ '--rise-stagger': '0.05s' } as React.CSSProperties}
            >
              {data.channels.map((ch) => (
                <div key={ch.id} className="rise-in-item h-full">
                  <SpotlightCard
                    className={`flex h-full w-full flex-col rounded-md border-2 border-neutral-300 p-6 dark:border-neutral-700 ${ch.gradientClass}`}
                  >
                    <div className="absolute -top-14 -left-14 rotate-45 text-neutral-50/5">
                      <ChannelIcon id={ch.id} size={275} />
                    </div>
                    <div className={`${ch.textClass} z-10 flex flex-1 flex-col gap-y-5`}>
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0 space-y-2">
                          <h3 className="text-lg font-semibold tracking-wide">
                            {ch.title}
                          </h3>
                          <p className="text-xs">{ch.description}</p>
                        </div>
                        <div className="shrink-0 rounded-2xl border-4 border-white/50 bg-white/90 p-2 text-neutral-800 backdrop-blur-sm">
                          <ChannelIcon id={ch.id} size={35} />
                        </div>
                      </div>

                      <div className="mt-auto flex flex-wrap items-center gap-2">
                        <a
                          className={`${ch.buttonBgClass} group flex min-h-11 items-center justify-center gap-x-2 rounded-md px-5 py-3 text-black transition duration-300 hover:brightness-95 md:w-max`}
                          href={ch.href}
                          rel="noopener noreferrer"
                          target="_blank"
                        >
                          <p className="text-sm font-medium">
                            {ch.actionPrefix} <span>{ch.actionLabel}</span>
                          </p>
                          <ArrowUpRight
                            size={17}
                            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                            aria-hidden="true"
                          />
                        </a>

                        {ch.copyAriaLabel && ch.copyValue && (
                          <CopyButton
                            ariaLabel={ch.copyAriaLabel}
                            copiedLabel={data.copiedLabel}
                            value={ch.copyValue}
                            className={`${ch.textClass} flex size-11 min-h-11 cursor-pointer items-center justify-center rounded-md border border-white/25 bg-white/10 backdrop-blur-sm transition duration-300 hover:bg-white/20`}
                          />
                        )}
                      </div>
                    </div>
                  </SpotlightCard>
                </div>
              ))}
            </div>
          </section>
        </RiseIn>
      </div>
    </>
  );
}
