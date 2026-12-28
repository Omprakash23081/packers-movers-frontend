import MobileList from '@/components/MobileList';
import Link from 'next/link';

const localMoves = [
  ['Packers and movers in Nagpur', 'packers-and-movers-nagpur'],
  ['House shifting in Wadi', 'house-shifting-wadi-nagpur'],
  ['Home moving across Nagpur', 'house-shifting-nagpur'],
  ['Office relocation in Nagpur', 'office-relocation-nagpur'],
  ['Car transport in Nagpur', 'car-transport-nagpur'],
  ['Bike transport in Nagpur', 'bike-transport-nagpur'],
  ['Storage in Nagpur', 'warehouse-storage-nagpur'],
];

export default function LocalServices() {
  return (
    <section className="bg-section py-7 sm:py-10 lg:py-14 text-white">
      <div className="mx-auto grid max-w-[1344px] gap-4 sm:gap-8 px-5 md:grid-cols-2 lg:px-10">
        <div>
          <h2 className="mb-3 text-xl sm:text-3xl font-bold">Plan a move from Wadi</h2>
          <p className="max-w-md text-sm leading-6 sm:text-base sm:leading-7 text-slate-200">
            For a local move, share both neighbourhoods, floor numbers and lift access.
            For an intercity move, add the destination PIN code and your preferred delivery dates.
          </p>
          <Link className="mt-5 inline-block underline underline-offset-4" href="/contact">Contact the Nagpur office</Link>
        </div>
        <div>
          <MobileList as="ul" label="local services" className="grid gap-3 text-sm sm:grid-cols-2 sm:text-base">
          {localMoves.map(([label, path]) => <li key={path}><Link className="hover:underline" href={'/' + path}>{label} &rarr;</Link></li>)}
          </MobileList>
        </div>
      </div>
    </section>
  );
}
