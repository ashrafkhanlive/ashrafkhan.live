import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getProjectBySlug, PROJECTS_DATA } from '@/data/projects';
import { buildPageMetadata } from '@/lib/metadata';
import { ProjectDetailView } from '@/components/projects/ProjectDetailView';

export function generateStaticParams() {
  return PROJECTS_DATA.en.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug('en', slug);
  if (!project) return {};
  return buildPageMetadata(project.meta, 'en', `/projects/${slug}`);
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug('en', slug);
  if (!project) notFound();
  return <ProjectDetailView locale="en" project={project} />;
}
