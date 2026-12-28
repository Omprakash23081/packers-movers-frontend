'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Phone, Truck } from 'lucide-react';
import { usePathname } from 'next/navigation';

const pages = [
  ['Home', '/'], ['Services', '/services'], ['About us', '/about'],
  ['Blog', '/blog'], ['Feedback', '/feedback'], ['Contact', '/contact'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white text-[#112e4e]"
      onKeyDown={e => { if (e.key === 'Escape') setOpen(false); }}>
      <div className="mx-auto flex h-[72px] max-w-[1344px] items-center justify-between gap-3 px-5 lg:h-[84px] lg:px-10">
        <Link href="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <Image src="/mark.svg" width={48} height={48} alt="" className="w-10 lg:w-12" />
          <span className="text-[22px] font-extrabold leading-none tracking-[-.055em] lg:text-[26px]">
            Sunita<span className="text-[#e74d0c]">Cargo</span>
            <span className="mt-1 block text-[10px] font-bold uppercase tracking-[.165em] lg:text-[11px] lg:tracking-[.21em]">Packers &amp; Movers</span>
          </span>
        </Link>
        <nav id="site-nav" aria-label="Main" className={(open ? 'flex' : 'hidden') + ' absolute inset-x-0 top-full flex-col border-t bg-white p-5 text-sm font-semibold shadow-lg lg:static lg:flex lg:flex-row lg:items-center lg:gap-5 lg:border-0 lg:p-0 lg:shadow-none xl:gap-8'}>
          {pages.map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}
              aria-current={href === path ? 'page' : undefined}
              className="py-3 hover:text-[#c94108] aria-[current=page]:text-[#c94108]">{label}</Link>
          ))}
          <Link className="py-3 sm:hidden" href="/track" onClick={() => setOpen(false)}>Track shipment</Link>
        </nav>
        <div className="flex items-center gap-4 xl:gap-6">
          <a className="flex items-center gap-2 font-bold" href="tel:+917387661300" aria-label="Call +91 7387661300">
            <Phone size={19} className="text-[#db4809]" /><span className="hidden xl:inline">+91 73876 61300</span>
          </a>
          <Link href="/track" onClick={() => setOpen(false)} className="hidden items-center gap-2 rounded-lg bg-[#112e4e] px-4 py-3 text-sm font-semibold text-white hover:bg-[#214872] sm:flex">
            <Truck size={18} /> Track shipment
          </Link>
          <button aria-label={open ? 'Close menu' : 'Open menu'} aria-controls="site-nav" aria-expanded={open}
            onClick={() => setOpen(!open)} className="p-2 lg:hidden">{open ? <X /> : <Menu />}</button>
        </div>
      </div>
    </header>
  );
}
