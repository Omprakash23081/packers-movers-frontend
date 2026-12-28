import MobileList from '@/components/MobileList';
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
    <section className="mx-auto max-w-[1344px] px-5 py-7 sm:py-10 lg:py-14 lg:px-10" id="services">
      <h2 className="mb-6 lg:mb-8 text-2xl sm:text-3xl font-bold md:text-4xl">Moving services in Nagpur</h2>
      <MobileList label="services" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map(({ icon: Icon, title, slug, detail }) => (
          <Link key={slug} href={'/services/' + slug}
            className="rounded-xl border border-white/10 bg-section p-5 sm:p-6 text-white transition-colors hover:border-primary">
            <div className="mb-4 sm:mb-5 flex justify-between">
              <Icon size={28} className="text-blue-400" /><ArrowUpRight size={20} />
            </div>
            <h3 className="mb-2 text-lg font-bold">{title}</h3>
            <p className="text-sm leading-6 text-slate-300">{detail}</p>
          </Link>
        ))}
      </MobileList>
    </section>
  );
}
