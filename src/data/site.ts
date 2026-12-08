import type { Locale } from '@/types/portfolio';

export interface NavItem {
  key: 'home' | 'about' | 'career' | 'projects' | 'achievements' | 'contact';
  label: string;
  href: string;
}

export interface MobileNavItem {
  label: string;
  href: string;
}

export interface SiteLocaleCopy {
  name: string;
  handle: string;
  verifiedLabel: string;
  skipToContent: string;
  toggleMenuLabel: string;
  viewProfileLabel: string;
  profileLightboxCaption: string;
  closeLabel: string;
  switchToDarkLabel: string;
  switchToLightLabel: string;
  resumeLabel: string;
  resumeUrl: string;
  copyright: string;
  navItems: NavItem[];
  mobileNavItems: MobileNavItem[];
}

export const SITE_DATA: Record<Locale, SiteLocaleCopy> = {
  en: {
    name: 'Ashraf Khan',
    handle: '@ashrafkhan',
    verifiedLabel: 'Verified',
    skipToContent: 'Skip to main content',
    toggleMenuLabel: 'Toggle menu',
    viewProfileLabel: 'View profile photo',
    profileLightboxCaption: 'Ashraf Khan · Full-Stack Developer',
    closeLabel: 'Close',
    switchToDarkLabel: 'Switch to dark theme',
    switchToLightLabel: 'Switch to light theme',
    resumeLabel: 'Download Resume',
    resumeUrl:
      'https://drive.google.com/file/d/1pMR0NUNj_thyRe5dYeTtWacqOOxhB4St/view?usp=drivesdk',
    copyright: '© 2026. All rights reserved.',
    navItems: [
      { key: 'home', label: 'Home', href: '/' },
      { key: 'about', label: 'About', href: '/about' },
      { key: 'career', label: 'Career', href: '/career' },
      { key: 'projects', label: 'Projects', href: '/projects' },
      { key: 'achievements', label: 'Achievements', href: '/achievements' },
      { key: 'contact', label: 'Contact', href: '/contact' },
    ],
    mobileNavItems: [
      { label: 'Home', href: '/' },
      { label: 'About', href: '/about' },
      { label: 'Career', href: '/career' },
      { label: 'Projects', href: '/projects' },
      { label: 'Achievements', href: '/achievements' },
      { label: 'Testimonials', href: '/testimonials' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  ar: {
    name: 'أشرف خان',
    handle: '@ashrafkhan',
    verifiedLabel: 'موثق',
    skipToContent: 'انتقل إلى المحتوى الرئيسي',
    toggleMenuLabel: 'تبديل القائمة',
    viewProfileLabel: 'عرض الصورة الشخصية',
    profileLightboxCaption: 'أشرف خان · مطوّر Full-Stack',
    closeLabel: 'إغلاق',
    switchToDarkLabel: 'التبديل إلى المظهر الداكن',
    switchToLightLabel: 'التبديل إلى المظهر الفاتح',
    resumeLabel: 'تحميل السيرة الذاتية',
    resumeUrl:
      'https://drive.google.com/file/d/1pMR0NUNj_thyRe5dYeTtWacqOOxhB4St/view?usp=drivesdk',
    copyright: '© 2026. جميع الحقوق محفوظة.',
    navItems: [
      { key: 'home', label: 'الرئيسية', href: '/ar' },
      { key: 'about', label: 'نبذة عني', href: '/ar/about' },
      { key: 'career', label: 'المسيرة المهنية', href: '/ar/career' },
      { key: 'projects', label: 'المشاريع', href: '/ar/projects' },
      { key: 'achievements', label: 'الإنجازات', href: '/ar/achievements' },
      { key: 'contact', label: 'تواصل معي', href: '/ar/contact' },
    ],
    mobileNavItems: [
      { label: 'الرئيسية', href: '/ar/' },
      { label: 'نبذة عني', href: '/ar/about' },
      { label: 'المسيرة المهنية', href: '/ar/career' },
      { label: 'المشاريع', href: '/ar/projects' },
      { label: 'الإنجازات', href: '/ar/achievements' },
      { label: 'آراء وتوصيات', href: '/ar/testimonials' },
      { label: 'تواصل معي', href: '/ar/contact' },
    ],
  },
};

export const PROFILE_IMAGE_SRC = '/assets/images/profile-ashraf.jpeg';
