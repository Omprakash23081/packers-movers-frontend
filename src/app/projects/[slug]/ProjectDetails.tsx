import Link from 'next/link';
import type { Project } from '@/lib/projects';

export default function ProjectDetails({ project }: { project: Project }) {
  return (
    <article className="mx-auto max-w-4xl px-6 py-16">
      <p className="mb-4 font-bold text-orange-400">Moving example &middot; {project.location}</p>
      <h1 className="mb-5 text-4xl font-bold sm:text-5xl">{project.title}</h1>
      <p className="text-lg leading-8 text-slate-200">{project.description}</p>
      <h2 className="mb-4 mt-10 text-2xl">What the move involves</h2>
      <ul className="grid list-inside list-disc gap-3 text-slate-200 sm:grid-cols-2">
        {project.features.map(feature => <li key={feature}>{feature}</li>)}
      </ul>
      <h2 className="mb-3 mt-10 text-2xl">Moving plan</h2>
      <ol className="list-inside list-decimal">
        {project.process.map(({step, detail}) => (
          <li key={step} className="border-b border-slate-700 py-4">
            <strong>{step}</strong><p className="mt-1 text-slate-300">{detail}</p>
          </li>
        ))}
      </ol>
      {project.challenges?.map(({challenge, solution}) => (
        <section key={challenge} className="mt-8">
          <h3 className="text-xl">{challenge}</h3><p className="mt-2 text-slate-300">{solution}</p>
        </section>
      ))}
      <div className="mt-12 flex flex-wrap items-center gap-6">
        <Link className="moving-btn" href="/#quote">Request a quote</Link>
        <Link href="/#gallery" className="underline">Other moving examples</Link>
      </div>
    </article>
  );
}
