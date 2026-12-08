import React from 'react';
import Link from 'next/link';
import { Award, Briefcase, Code, FolderOpen, Quote, User } from 'lucide-react';
import { HOME_DATA } from '@/data/home';
import { HOME_SKILL_MARQUEES } from '@/data/skills';
import { TESTIMONIALS_DATA } from '@/data/testimonials';
import { RiseIn } from '@/components/ui/RiseIn';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { SvgIcon } from '@/components/ui/SvgIcon';
import type { Locale } from '@/types/portfolio';
import { PhotoDeck } from './PhotoDeck';
import styles from './HomeModules.module.css';

interface BentoGridProps {
  locale: Locale;
}

export function BentoGrid({ locale }: BentoGridProps) {
  const data = HOME_DATA[locale];
  const testimonials = TESTIMONIALS_DATA[locale].items;
  const testimonialsHrefPrefix = locale === 'ar' ? '/ar/testimonials' : '/testimonials';

  return (
    <RiseIn delay="0.1s">
      <section className="space-y-5">
        <div className="text-muted-foreground flex flex-col justify-between gap-2 md:flex-row lg:items-center">
          <p>{data.bentoIntro}</p>
        </div>

        <div
          className="bento-grid rise-in-group"
          style={{ '--rise-stagger': '0.06s' } as React.CSSProperties}
        >
          {/* Card 0: Projects Showcase */}
          <SpotlightCard className="rise-in-item min-h-72 lg:h-72 p-0! md:col-span-2 lg:col-span-2 grid grid-cols-1 sm:grid-cols-[2fr_3fr] gap-2 from-pink-500 to-rose-500">
            <Link
              className="flex flex-col p-5 lg:p-6 transition-opacity hover:opacity-90 items-start"
              href={data.projectsCard.href}
            >
              <span className="bg-secondary text-foreground w-fit rounded-lg p-3">
                <FolderOpen className="lucide lucide-folder-open" size={22} />
              </span>
              <h2 className="text-foreground mt-3 mb-1 text-sm font-medium">
                {data.projectsCard.title}
              </h2>
              <p className="text-muted-foreground text-xs">
                {data.projectsCard.subtitle}
              </p>
            </Link>

            <div className="relative w-full max-w-[200px] mx-auto">
              <div
                className={`max-h-72 overflow-y-auto p-3.5 scrollbar-hide ${styles.faded}`}
                data-lenis-prevent="true"
                style={
                  {
                    scrollbarWidth: 'none',
                    scrollbarColor: '#222 #060010',
                    '--list-fade-top': 0,
                    '--list-fade-bottom': 1,
                  } as React.CSSProperties
                }
              >
                {data.projectsCard.items.map((proj, idx) => (
                  <div
                    key={proj.href}
                    className={`list-rise cursor-pointer ${
                      idx < data.projectsCard.items.length - 1 ? 'mb-4' : 'mb-0'
                    }`}
                    data-index={idx}
                  >
                    <Link data-cursor={proj.title} href={proj.href}>
                      <div className="bg-secondary rounded-xl p-0.75">
                        <div className="relative aspect-video w-37.5 overflow-hidden rounded-lg shadow-xl">
                          <img
                            alt={proj.title}
                            className="h-full w-full object-cover"
                            decoding="async"
                            loading="lazy"
                            src={proj.imageSrc}
                          />
                          <div className="showcase-hover-overlay">{proj.title}</div>
                        </div>
                      </div>
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>

          {/* Card 1: About Me */}
          <SpotlightCard className="rise-in-item min-h-72 lg:h-72 p-0! md:col-span-1 lg:col-span-1 flex flex-col justify-between from-indigo-500 to-purple-500">
            <Link
              className="flex flex-col p-5 transition-opacity hover:opacity-90 items-center text-center"
              href={data.aboutCard.href}
            >
              <span className="bg-secondary text-foreground w-fit rounded-lg p-3">
                <User className="lucide lucide-user" size={22} />
              </span>
              <h2 className="text-foreground mt-3 mb-1 text-sm font-medium">
                {data.aboutCard.title}
              </h2>
              <p className="text-muted-foreground text-xs md:rtl:min-h-[2lh]">
                {data.aboutCard.subtitle}
              </p>
            </Link>
            <PhotoDeck
              photos={data.aboutCard.photos}
              cursorLabel={data.aboutCard.cursorLabel}
            />
          </SpotlightCard>

          {/* Card 2: Skills & Tools */}
          <SpotlightCard className="rise-in-item min-h-72 lg:h-72 p-0! md:col-span-1 lg:col-span-1 flex flex-col justify-between from-emerald-400 to-green-600">
            <Link
              className="flex flex-col p-5 transition-opacity hover:opacity-90 items-center text-center"
              href={data.skillsCard.href}
            >
              <span className="bg-secondary text-foreground w-fit rounded-lg p-3">
                <Code className="lucide lucide-code" size={22} />
              </span>
              <h2 className="text-foreground mt-3 mb-1 text-sm font-medium">
                {data.skillsCard.title}
              </h2>
              <p className="text-muted-foreground text-xs md:rtl:min-h-[2lh]">
                {data.skillsCard.subtitle}
              </p>
            </Link>
            <div className="flex flex-col overflow-x-hidden">
              {HOME_SKILL_MARQUEES.map((row, rIdx) => (
                <div
                  key={rIdx}
                  className={rIdx === 0 ? 'w-full pb-2' : 'w-full pt-2 pb-4'}
                  dir="ltr"
                  style={{
                    maskImage:
                      'linear-gradient(to right, transparent, black 18%, black 82%, transparent)',
                    WebkitMaskImage:
                      'linear-gradient(to right, transparent, black 18%, black 82%, transparent)',
                  }}
                >
                  <div className={styles.marquee} data-pause-on-hover="" dir="ltr">
                    <div
                      className={styles.marqueeTrack}
                      data-direction={row.direction}
                      style={
                        {
                          '--marquee-duration': '171.6s',
                          '--marquee-duration-m': '287.1s',
                        } as React.CSSProperties
                      }
                    >
                      {[0, 1].map((copyIdx) => (
                        <div
                          key={copyIdx}
                          aria-hidden={copyIdx === 1 ? 'true' : undefined}
                          className={styles.marqueeCopy}
                        >
                          {row.items.map((item, iIdx) => (
                            <div
                              key={`${copyIdx}-${iIdx}-${item.name}`}
                              className="mx-1.5 flex shrink-0 items-center gap-2 rounded-full border border-neutral-300 bg-neutral-100 px-3.5 py-1.5 shadow-sm dark:border-neutral-700 dark:bg-neutral-800"
                            >
                              <span className={item.spanClass}>
                                <SvgIcon icon={item.svg} width={16} height={16} />
                              </span>
                              <span className="text-xs whitespace-nowrap text-neutral-800 dark:text-neutral-200">
                                {item.name}
                              </span>
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </SpotlightCard>

          {/* Card 3: Achievements */}
          <SpotlightCard className="rise-in-item min-h-72 lg:h-72 p-0! md:col-span-1 lg:col-span-1 flex flex-col justify-between from-yellow-400 to-orange-500">
            <Link
              className="flex flex-col p-5 transition-opacity hover:opacity-90 items-center text-center"
              href={data.achievementsCard.href}
            >
              <span className="bg-secondary text-foreground w-fit rounded-lg p-3">
                <Award className="lucide lucide-award" size={22} />
              </span>
              <h2 className="text-foreground mt-3 mb-1 text-sm font-medium">
                {data.achievementsCard.title}
              </h2>
              <p className="text-muted-foreground text-xs md:rtl:min-h-[2lh]">
                {data.achievementsCard.subtitle}
              </p>
            </Link>
            <div className="mt-4 mb-4 flex w-full items-center justify-center">
              <div style={{ transform: 'scale(0.8)' }}>
                <div
                  className="relative transition-all duration-200 ease-in"
                  style={
                    {
                      '--folder-color': '#facc15',
                      '--folder-back-color': '#E6BB13',
                      '--paper-1': '#E5E5E5',
                      '--paper-2': '#F2F2F2',
                      '--paper-3': '#fff',
                    } as React.CSSProperties
                  }
                >
                  <div
                    className="rounded-tl-0 relative h-20 w-25 rounded-tr-[10px] rounded-br-[10px] rounded-bl-[10px]"
                    style={{ backgroundColor: '#E6BB13' }}
                  >
                    <span
                      className="absolute bottom-[98%] left-0 z-0 h-2.5 w-7.5 rounded-tl-[5px] rounded-tr-[5px]"
                      style={{ backgroundColor: '#E6BB13' }}
                    />
                    {[
                      {
                        item: data.achievementsCard.items[0],
                        transform: 'translate(-120%, -70%) rotate(-15deg)',
                        bg: '#E5E5E5',
                      },
                      {
                        item: data.achievementsCard.items[1],
                        transform: 'translate(10%, -70%) rotate(15deg)',
                        bg: '#F2F2F2',
                      },
                      {
                        item: data.achievementsCard.items[2],
                        transform: 'translate(-50%, -100%) rotate(5deg)',
                        bg: '#fff',
                      },
                    ].map(({ item, transform, bg }, idx) => (
                      <div
                        key={idx}
                        className="absolute bottom-[10%] left-1/2 z-20 w-[85%] h-[75%]"
                        style={{
                          transform,
                          backgroundColor: bg,
                          borderRadius: '10px',
                        }}
                      >
                        <div className="bg-muted relative h-full w-full overflow-hidden rounded-md">
                          <img
                            alt={item.alt}
                            src={item.src}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full rounded-md object-cover"
                          />
                        </div>
                      </div>
                    ))}
                    <div
                      className="absolute z-30 h-full w-full origin-bottom"
                      style={{
                        backgroundColor: '#facc15',
                        borderRadius: '5px 10px 10px 10px',
                        transform: 'skew(15deg) scaleY(0.6)',
                      }}
                    />
                    <div
                      className="absolute z-30 h-full w-full origin-bottom"
                      style={{
                        backgroundColor: '#facc15',
                        borderRadius: '5px 10px 10px 10px',
                        transform: 'skew(-15deg) scaleY(0.6)',
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 4: Career */}
          <SpotlightCard
            className="rise-in-item min-h-72 lg:h-72 p-0! md:col-span-1 lg:col-span-1 flex flex-col justify-between from-violet-500 to-indigo-600"
            data-stretch-link=""
          >
            <Link
              className="flex flex-col p-5 transition-opacity hover:opacity-90 items-center text-center focus-visible:after:outline-foreground/50 after:absolute after:inset-0 after:rounded-[inherit] after:content-[''] focus-visible:outline-none! focus-visible:after:outline-2 focus-visible:after:-outline-offset-2"
              href={data.careerCard.href}
            >
              <span className="bg-secondary text-foreground w-fit rounded-lg p-3">
                <Briefcase className="lucide lucide-briefcase" size={22} />
              </span>
              <h2 className="text-foreground mt-3 mb-1 text-sm font-medium">
                {data.careerCard.title}
              </h2>
              <p className="text-muted-foreground text-xs md:rtl:min-h-[2lh]">
                {data.careerCard.subtitle}
              </p>
            </Link>
            <div
              className="pointer-events-none w-full py-5"
              dir="ltr"
              style={{
                maskImage:
                  'linear-gradient(to right, transparent, black 18%, black 82%, transparent)',
                WebkitMaskImage:
                  'linear-gradient(to right, transparent, black 18%, black 82%, transparent)',
              }}
            >
              <div className={styles.marquee} data-pause-on-hover="" dir="ltr">
                <div
                  className={styles.marqueeTrack}
                  data-direction="left"
                  style={
                    {
                      '--marquee-duration': '50.66666666666667s',
                      '--marquee-duration-m': '50.66666666666667s',
                    } as React.CSSProperties
                  }
                >
                  {[0, 1].map((copyIdx) => (
                    <div
                      key={copyIdx}
                      aria-hidden={copyIdx === 1 ? 'true' : undefined}
                      className={styles.marqueeCopy}
                    >
                      {[...data.careerCard.logos, ...data.careerCard.logos].map(
                        (logo, lIdx) => (
                          <div
                            key={`${copyIdx}-${lIdx}`}
                            className="mx-2.5 flex h-14 w-14 shrink-0 items-center justify-center"
                          >
                            <img
                              alt={copyIdx === 0 && lIdx < data.careerCard.logos.length ? logo.alt : ''}
                              src={logo.src}
                              width={56}
                              height={56}
                              loading="lazy"
                              decoding="async"
                              className="h-full w-full rounded-2xl object-contain drop-shadow-md"
                            />
                          </div>
                        )
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Card 5: Testimonials */}
          <SpotlightCard
            className="rise-in-item min-h-72 lg:h-72 p-0! md:col-span-2 lg:col-span-2 grid grid-cols-1 sm:grid-cols-[2fr_3fr] gap-2 from-cyan-400 to-blue-600"
            data-stretch-link=""
          >
            <Link
              className="flex flex-col p-5 lg:p-6 transition-opacity hover:opacity-90 items-start focus-visible:after:outline-foreground/50 after:absolute after:inset-0 after:rounded-[inherit] after:content-[''] focus-visible:outline-none! focus-visible:after:outline-2 focus-visible:after:-outline-offset-2"
              href={data.testimonialsCard.href}
            >
              <span className="bg-secondary text-foreground w-fit rounded-lg p-3">
                <Quote className="lucide lucide-quote" size={22} />
              </span>
              <h2 className="text-foreground mt-3 mb-1 text-sm font-medium">
                {data.testimonialsCard.title}
              </h2>
              <p className="text-muted-foreground text-xs">
                {data.testimonialsCard.subtitle}
              </p>
            </Link>

            <div className="pointer-events-none relative z-10 min-h-48 sm:min-h-0 self-stretch overflow-hidden">
              <div
                className="absolute inset-0 overflow-hidden"
                style={{
                  maskImage:
                    'linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)',
                  WebkitMaskImage:
                    'linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)',
                }}
              >
                <div className="pt-3">
                  <div
                    className={styles.testimonialTrack}
                    style={{ '--duration': '54s' } as React.CSSProperties}
                  >
                    {[0, 1].map((copyIdx) => (
                      <div
                        key={copyIdx}
                        aria-hidden={copyIdx === 1 ? 'true' : undefined}
                        className="flex flex-col gap-3 pb-3"
                      >
                        {testimonials.map((t) => (
                          <Link
                            key={`${copyIdx}-${t.id}`}
                            aria-label={`${t.name} — ${t.topicLabel}`}
                            className={`${styles.testimonialItem} focus-visible:outline-foreground/50! pointer-events-auto mx-3 block cursor-pointer rounded-xl border border-neutral-200 bg-white/5 p-2.5 text-start hover:border-neutral-300 focus-visible:outline-2! focus-visible:outline-offset-2! dark:border-neutral-800 dark:hover:border-neutral-700`}
                            href={`${testimonialsHrefPrefix}#${t.id}`}
                            tabIndex={copyIdx === 1 ? -1 : 0}
                          >
                            <div className="mb-1.5 flex items-center gap-2">
                              <img
                                alt={t.name}
                                className="shrink-0 rounded-full ring-1 ring-black/5 dark:ring-white/10 object-cover object-center"
                                height={18}
                                width={18}
                                loading="lazy"
                                src={t.avatarUrl}
                                style={{ width: '18px', height: '18px' }}
                              />
                              <p className="text-foreground text-[11px] font-semibold">
                                {t.name}
                              </p>
                            </div>
                            <p className="text-foreground/70 line-clamp-3 text-[11px] leading-relaxed">
                              {t.feedback}
                            </p>
                            <div className="mt-1.5 flex items-center justify-between gap-2">
                              <p className="text-muted-foreground line-clamp-1 text-[10px]">
                                {t.relationship} · <bdi>{t.companyOrProject}</bdi>
                              </p>
                              <span className="shrink-0 text-[#0A66C2]">
                                <svg
                                  aria-hidden="true"
                                  fill="currentColor"
                                  height="10"
                                  viewBox="0 0 16 16"
                                  width="10"
                                >
                                  <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z" />
                                </svg>
                              </span>
                            </div>
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </section>
    </RiseIn>
  );
}
