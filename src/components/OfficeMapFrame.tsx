'use client';

import { Check, Copy, Layers, Map as MapIcon, Maximize2, Navigation, X } from "lucide-react";
import { useEffect, useRef, useState } from 'react';

export default function OfficeMapFrame({ compact, address, directions }: { compact: boolean; address: string; directions: string }) {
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

  const dialog = useRef<HTMLDialogElement>(null);
  const [satellite, setSatellite] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'manual'>('idle');

  useEffect(() => {
    if (copyState !== 'copied') return;
    const reset = setTimeout(() => setCopyState('idle'), 2500);
    return () => clearTimeout(reset);
  }, [copyState]);

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(address);
      setCopyState('copied');
    } catch {
      setCopyState('manual');
    }
  }

  function toolbar(large: boolean) {
    const SizeIcon = large ? X : Maximize2;
    return (
      <div className="flex items-center justify-between gap-1 bg-[#101c32] p-1.5 text-xs font-semibold text-slate-200 sm:text-sm">
        <div role="group" aria-label="Map view" className="flex rounded-xl bg-black/25 p-0.5">
          {[false, true].map(aerial => (
            <button key={String(aerial)} type="button" aria-pressed={aerial === satellite}
              onClick={() => setSatellite(aerial)}
              className="flex min-h-10 items-center gap-1.5 rounded-lg px-2 hover:bg-white/10 aria-pressed:bg-blue-600 aria-pressed:text-white sm:px-3">
              {aerial ? <Layers size={15} aria-hidden /> : <MapIcon size={15} aria-hidden />}
              {aerial ? 'Satellite' : 'Map'}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1">
          <button type="button" onClick={copyAddress} title="Copy office address" aria-label="Copy office address"
            className="flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg hover:bg-white/10 sm:px-2">
            {copyState === 'copied' ? <Check size={17} className="text-emerald-400" /> : <Copy size={17} />}
            <span className="hidden min-[520px]:inline">{copyState === 'copied' ? 'Copied' : 'Copy address'}</span>
          </button>
          <button type="button" aria-label={large ? 'Close map' : 'Expand map'} title={large ? 'Close map' : 'Expand map'}
            onClick={() => {
              if (large) dialog.current?.close();
              else {
                setExpanded(true);
                dialog.current?.showModal();
              }
            }}
            className="grid size-11 place-items-center rounded-lg border border-white/10 bg-white/5 hover:bg-white/15">
            <SizeIcon size={18} />
          </button>
        </div>
      </div>
    );
  }

  function mapView(large: boolean) {
    return (
      <div className="relative min-h-0 flex-1">
        <iframe
          key={large ? 'expanded' : frameKey}
          title="Sariputra Society, Wadi, Nagpur"
          src={`https://www.google.com/maps?q=21.161080583222617,78.99654007430998&z=${satellite ? 17 : 15}&t=${satellite ? 'k' : 'm'}&output=embed`}
          loading={large ? 'eager' : 'lazy'}
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-0 block h-full w-full border-0"
        />
        <div role="status" className="pointer-events-none absolute inset-x-2 top-2 flex justify-center">
          {copyState === 'copied' && <span className="rounded-lg bg-slate-950 px-3 py-2 text-sm text-white">Address copied</span>}
          {copyState === 'manual' && (
            <div className="pointer-events-auto flex max-w-md items-start gap-2 rounded-lg bg-slate-950 p-3 text-sm text-white">
              <span>Select and copy this address below.<br /><span className="select-all text-blue-200">{address}</span></span>
              <button type="button" aria-label="Dismiss" onClick={() => setCopyState('idle')}><X size={18} /></button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <>
      <div ref={container} className={`flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900 ${compact ? '' : 'lg:h-full'}`}>
        {toolbar(false)}
        <div className="flex h-64 flex-col sm:h-72 lg:h-auto lg:min-h-[360px] lg:flex-1 xl:min-h-96">
          {mapView(false)}
        </div>
      </div>
      <dialog ref={dialog} aria-label="Wadi office map" onClose={() => setExpanded(false)}
        className="fixed inset-0 m-auto h-[88dvh] max-h-[94dvh] w-[94vw] max-w-6xl overflow-hidden rounded-2xl border border-white/15 bg-slate-900 p-0 text-white backdrop:bg-black/75">
        {expanded && (
          <div className="flex h-full flex-col">
            {toolbar(true)}
            {mapView(true)}
            <div className="flex flex-wrap items-center justify-between gap-3 p-4">
              <span className="text-sm font-semibold">Wadi, Nagpur</span>
              <a href={directions} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-2 rounded-xl bg-blue-600 px-4 text-sm font-semibold hover:bg-blue-700">
                <Navigation size={16} /> Directions from my location
              </a>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
