import { NextRequest, NextResponse } from 'next/server';
import { ABOUT_DATA } from '@/data/about';
import { ACHIEVEMENTS_DATA } from '@/data/achievements';
import { CAREER_DATA } from '@/data/career';
import { CONTACT_DATA } from '@/data/contact';
import { HOME_DATA } from '@/data/home';
import { getProjectBySlug, PROJECTS_DATA, PROJECTS_PAGE_COPY } from '@/data/projects';
import { TESTIMONIALS_DATA } from '@/data/testimonials';
import type { Locale } from '@/types/portfolio';

function buildMarkdownForPath(rawPath: string): string {
  const cleanPath = rawPath.split('?')[0].replace(/\/+$/, '') || '/';
  const isAr = cleanPath === '/ar' || cleanPath.startsWith('/ar/');
  const locale: Locale = isAr ? 'ar' : 'en';
  const normalized = isAr ? cleanPath.slice(3) || '/' : cleanPath;

  if (normalized === '/' || normalized === '') {
    const home = HOME_DATA[locale];
    const projects = PROJECTS_DATA[locale];
    return [
      `# ${home.hero.greeting}`,
      '',
      `**${home.hero.role}** · ${home.hero.location}`,
      '',
      home.hero.bio,
      '',
      `## ${home.projectsCard.title}`,
      '',
      ...projects.map((p) => `- **${p.title}** (\`/projects/${p.slug}\`): ${p.fullDescription}`),
      '',
    ].join('\n');
  }

  if (normalized === '/about') {
    const about = ABOUT_DATA[locale];
    return [
      `# ${about.title}`,
      '',
      about.subtitle,
      '',
      `## ${about.headline}`,
      '',
      ...about.paragraphs,
      '',
      about.signoff,
      '',
    ].join('\n');
  }

  if (normalized === '/career') {
    const career = CAREER_DATA[locale];
    return [
      `# ${career.title}`,
      '',
      career.subtitle,
      '',
      `## ${career.title}`,
      '',
      ...career.workExperience.flatMap((w) => [
        `### ${w.role} · ${w.organization}`,
        '',
        `${w.startDate} - ${w.endDate} · ${w.duration} · ${w.employmentType} · ${w.workMode} · ${w.location}`,
        '',
      ]),
      `## ${career.educationHeading}`,
      '',
      ...career.education.flatMap((e) => [
        `### ${e.degree}${e.field ? ` (${e.field})` : ''}, ${e.institution}`,
        '',
        `${e.startYear} - ${e.endYear} · ${e.location} · ${e.gpa}`,
        '',
      ]),
    ].join('\n');
  }

  if (normalized === '/projects') {
    const copy = PROJECTS_PAGE_COPY[locale];
    const projects = PROJECTS_DATA[locale];
    return [
      `# ${copy.title}`,
      '',
      copy.subtitle,
      '',
      ...projects.flatMap((p) => [
        `## ${p.title}`,
        '',
        p.fullDescription,
        '',
        ...(p.demoUrl ? [`- Demo: ${p.demoUrl}`] : []),
        ...(p.sourceUrl ? [`- Source: ${p.sourceUrl}`] : []),
        '',
      ]),
    ].join('\n');
  }

  if (normalized.startsWith('/projects/')) {
    const slug = normalized.slice('/projects/'.length);
    const project = getProjectBySlug(locale, slug);
    if (project) {
      return [
        `# ${project.title}`,
        '',
        project.fullDescription,
        '',
        ...(project.demoUrl ? [`- Demo: ${project.demoUrl}`] : []),
        ...(project.sourceUrl ? [`- Source: ${project.sourceUrl}`] : []),
        '',
      ].join('\n');
    }
  }

  if (normalized === '/achievements') {
    const ach = ACHIEVEMENTS_DATA[locale];
    return [
      `# ${ach.title}`,
      '',
      ach.subtitle,
      '',
      ...ach.items.map(
        (item) => `- **${item.title}** · ${item.organization} (${item.issuedText}) — ${item.credentialUrl}`
      ),
      '',
    ].join('\n');
  }

  if (normalized === '/testimonials') {
    const tm = TESTIMONIALS_DATA[locale];
    return [
      `# ${tm.heading}`,
      '',
      tm.subtitle,
      '',
      ...tm.items.flatMap((t) => [
        `## ${t.name} — ${t.role}`,
        '',
        `> ${t.feedback}`,
        '',
      ]),
    ].join('\n');
  }

  if (normalized === '/contact') {
    const contact = CONTACT_DATA[locale];
    return [
      `# ${contact.title}`,
      '',
      contact.subtitle,
      '',
      ...contact.channels.map((ch) => `- **${ch.title}**: ${ch.href}`),
      '',
    ].join('\n');
  }

  return buildMarkdownForPath(isAr ? '/ar/career' : '/career');
}

export function GET(request: NextRequest) {
  const pathParam = request.nextUrl.searchParams.get('path') || '/';
  const markdown = buildMarkdownForPath(pathParam);

  return new NextResponse(markdown, {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
