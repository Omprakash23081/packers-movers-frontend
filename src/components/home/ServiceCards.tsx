import { ArrowUpRight, Bike, Building2, Car, Home, MapPin, PackageOpen, Truck, Warehouse } from 'lucide-react';
import Link from 'next/link';

const services = [
  { icon: Home, title: 'House shifting', slug: 'house-shifting', detail: 'Furniture, appliances and fragile items packed room by room.' },
  { icon: Building2, title: 'Office relocation', slug: 'office-relocation', detail: 'Plan workstation, file and equipment moves around office hours.' },
  { icon: Car, title: 'Car transport', slug: 'car-transport', detail: 'Compare carrier options, pickup points and delivery dates.' },
  { icon: Bike, title: 'Bike transport', slug: 'bike-transport', detail: 'Arrange protective wrapping and transport for your two-wheeler.' },
  { icon: MapPin, title: 'Local shifting', slug: 'local-shifting', detail: 'Coordinate pickup, parking and lift access across Nagpur.' },
  { icon: Warehouse, title: 'Warehouse storage', slug: 'warehouse-storage', detail: 'Store household or office items between moving dates.' },
  { icon: PackageOpen, title: 'Packing & unpacking', slug: 'packing-unpacking', detail: 'Choose packing materials and label boxes for each room.' },
  { icon: Truck, title: 'Loading & unloading', slug: 'loading-unloading', detail: 'Arrange lifting help at either end of your move.' },
];

export default function ServiceCards() {
  return (
    <section className="moving-wrap py-14 md:py-20" id="services">
      <h2 className="mb-8 text-3xl font-bold md:text-4xl">Moving services in Nagpur</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map(({ icon: Icon, title, slug, detail }) => (
          <Link key={slug} href={'/services/' + slug}
            className="rounded-xl border border-slate-300 bg-white p-6 text-[#112e4e] transition-colors hover:border-orange-500">
            <div className="mb-5 flex justify-between">
              <Icon size={30} className="text-[#dc4808]" /><ArrowUpRight size={20} />
            </div>
            <h3 className="mb-2 text-lg font-bold">{title}</h3>
            <p className="text-sm leading-6 text-slate-600">{detail}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
