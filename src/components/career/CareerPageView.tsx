import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, FolderGit2, GraduationCap } from 'lucide-react';
import { CAREER_DATA } from '@/data/career';
import { PAGE_META } from '@/data/meta';
import { RiseIn } from '@/components/ui/RiseIn';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { JsonLd } from '@/components/ui/JsonLd';
import type { Locale } from '@/types/portfolio';

interface CareerPageViewProps {
  locale: Locale;
}

export function CareerPageView({ locale }: CareerPageViewProps) {
  const data = CAREER_DATA[locale];
  const meta = PAGE_META[locale].career;

  return (
    <>
      <JsonLd scripts={[...meta.headJsonLd, ...meta.mainJsonLd]} />
      <h1 className="text-2xl font-medium">{data.title}</h1>
      <p className="text-muted-foreground pt-2 border-foreground/20 mb-6 border-b border-dashed pb-6">
        {data.subtitle}
      </p>

      <RiseIn delay="0s">
        <section className="space-y-6">
          <h2 className="sr-only">{data.title}</h2>
          <div
            className="rise-in-group grid grid-cols-1 gap-4"
            style={{ '--rise-stagger': '0.08s' } as React.CSSProperties}
          >
            {data.workExperience.map((item) => (
              <div key={item.id} className="rise-in-item relative">
                <div
                  aria-hidden="true"
                  className="absolute -top-20"
                  id={item.id}
                />
                <SpotlightCard className="flex items-start gap-5 p-6">
                  <div className="shrink-0">
                    <div className="overflow-hidden rounded-lg">
                      <img
                        alt={item.logoAlt}
                        className="rounded-lg border-border bg-card border"
                        decoding="async"
                        height={60}
                        loading="lazy"
                        src={item.logoSrc}
                        width={60}
                      />
                    </div>
                  </div>
                  <div className="w-full space-y-1">
                    <h3 className="font-en">{item.role}</h3>
                    <div className="text-muted-foreground space-y-2 text-sm">
                      <div className="flex flex-col gap-2 md:flex-row">
                        {item.organizationUrl ? (
                          <a
                            href={item.organizationUrl}
                            rel="noopener noreferrer"
                            target="_blank"
                          >
                            <span className="hover:text-foreground font-en cursor-pointer hover:underline">
                              {item.organization}
                            </span>
                          </a>
                        ) : (
                          <span className="font-en">{item.organization}</span>
                        )}
                        <span className="text-border hidden md:block">•</span>
                        <span className="font-en">{item.location}</span>
                      </div>
                      <div className="flex flex-col gap-2 text-[13px] md:flex-row md:flex-wrap">
                        <div className="text-muted-foreground flex gap-1 font-en">
                          <span>{item.startDate}</span>-<span>{item.endDate}</span>
                        </div>
                        <span className="text-border hidden md:block">•</span>
                        <span className="text-muted-foreground">
                          {item.duration}
                        </span>
                        <span className="text-border hidden md:block">•</span>
                        <span className="text-muted-foreground font-en">
                          {item.employmentType}
                        </span>
                        <span className="text-border hidden md:block">•</span>
                        <span className="text-muted-foreground font-en">
                          {item.workMode}
                        </span>
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </div>
            ))}
          </div>
        </section>
      </RiseIn>

      <div className="border-border my-8 border-t" />

      <RiseIn delay="0s">
        <section className="space-y-6" id="education">
          <div className="space-y-2">
            <div className="text-foreground flex items-center gap-1.5 text-xl font-medium">
              <i>
                <GraduationCap size={24} />
              </i>
              <h2 className="capitalize">{data.educationHeading}</h2>
            </div>
            <div className="text-muted-foreground flex flex-col justify-between gap-2 md:flex-row lg:items-center">
              <p>{data.educationSubtitle}</p>
            </div>
          </div>

          <div
            className="rise-in-group grid grid-cols-1 gap-4"
            style={{ '--rise-stagger': '0.1s' } as React.CSSProperties}
          >
            {data.education.map((edu, idx) => (
              <div key={idx} className="rise-in-item">
                <SpotlightCard className="flex items-start gap-5 p-6">
                  <div className="overflow-hidden rounded-lg">
                    <img
                      alt={edu.logoAlt}
                      className="rounded-lg"
                      decoding="async"
                      height={70}
                      loading="lazy"
                      src={edu.logoSrc}
                      width={70}
                    />
                  </div>
                  <div className="w-full space-y-1">
                    <h3 className="font-en">{edu.institution}</h3>
                    <div className="text-muted-foreground space-y-2 text-sm">
                      <div className="flex flex-col gap-1 md:flex-row md:gap-2">
                        <span className="font-en">{edu.degree}</span>
                        {edu.field && (
                          <>
                            <span className="text-border hidden md:block">•</span>
                            <span className="font-en">{edu.field}</span>
                          </>
                        )}
                      </div>
                      <div className="flex flex-col gap-1 text-[12px] md:flex-row md:gap-2">
                        <span className="text-muted-foreground font-en">
                          {edu.startYear} - {edu.endYear}
                        </span>
                        <span className="text-border hidden rounded-full md:block">
                          •
                        </span>
                        <span className="font-en">{edu.location}</span>
                        <span className="text-border hidden rounded-full md:block">
                          •
                        </span>
                        <span className="text-muted-foreground font-en">
                          {edu.gpa}
                        </span>
                      </div>
                    </div>

                    {edu.chip && (
                      <div className="relative z-2 mt-2 border-t border-neutral-100 pt-3 dark:border-neutral-800/60">
                        <div className="flex flex-col gap-2.5">
                          <div className="flex flex-col gap-1">
                            <div className="flex items-center gap-1 text-[10px] font-semibold tracking-widest text-neutral-500 uppercase dark:text-neutral-400">
                              <FolderGit2 size={11} />
                              <span>{edu.chip.sectionLabel}</span>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              <Link
                                className="group/chip inline-flex min-h-6 items-center gap-1 rounded-md border border-neutral-200/80 bg-neutral-50/60 px-2 py-0.5 text-[11px] text-neutral-600 transition-all duration-200 hover:border-[#a62e38]/30 hover:bg-[#a62e38]/5 hover:text-[#a62e38] dark:border-neutral-700/60 dark:bg-neutral-800/40 dark:text-neutral-300 dark:hover:border-[#a62e38]/40 dark:hover:bg-[#a62e38]/8 dark:hover:text-[#a62e38]"
                                href={edu.chip.href}
                              >
                                <span className="text-neutral-500 dark:text-neutral-400">
                                  {edu.chip.prefix} ·
                                </span>
                                <span className="font-medium">
                                  {edu.chip.label}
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
        </section>
      </RiseIn>
    </>
  );
}
