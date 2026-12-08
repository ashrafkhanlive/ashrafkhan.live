import React from 'react';
import Link from 'next/link';
import { ArrowRight, BadgeCheck, FileUser } from 'lucide-react';
import { SITE_DATA } from '@/data/site';
import type { Locale } from '@/types/portfolio';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ThemeToggle } from './ThemeToggle';
import { ProfileLightbox } from './ProfileLightbox';
import { SidebarNav } from './SidebarNav';
import { MobileMenuDrawer } from './MobileMenuDrawer';
import { LocaleSync } from './LocaleSync';
import { PageMotion } from './PageMotion';

interface PortfolioShellProps {
  locale: Locale;
  children: React.ReactNode;
}

export function PortfolioShell({ locale, children }: PortfolioShellProps) {
  const copy = SITE_DATA[locale];
  const homeHref = locale === 'ar' ? '/ar' : '/';

  return (
    <>
      <LocaleSync locale={locale} />
      <a
        href="#main-content"
        className="focus:bg-primary focus:text-background sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-100 focus:rounded focus:px-4 focus:py-2 focus:outline-none"
      >
        {copy.skipToContent}
      </a>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-1600 h-0.5"
      >
        <div className="bg-foreground/55 h-full w-0 rounded-e-full opacity-0" />
      </div>

      <div className="bg-background flex min-h-screen flex-col lg:h-screen lg:max-h-screen lg:overflow-hidden">
        <div className="h-12 shrink-0 sm:h-20 lg:hidden" aria-hidden="true" />
        <div className="main-container flex flex-1 flex-col px-3 sm:px-4 lg:h-full lg:min-h-0 lg:flex-row lg:gap-5 lg:px-6">
          {/* Mobile Header */}
          <header
            data-mobile-header="true"
            className="bg-card/80 border-border fixed top-0 right-0 left-0 z-40 flex h-14 items-center justify-between border-b px-3 backdrop-blur-md sm:h-20 sm:px-6 lg:hidden"
          >
            <div className="flex items-center gap-2 sm:gap-4">
              <MobileMenuDrawer locale={locale} />
              <ProfileLightbox
                locale={locale}
                size={44}
                buttonClassName="h-8 w-8 rounded-full focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none sm:h-11 sm:w-11 cursor-pointer"
              />
              <div className="flex flex-col gap-0 sm:gap-0.5">
                <div className="flex items-center gap-1 sm:gap-1.5">
                  <Link href={homeHref}>
                    <span className="text-sm font-semibold sm:text-base">
                      {copy.name}
                    </span>
                  </Link>
                  <span
                    role="img"
                    aria-label={copy.verifiedLabel}
                    data-cursor={copy.verifiedLabel}
                    className="flex items-center"
                  >
                    <BadgeCheck className="lucide lucide-badge-check h-[14px] w-[14px] text-blue-400 sm:h-4! sm:w-4!" />
                  </span>
                </div>
                <span
                  className="text-muted-foreground font-en text-xs sm:text-sm"
                  dir="ltr"
                >
                  {copy.handle}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-3">
              <span className="hidden min-[400px]:inline-flex">
                <LanguageSwitcher locale={locale} />
              </span>
              <ThemeToggle locale={locale} />
            </div>
          </header>

          {/* Desktop Sidebar */}
          <header className="hidden lg:flex lg:w-[215px] xl:w-[230px] lg:shrink-0 lg:flex-col lg:pt-4">
            <div className="z-10 flex flex-col py-8 transition-all duration-300">
              <div className="flex w-full grow items-center gap-4 lg:flex-col lg:gap-0.5">
                <ProfileLightbox
                  locale={locale}
                  size={90}
                  buttonClassName="rounded-full focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none cursor-pointer"
                />
                <div className="mt-1 flex items-center gap-2 lg:mt-4">
                  <Link href={homeHref}>
                    <p className="grow text-lg font-medium lg:text-xl">
                      {copy.name}
                    </p>
                  </Link>
                  <span
                    role="img"
                    aria-label={copy.verifiedLabel}
                    data-cursor={copy.verifiedLabel}
                    className="flex items-center"
                  >
                    <BadgeCheck className="lucide lucide-badge-check h-[18px] w-[18px] text-blue-400" />
                  </span>
                </div>
                <div
                  dir="ltr"
                  className="text-muted-foreground hover:text-foreground font-en hidden text-sm transition-all duration-300 lg:flex"
                >
                  {copy.handle}
                </div>
                <div className="hidden items-center gap-2 lg:mt-4 lg:flex">
                  <LanguageSwitcher locale={locale} />
                  <ThemeToggle locale={locale} />
                </div>
              </div>

              <div className="border-border my-4 border-t" />
              <SidebarNav locale={locale} />
              <div className="border-border my-4 border-t" />

              <a
                className="group border-border bg-secondary/40 text-foreground/85 hover:bg-secondary hover:text-foreground flex w-full cursor-pointer items-center gap-2 rounded-lg border px-4 text-start transition-colors duration-300 focus-visible:outline-foreground/50! focus-visible:outline-2! focus-visible:outline-offset-2! py-2"
                href={copy.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FileUser
                  className="lucide lucide-file-user h-5 w-5 shrink-0 transition-transform duration-300 group-hover:-rotate-12"
                  aria-hidden="true"
                />
                <span className="grow font-medium">{copy.resumeLabel}</span>
                <ArrowRight
                  className="lucide lucide-arrow-right h-4 w-4 text-muted-foreground group-hover:text-foreground shrink-0 transition-[translate,color] duration-300 group-hover:translate-x-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <div className="pt-4">
                <p className="font-sora text-muted-foreground text-center text-sm">
                  {copy.copyright}
                </p>
              </div>
            </div>
          </header>

          {/* Main Scrollable Content */}
          <main
            id="main-content"
            className="w-full min-w-0 flex-1 transition-all duration-300 lg:h-full lg:min-h-0 lg:overflow-y-auto lg:pt-4"
          >
            <div className="main-container">
              <div className="mt-6 p-4 sm:mt-0 sm:p-6 lg:ps-6 lg:pe-4 lg:py-8">
                <PageMotion>{children}</PageMotion>
              </div>
            </div>
          </main>
        </div>
      </div>
    </>
  );
}
