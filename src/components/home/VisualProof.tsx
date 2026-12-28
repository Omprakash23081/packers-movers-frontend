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
    <section className="bg-[#112e4e] py-14 text-white">
      <div className="moving-wrap grid gap-8 md:grid-cols-2">
        <div>
          <h2 className="mb-4 text-3xl font-bold">Plan a move from Wadi</h2>
          <p className="max-w-md leading-7 text-slate-200">
            For a local move, share both neighbourhoods, floor numbers and lift access.
            For an intercity move, add the destination PIN code and your preferred delivery dates.
          </p>
          <Link className="mt-5 inline-block underline underline-offset-4" href="/contact">Contact the Nagpur office</Link>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {localMoves.map(([label, path]) => <li key={path}><Link className="hover:underline" href={'/' + path}>{label} &rarr;</Link></li>)}
        </ul>
      </div>
    </section>
  );
}
