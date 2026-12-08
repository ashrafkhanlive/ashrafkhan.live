import React from 'react';
import type { Metadata, Viewport } from 'next';
import type { Locale } from '@/types/portfolio';
import { CustomCursor } from './CustomCursor';
import { PortfolioShell } from './PortfolioShell';
import { SITE_URL } from '@/lib/metadata';

const THEME_INIT_SCRIPT = `((a,b,c,d,e,f,g,h)=>{let i=document.documentElement,j=["light","dark"];function k(b){var c;(Array.isArray(a)?a:[a]).forEach(a=>{let c="class"===a,d=c&&f?e.map(a=>f[a]||a):e;c?(i.classList.remove(...d),i.classList.add(f&&f[b]?f[b]:b)):i.setAttribute(a,b)}),c=b,h&&j.includes(c)&&(i.style.colorScheme=c)}if(d)k(d);else try{let a=localStorage.getItem(b)||c,d=g&&"system"===a?window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light":a;k(d)}catch(a){}})("class","portfolio-theme","dark",null,["light","dark"],null,true,true)`;

export const sharedViewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f5f5f4' },
    { media: '(prefers-color-scheme: dark)', color: '#0b0e14' },
  ],
};

export const sharedRootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48', type: 'image/x-icon' },
      { url: '/icon0.svg', type: 'image/svg+xml' },
      { url: '/icon1.png', sizes: '96x96', type: 'image/png' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  appleWebApp: {
    capable: true,
    title: 'Ashraf Khan',
    statusBarStyle: 'black-translucent',
  },
};

export function RootDocument({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const isAr = locale === 'ar';

  return (
    <html
      lang={locale}
      dir={isAr ? 'rtl' : 'ltr'}
      className="dashboard dark"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body
        className={`${
          isAr ? 'font-ar' : 'font-en'
        } dashboard-body bg-background text-foreground overflow-y-auto`}
        suppressHydrationWarning
      >
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <CustomCursor />
        <PortfolioShell locale={locale}>{children}</PortfolioShell>
      </body>
    </html>
  );
}
