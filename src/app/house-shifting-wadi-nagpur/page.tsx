import Link from 'next/link';
import NagpurQuoteForm from '@/components/forms/NagpurQuoteForm';
import MovingFAQs from '@/components/seo/MovingFAQs';

export const metadata = {
  title: 'House Shifting in Wadi, Nagpur',
  description: 'Plan a move around Dawalameti and Amravati Road in Wadi. Check vehicle access, packing needs and lift timings, then request a Nagpur house shifting estimate.',
  alternates: { canonical: '/house-shifting-wadi-nagpur' },
};

const faqs = [
  {
    question: 'What if a moving truck cannot enter my lane in Wadi?',
    answer: 'Share a photo of the entrance and the distance from your door to the nearest loading point. Ask for the cost of a smaller vehicle or extra carrying distance before booking.',
  },
  {
    question: 'Can I get an estimate before my apartment is packed?',
    answer: 'Yes. Send a room-by-room list, photos of large appliances and furniture, and the floor and lift details at both homes. Note which items you plan to pack yourself.',
  },
  {
    question: 'Where can I discuss a move in person?',
    answer: 'Call +91 7387661300 to arrange a visit to Plot No. 78 B, Sariputra Housing Society, Ganesh Nagar, Dawalameti, Amravati Road, Wadi, Nagpur 440023.',
  },
];

export default function WadiHouseShifting() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-12 pt-32">
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-primary">
        <Link href="/">Home</Link> / <Link href="/packers-and-movers-nagpur">Nagpur</Link> / Wadi
      </nav>
      <div className="grid gap-12 lg:grid-cols-5">
        <article className="space-y-6 leading-relaxed lg:col-span-3">
          <h1 className="text-4xl font-black tracking-tight md:text-5xl">House shifting in Wadi, Nagpur</h1>
          <p>Moving from Dawalameti or Ganesh Nagar? Our Wadi office is in Sariputra Housing Society, off Amravati Road. Call <a className="text-primary" href="tel:+917387661300">+91 7387661300</a> to discuss your pickup point and moving date.</p>
          <h2 className="text-2xl font-bold">Plan the pickup from your building</h2>
          <p>Send the entrance location as well as the postal address. If the entrance is on a side lane off Amravati Road, indicate where a truck can stop and how far the crew will carry boxes. For a flat, check service lift hours with the society before choosing a slot.</p>
          <h2 className="text-2xl font-bold">Compare quotes for the same work</h2>
          <ul className="list-disc space-y-3 pl-5">
            <li>List beds, wardrobes and appliances that need dismantling or special handling.</li>
            <li>Request separate amounts for packing, labour, vehicle hire and reassembly.</li>
            <li>For a move across Nagpur, check whether a second trip is included. For an intercity move, confirm the delivery window and unloading charges.</li>
          </ul>
          <Link className="inline-block text-primary underline" href="/services/house-shifting">Explore household packing and shifting services</Link>
        </article>
        <aside className="self-start rounded-3xl border border-border bg-section p-6 lg:col-span-2">
          <h2 className="mb-6 text-2xl font-bold">Request a moving estimate</h2>
          <NagpurQuoteForm />
        </aside>
      </div>
      <MovingFAQs faqs={faqs} />
    </div>
  );
}
