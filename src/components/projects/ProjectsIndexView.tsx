import React from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  GraduationCap,
  MoveRight,
  Pin,
} from 'lucide-react';
import { PROJECTS_DATA, PROJECTS_PAGE_COPY } from '@/data/projects';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { SvgIcon } from '@/components/ui/SvgIcon';
import { JsonLd } from '@/components/ui/JsonLd';
import type { Locale } from '@/types/portfolio';

interface ProjectsIndexViewProps {
  locale: Locale;
}

function ChipSectionIcon({ href }: { href: string }) {
  if (href.includes('education')) {
    return <GraduationCap size={11} />;
  }
  if (href.includes('achievements')) {
    return <Award size={11} />;
  }
  return <Briefcase size={11} />;
}

export function ProjectsIndexView({ locale }: ProjectsIndexViewProps) {
  const copy = PROJECTS_PAGE_COPY[locale];
  const projects = PROJECTS_DATA[locale];
  const prefix = locale === 'ar' ? '/ar' : '';

  return (
    <>
      <JsonLd scripts={[...copy.meta.headJsonLd, ...copy.meta.mainJsonLd]} />
      <h1 className="text-2xl font-medium">{copy.title}</h1>
      <p className="text-muted-foreground pt-2 border-foreground/20 mb-6 border-b border-dashed pb-6">
        {copy.subtitle}
      </p>

      <div
        className="rise-in-group grid grid-cols-1 gap-6 md:grid-cols-2"
        style={{ '--rise-stagger': '0.06s' } as React.CSSProperties}
      >
        {projects.map((project, idx) => (
          <div key={project.slug} className="rise-in-item h-full">
            <SpotlightCard className="group flex h-full flex-col">
              <Link
                aria-label={
                  locale === 'ar'
                    ? `عرض مشروع ${project.title}`
                    : `View ${project.title} project`
                }
                className="absolute inset-0 z-1"
                href={`${prefix}/projects/${project.slug}`}
              />

              {project.featured && project.featuredLabel && (
                <div className="font-en pointer-events-none absolute top-0 right-0 z-10 flex items-center gap-x-1 rounded-tr-lg rounded-bl-lg bg-cyan-500 px-2 py-1 text-sm font-medium text-neutral-900">
                  <Pin size={15} fill="currentColor" />
                  <span>{project.featuredLabel}</span>
                </div>
              )}

              <div className="relative w-full overflow-hidden">
                <div className="bg-muted relative aspect-video w-full rounded-t-xl">
                  <img
                    alt={project.title}
                    className="absolute inset-0 h-full w-full rounded-t-xl object-cover"
                    decoding="async"
                    fetchPriority={idx < 2 ? 'high' : undefined}
                    loading={idx < 2 ? 'eager' : 'lazy'}
                    src={project.screenshots[0]?.src}
                  />
                </div>
                <div className="absolute top-0 left-0 flex h-full w-full items-center justify-center gap-1 rounded-t-xl bg-neutral-900 text-sm font-medium text-neutral-50 opacity-0 transition-all duration-300 group-hover:opacity-90 dark:bg-[#0B0E14]/95 dark:text-white dark:backdrop-blur-sm">
                  <span>{project.hoverLabel}</span>
                  <MoveRight size={20} className="rtl:rotate-180" />
                </div>
              </div>

              <div className="flex flex-1 flex-col gap-2 p-5">
                <h2
                  className="text-foreground font-en text-lg font-medium text-left"
                  dir="ltr"
                >
                  {project.title}
                </h2>
                <p className="text-muted-foreground flex-1 text-sm leading-relaxed">
                  {project.shortDescription}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {project.techIcons.map((tech) => (
                    <div
                      key={tech.name}
                      aria-hidden="true"
                      className={tech.colorClass}
                    >
                      <SvgIcon icon={tech.svg} width={20} height={20} />
                    </div>
                  ))}
                </div>

                {project.chip && (
                  <div className="relative z-2 mt-1 border-t border-neutral-100 pt-3 dark:border-neutral-800/60">
                    <div className="flex flex-col gap-2.5">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-1 text-[10px] font-semibold tracking-widest text-neutral-500 uppercase dark:text-neutral-400">
                          <ChipSectionIcon href={project.chip.href} />
                          <span>{project.chip.sectionLabel}</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          <Link
                            className="group/chip inline-flex min-h-6 items-center gap-1 rounded-md border border-neutral-200/80 bg-neutral-50/60 px-2 py-0.5 text-[11px] text-neutral-600 transition-all duration-200 hover:border-[#a62e38]/30 hover:bg-[#a62e38]/5 hover:text-[#a62e38] dark:border-neutral-700/60 dark:bg-neutral-800/40 dark:text-neutral-300 dark:hover:border-[#a62e38]/40 dark:hover:bg-[#a62e38]/8 dark:hover:text-[#a62e38]"
                            href={project.chip.href}
                          >
                            <span className="text-neutral-500 dark:text-neutral-400">
                              {project.chip.prefix} ·
                            </span>
                            <span className="font-medium">
                              {project.chip.label}
                            </span>
                            <ArrowUpRight
                              size={10}
                              className="shrink-0 opacity-0 transition-opacity duration-150 group-hover/chip:opacity-100"
                            />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </SpotlightCard>
          </div>
        ))}
      </div>
    </>
  );
}
