import { notFound } from 'next/navigation';
import { projects } from '@/lib/projects';
import ProjectDetails from './ProjectDetails';

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

type Props = { params: { slug: string } };

function getProject(slug: string) {
  return projects.find(project => project.slug === slug) ?? notFound();
}

export function generateMetadata({ params }: Props) {
  const project = getProject(params.slug);
  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: '/projects/' + project.slug },
  };
}

export default function ProjectPage({ params }: Props) {
  return <ProjectDetails project={getProject(params.slug)} />;
}
