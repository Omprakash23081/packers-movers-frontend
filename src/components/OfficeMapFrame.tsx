'use client';

import { useEffect, useRef, useState } from 'react';

export default function OfficeMapFrame({ compact }: { compact: boolean }) {
  const container = useRef<HTMLDivElement>(null);
  const [frameKey, setFrameKey] = useState(0);

  useEffect(() => {
    const element = container.current;
    if (!element) return;
    let lastW = Math.round(element.clientWidth);
    let lastH = Math.round(element.clientHeight);
    let lastDpr = window.devicePixelRatio || 1;
    let timer: ReturnType<typeof setTimeout>;

    const scheduleReload = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        setFrameKey((key) => key + 1);
      }, 220);
    };

    const observer = new ResizeObserver(([entry]) => {
      const w = Math.round(entry.contentRect.width);
      const h = Math.round(entry.contentRect.height);
      const dpr = window.devicePixelRatio || 1;
      if (!w || !h) return;
      if (Math.abs(w - lastW) < 20 && Math.abs(h - lastH) < 20 && dpr === lastDpr) return;
      lastW = w;
      lastH = h;
      lastDpr = dpr;
      scheduleReload();
    });

    observer.observe(element);

    const handleResize = () => {
      const dpr = window.devicePixelRatio || 1;
      if (dpr !== lastDpr) {
        lastDpr = dpr;
        scheduleReload();
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div
      ref={container}
      className={
        compact
          ? 'w-full h-64 overflow-hidden rounded-2xl border border-white/10 bg-slate-900 sm:h-72 lg:h-[360px] xl:h-96'
          : 'w-full h-64 overflow-hidden rounded-2xl border border-white/10 bg-slate-900 sm:h-72 lg:h-full lg:min-h-[360px] xl:min-h-96'
      }
    >
      <iframe
        key={frameKey}
        title="Sariputra Society, Wadi, Nagpur"
        src="https://www.google.com/maps?q=21.161080583222617,78.99654007430998&z=15&output=embed"
        width="100%"
        height="100%"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        className="block h-full w-full border-0"
        style={{ width: '100%', height: '100%', border: 0 }}
      />
    </div>
  );
}
