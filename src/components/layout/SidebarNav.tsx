'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Award, BookOpen, Briefcase, FolderOpen, House, User } from 'lucide-react';
import { SITE_DATA, type NavItem } from '@/data/site';
import type { Locale } from '@/types/portfolio';

interface SidebarNavProps {
  locale: Locale;
}

const ICONS: Record<NavItem['key'], React.ComponentType<{ className?: string; size?: number }>> = {
  home: House,
  about: User,
  career: Briefcase,
  projects: FolderOpen,
  achievements: Award,
  contact: BookOpen,
};

export function SidebarNav({ locale }: SidebarNavProps) {
  const pathname = usePathname() || '/';
  const { navItems } = SITE_DATA[locale];

  return (
    <nav className="flex flex-col gap-y-1">
      {navItems.map((item) => {
        const Icon = ICONS[item.key];
        const isHome = item.key === 'home';
        const isActive = isHome
          ? pathname === item.href || (locale === 'ar' && pathname === '/ar/')
          : pathname === item.href || pathname.startsWith(`${item.href}/`);

        return (
          <Link key={item.href} href={item.href}>
            <div
              className={`flex items-center gap-2 py-2 px-4 text-foreground/70 hover:text-foreground rounded-lg group ${
                isActive
                  ? 'bg-secondary text-foreground'
                  : 'hover:lg:bg-secondary hover:lg:rounded-lg lg:hover:scale-105 lg:transition-all lg:duration-300'
              }`}
            >
              <div className="transition-all duration-300 group-hover:-rotate-12">
                <Icon size={20} />
              </div>
              <div className="flex-grow">{item.label}</div>
            </div>
          </Link>
        );
      })}
    </nav>
  );
}
