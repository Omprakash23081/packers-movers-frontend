import MobileList from '@/components/MobileList';
import Link from 'next/link';
import { projects } from '@/lib/projects';

export default function Gallery() {
  return (
    <section id="gallery" className="mx-auto max-w-[1344px] px-5 pt-7 pb-4 sm:pt-5 sm:pb-10 lg:pt-7 lg:pb-14 lg:px-10">
      <h2 className="mb-6 text-2xl sm:text-3xl font-bold">Moving examples</h2>
      <MobileList as="ul" label="examples" className="grid gap-x-10 md:grid-cols-2">
        {projects.map(({slug, title}) => (
          <li key={slug} className="border-b border-slate-500/30">
            <Link className="block py-4 underline-offset-4 hover:underline" href={'/projects/' + slug}>{title} &rarr;</Link>
          </li>
        ))}
      </MobileList>
    </section>
  );
}
