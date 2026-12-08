import React from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  CircleArrowLeft,
  ExternalLink,
  GraduationCap,
} from 'lucide-react';
import { JsonLd } from '@/components/ui/JsonLd';
import { SvgIcon } from '@/components/ui/SvgIcon';
import type { Locale, ProjectItem } from '@/types/portfolio';
import { ScreenshotCarousel } from './ScreenshotCarousel';

interface ProjectDetailViewProps {
  locale: Locale;
  project: ProjectItem;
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

export function ProjectDetailView({ locale, project }: ProjectDetailViewProps) {
  const backHref = locale === 'ar' ? '/ar/projects' : '/projects';

  return (
    <>
      <JsonLd
        scripts={[...project.meta.headJsonLd, ...project.meta.mainJsonLd]}
      />
      <div className="w-fit">
        <Link href={backHref}>
          <div className="flex gap-2 w-max hover:gap-3 items-center pb-5 transition-all duration-300 font-medium text-muted-foreground hover:text-foreground cursor-pointer">
            <CircleArrowLeft size={20} className="rtl:rotate-180" />
            <span>{project.backLabel}</span>
          </div>
        </Link>
      </div>

      <h1 className="text-2xl font-medium font-en">{project.title}</h1>
      <p className="text-muted-foreground pt-2 mb-2 pb-2">
        {project.fullDescription}
      </p>

      {project.chip && (
        <div className="border-foreground/20 mb-6 border-b border-dashed pb-6">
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
                  <span className="font-medium">{project.chip.label}</span>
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

      <div className="space-y-8">
        <div className="flex flex-col items-center justify-between gap-5 sm:flex-row lg:flex-row lg:items-start">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="text-foreground mb-1 text-sm"
              style={{ inlineSize: '5.717em', whiteSpace: 'nowrap' }}
            >
              {project.techStackLabel} :{' '}
            </span>
            <div className="flex flex-wrap items-center gap-3">
              {project.techIcons.map((tech) => (
                <div
                  key={tech.name}
                  aria-label={tech.name}
                  className={tech.colorClass}
                  data-cursor={tech.name}
                  role="img"
                >
                  <SvgIcon
                    icon={tech.svg}
                    width={20}
                    height={20}
                    ariaHidden={false}
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {project.sourceUrl && project.sourceLabel ? (
              <a
                href={project.sourceUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                <div className="text-foreground flex items-center gap-2 font-medium">
                  <i>
                    <svg
                      className="lucide lucide-github"
                      fill="none"
                      height="22"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      width="22"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                      <path d="M9 18c-4.51 2-5-2-7-2" />
                    </svg>
                  </i>
                  <p className="text-primary hover:text-primary/80 text-sm transition-all duration-300">
                    {project.sourceLabel}
                  </p>
                </div>
              </a>
            ) : project.privateSourceLabel ? (
              <div className="text-muted-foreground flex items-center gap-2 font-medium">
                <i>
                  <svg
                    className="lucide lucide-github"
                    fill="none"
                    height="22"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    width="22"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                </i>
                <p className="text-sm">{project.privateSourceLabel}</p>
              </div>
            ) : null}
            {(project.sourceUrl || project.privateSourceLabel) && project.demoUrl && (
              <span className="text-border">|</span>
            )}
            {project.demoUrl && project.demoLabel && (
              <a
                href={project.demoUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                <div className="text-foreground flex items-center gap-2 font-medium">
                  <i>
                    <ExternalLink size={22} />
                  </i>
                  <p className="text-primary hover:text-primary/80 text-sm transition-all duration-300">
                    {project.demoLabel}
                  </p>
                </div>
              </a>
            )}
          </div>
        </div>

        <ScreenshotCarousel
          screenshots={project.screenshots}
          locale={locale}
        />

        <div className="text-foreground/90 mt-5 space-y-6 leading-[1.8]">
          {project.proseBlocks.map((block, idx) => {
            if (block.type === 'heading') {
              return (
                <h2
                  key={idx}
                  className="text-foreground border-foreground/20 mt-8 mb-4 border-b border-dashed pb-2 text-xl font-semibold tracking-tight first:mt-0"
                >
                  {block.text}
                </h2>
              );
            }
            if (block.type === 'subheading') {
              return (
                <h3
                  key={idx}
                  className="text-foreground mt-6 mb-3 text-lg leading-snug font-medium"
                >
                  {block.text}
                </h3>
              );
            }
            if (block.type === 'paragraph') {
              return (
                <div
                  key={idx}
                  className="text-foreground/85 leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: block.html }}
                />
              );
            }
            return (
              <ul
                key={idx}
                className="text-foreground/85 marker:text-foreground/50 my-4 list-disc space-y-2.5 ps-6"
              >
                {block.items.map((itemHtml, liIdx) => (
                  <li
                    key={liIdx}
                    className="leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: itemHtml }}
                  />
                ))}
              </ul>
            );
          })}
        </div>

        {project.cta && (
          <p className="text-muted-foreground flex flex-wrap items-baseline gap-x-2 gap-y-1 pt-4 text-base">
            <span>{project.cta.prompt}</span>
            <Link
              className="group text-foreground hover:text-foreground/75 focus-visible:outline-foreground/50! inline-flex items-center gap-1 rounded-sm font-medium transition-colors duration-300 focus-visible:outline-2! focus-visible:outline-offset-2!"
              href={project.cta.href}
            >
              {project.cta.linkLabel}
              <ArrowUpRight
                size={16}
                className="transition-[translate] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </p>
        )}
      </div>
    </>
  );
}
