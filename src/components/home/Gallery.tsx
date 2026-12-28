import Link from 'next/link';
import { projects } from '@/lib/projects';

export default function Gallery() {
  return (
    <section id="gallery" className="moving-wrap py-14">
      <h2 className="mb-6 text-3xl font-bold">Moving examples</h2>
      <ul className="grid gap-x-10 md:grid-cols-2">
        {projects.map(({slug, title}) => (
          <li key={slug} className="border-b border-slate-500/30">
            <Link className="block py-4 underline-offset-4 hover:underline" href={'/projects/' + slug}>{title} &rarr;</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
