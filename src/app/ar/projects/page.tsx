import type { Metadata } from 'next';
import { PROJECTS_PAGE_COPY } from '@/data/projects';
import { buildPageMetadata } from '@/lib/metadata';
import { ProjectsIndexView } from '@/components/projects/ProjectsIndexView';

export const metadata: Metadata = buildPageMetadata(
  PROJECTS_PAGE_COPY.ar.meta,
  'ar',
  '/projects'
);

export default function ArabicProjectsPage() {
  return <ProjectsIndexView locale="ar" />;
}
