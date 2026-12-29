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
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background/95 text-white backdrop-blur-md"
      onKeyDown={e => { if (e.key === 'Escape') setOpen(false); }}>
      <div className="mx-auto flex h-[68px] max-w-[1344px] items-center justify-between gap-2 px-4 sm:h-[72px] sm:gap-3 sm:px-5 lg:h-[84px] lg:px-10">
        <Link href="/" className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-2.5" onClick={() => setOpen(false)}>
          <Image
            src="/brand-location.png"
            width={52}
            height={52}
            alt="Sunita Cargo Packers & Movers logo"
            priority
            className="h-9 w-9 shrink-0 object-contain sm:h-10 sm:w-10 lg:h-12 lg:w-12"
          />
          <span className="text-[18px] font-extrabold leading-none tracking-[-.05em] sm:text-[22px] lg:text-[26px]">
            Sunita<span className="text-primary">Cargo</span>
            <span className="mt-0.5 block text-[9px] font-bold uppercase tracking-[.14em] text-slate-300 sm:mt-1 sm:text-[10px] sm:tracking-[.165em] lg:text-[11px] lg:tracking-[.21em]">Packers &amp; Movers</span>
          </span>
        </Link>
        <nav id="site-nav" aria-label="Main" className={(open ? 'flex' : 'hidden') + ' absolute inset-x-0 top-full max-h-[calc(100vh-68px)] flex-col overflow-y-auto border-b border-white/10 bg-background p-5 text-sm font-semibold shadow-2xl lg:static lg:flex lg:max-h-none lg:flex-row lg:items-center lg:gap-5 lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none xl:gap-8'}>
          {pages.map(([label, href]) => {
            const isActive = href === '/' ? path === '/' : path?.startsWith(href);
            return (
              <Link key={href} href={href} onClick={() => setOpen(false)}
                aria-current={isActive ? 'page' : undefined}
                className="py-3 transition-colors hover:text-blue-400 aria-[current=page]:text-blue-400">{label}</Link>
            );
          })}
          <Link className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 py-3 font-bold text-white sm:hidden" href="/track" onClick={() => setOpen(false)}>
            <Truck size={18} /> Track shipment
          </Link>
        </nav>
        <div className="flex shrink-0 items-center gap-2 sm:gap-4 xl:gap-6">
          <a className="flex h-10 w-10 items-center justify-center rounded-lg font-bold transition-colors hover:bg-white/10 hover:text-blue-400 xl:h-auto xl:w-auto xl:gap-2 xl:hover:bg-transparent" href="tel:+917387661300" aria-label="Call +91 7387661300">
            <Phone size={19} className="text-blue-400" /><span className="hidden xl:inline">+91 73876 61300</span>
          </a>
          <Link href="/track" onClick={() => setOpen(false)} className="hidden items-center gap-2 whitespace-nowrap rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 sm:flex lg:py-3">
            <Truck size={18} /> Track shipment
          </Link>
          <button aria-label={open ? 'Close menu' : 'Open menu'} aria-controls="site-nav" aria-expanded={open}
            onClick={() => setOpen(!open)} className="flex h-10 w-10 items-center justify-center rounded-lg transition-colors hover:bg-white/10 lg:hidden">{open ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>
    </header>
  );
}
