'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { Button } from '@/components/ui/Button';
import { Search, Map, PackageCheck, Truck, Phone, ChevronRight, Clock, MapPin } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import PageHero from '@/components/layout/PageHero';
import { API_BASE_URL } from '@/lib/api-config';

interface Shipment {
  currentStatus: string;
  trackingId: string;
  origin: string;
  destination: string;
  vehicleNumber?: string;
  driverName?: string;
  driverPhone?: string;
  updates: { status: string; timestamp: string; location: string }[];
}

export default function TrackShipment() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto flex min-h-[50vh] max-w-[1344px] flex-col items-center justify-center gap-3 px-5 py-8 sm:py-20 text-center">
          <PackageCheck className="h-10 w-10 animate-pulse text-primary" />
          <h1 className="text-xl sm:text-2xl font-bold text-white">Track your shipment</h1>
          <p className="text-sm text-slate-400">Loading tracking tool...</p>
        </div>
      }
    >
      <TrackContent />
    </Suspense>
  );
}

const STAGES = [
  { status: 'booked', label: 'Booked', icon: MapPin },
  { status: 'packing', label: 'Packed', icon: PackageCheck },
  { status: 'in_transit', label: 'In Transit', icon: Truck },
  { status: 'out_for_delivery', label: 'Out for Delivery', icon: MapPin },
  { status: 'delivered', label: 'Delivered', icon: PackageCheck },
];

function TrackContent() {
  const searchParams = useSearchParams();
  const [trackingId, setTrackingId] = useState('');
  const [shipment, setShipment] = useState<Shipment | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showFullLogs, setShowFullLogs] = useState(false);

  const performTracking = async (id: string) => {
    if (!id.trim()) return;
    setLoading(true);
    setError('');
    setShipment(null);

    try {
      const res = await fetch(`${API_BASE_URL}/shipments/track/${id.trim().toUpperCase()}`);
      const data = await res.json();

      if (data.success) {
        setShipment(data.data);
      } else {
        setError(data.message || 'Tracking ID not found. Please check and try again.');
      }
    } catch {
      setError('Unable to fetch tracking details right now. Please check your connection or call +91 7387661300.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const id = searchParams.get('id');
    if (id) {
      setTrackingId(id);
      performTracking(id);
    }
  }, [searchParams]);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    performTracking(trackingId);
  };

  const getStatusProgress = (status: string) => {
    switch (status) {
      case 'booked':
        return 10;
      case 'packing':
        return 30;
      case 'in_transit':
        return 65;
      case 'out_for_delivery':
        return 90;
      case 'delivered':
        return 100;
      default:
        return 0;
    }
  };

  const statusOrder = STAGES.map((s) => s.status);

  return (
    <div className="w-full [overflow-wrap:anywhere]">
      <PageHero
        centered
        showTruckArt={false}
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Track Shipment' }]}
        badge={
          <>
            <PackageCheck size={14} /> Real-Time Live Tracking
          </>
        }
        title={
          <>
            Track Your <span className="text-primary">Shipment</span>
          </>
        }
        description="Enter your 10-digit mobile number or Tracking ID to check the current status and delivery log of your cargo."
      />

      <section className="mx-auto max-w-4xl px-5 py-7 sm:py-10 lg:py-14">
        {/* Search Form */}
        <div className="rounded-2xl sm:rounded-3xl border border-white/10 bg-section p-4 shadow-2xl sm:p-8">
          <form onSubmit={handleTrack} className="flex flex-col gap-4 sm:flex-row sm:items-end">
            <div className="flex-1 space-y-1.5">
              <label htmlFor="tracking-input" className="block text-xs font-semibold text-slate-300">
                Tracking ID or Mobile Number
              </label>
              <div className="relative">
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" />
                <input
                  id="tracking-input"
                  type="text"
                  required
                  placeholder="Enter Tracking ID or 10-digit Mobile"
                  value={trackingId}
                  onChange={(e) => setTrackingId(e.target.value)}
                  className="h-12 w-full rounded-xl border border-white/15 bg-background pl-11 pr-4 text-sm font-semibold uppercase tracking-wide text-white placeholder:normal-case placeholder:font-normal placeholder:tracking-normal placeholder:text-slate-500 outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/30"
                />
              </div>
            </div>
            <Button
              type="submit"
              disabled={loading}
              className="h-12 rounded-xl bg-blue-600 px-8 text-sm font-bold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700 disabled:opacity-70 sm:w-auto"
            >
              {loading ? (
                <div className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              ) : (
                'Track Shipment'
              )}
            </Button>
          </form>

          {error && (
            <div
              role="alert"
              className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-center text-sm font-medium text-red-300"
            >
              {error}
            </div>
          )}
        </div>

        {/* Tracking Result */}
        {shipment ? (
          <div className="mt-5 sm:mt-8 overflow-hidden rounded-2xl sm:rounded-3xl border border-white/10 bg-section shadow-2xl">
            <div className="border-b border-white/10 bg-background/40 p-4 sm:p-8">
              <div className="flex flex-col justify-between gap-4 sm:gap-5 sm:flex-row sm:items-center">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-300">
                    <span className="h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
                    Shipment Live
                  </span>
                  <h2 className="mt-3 flex items-center gap-3 text-xl font-extrabold capitalize tracking-tight text-white sm:text-3xl">
                    {shipment.currentStatus === 'delivered' ? (
                      <PackageCheck className="h-8 w-8 shrink-0 text-emerald-400" />
                    ) : (
                      <Truck className="h-8 w-8 shrink-0 text-primary" />
                    )}
                    {shipment.currentStatus.replace(/_/g, ' ')}
                  </h2>
                </div>

                <div className="rounded-2xl border border-primary/25 bg-primary/10 px-5 py-3.5 sm:text-right">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-blue-300">Tracking ID</p>
                  <p className="mt-0.5 font-mono text-xl font-extrabold text-white">{shipment.trackingId}</p>
                </div>
              </div>
            </div>

            <div className="space-y-5 sm:space-y-8 p-4 sm:p-8">
              {/* Route & Driver */}
              <div className="grid gap-4 sm:gap-5 md:grid-cols-2 grid-cols-1">
                <div className="rounded-2xl border border-white/10 bg-background p-4 sm:p-5">
                  <p className="mb-3 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-400">
                    <MapPin size={14} className="text-primary" /> Delivery Route
                  </p>
                  <div className="flex flex-wrap items-center gap-2 text-base font-bold text-white">
                    <span>{shipment.origin}</span>
                    <ChevronRight size={16} className="text-primary" />
                    <span>{shipment.destination}</span>
                  </div>
                </div>

                {shipment.driverName && (
                  <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-primary/20 bg-primary/5 p-4 sm:p-5">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-blue-300">Assigned In-Charge</p>
                      <p className="mt-1 text-base font-bold text-white">{shipment.driverName}</p>
                      <p className="text-xs font-medium text-slate-400">
                        {shipment.vehicleNumber || 'Vehicle update pending'}
                      </p>
                    </div>
                    {shipment.driverPhone && (
                      <a
                        href={`tel:${shipment.driverPhone}`}
                        aria-label={`Call ${shipment.driverName}`}
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white transition-colors hover:bg-blue-700"
                      >
                        <Phone size={18} />
                      </a>
                    )}
                  </div>
                )}
              </div>

              {/* Progress Bar */}
              <div className="space-y-2.5">
                <div className="flex items-end justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Journey Progress</span>
                  <span className="text-lg font-extrabold text-white">{getStatusProgress(shipment.currentStatus)}%</span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full border border-white/10 bg-background p-0.5">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 to-primary transition-all duration-700"
                    style={{ width: `${getStatusProgress(shipment.currentStatus)}%` }}
                  />
                </div>
              </div>

              {/* Stage Timeline */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-5 sm:gap-2">
                {STAGES.map((stage, index) => {
                  const currentIndex = statusOrder.indexOf(shipment.currentStatus);
                  const stageIndex = statusOrder.indexOf(stage.status);
                  const isCompleted =
                    currentIndex > stageIndex ||
                    (currentIndex === stageIndex && shipment.currentStatus === 'delivered');
                  const isActive = shipment.currentStatus === stage.status && !isCompleted;
                  const Icon = stage.icon;

                  return (
                    <div key={stage.status} className="relative flex items-center gap-3 sm:flex-col sm:text-center">
                      {index < STAGES.length - 1 && (
                        <div
                          aria-hidden="true"
                          className="hidden sm:block absolute left-1/2 top-5 h-0.5 w-full bg-white/10"
                        >
                          <div
                            className={`h-full bg-primary transition-all duration-500 ${
                              currentIndex > stageIndex ? 'w-full' : 'w-0'
                            }`}
                          />
                        </div>
                      )}
                      <span
                        className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                          isCompleted
                            ? 'border-primary bg-primary text-white'
                            : isActive
                              ? 'border-primary bg-primary/20 text-blue-300'
                              : 'border-white/10 bg-background text-slate-500'
                        }`}
                      >
                        <Icon size={18} />
                      </span>
                      <span
                        className={`text-xs font-bold ${
                          isCompleted || isActive ? 'text-white' : 'text-slate-500'
                        }`}
                      >
                        {stage.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {showFullLogs && (
                <div className="space-y-3 border-t border-white/10 pt-5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Activity Records</h3>
                  <div className="space-y-3 border-l border-white/15 pl-4">
                    {shipment.updates
                      .slice()
                      .reverse()
                      .map((update, idx) => (
                        <div key={idx} className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:justify-between">
                          <div>
                            <p className="text-sm font-semibold text-white">{update.status}</p>
                            <p className="text-xs text-slate-400">{update.location}</p>
                          </div>
                          <span className="text-xs text-slate-500">
                            {new Date(update.timestamp).toLocaleString('en-IN')}
                          </span>
                        </div>
                      ))}
                  </div>
                </div>
              )}

              <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2.5 text-xs text-slate-400">
                  <Clock size={15} className="text-primary" />
                  <span>
                    Last updated:{' '}
                    <strong className="text-slate-200">
                      {shipment.updates[shipment.updates.length - 1]?.timestamp
                        ? new Date(shipment.updates[shipment.updates.length - 1].timestamp).toLocaleDateString('en-IN')
                        : 'Pending'}
                    </strong>
                  </span>
                </div>
                <Button
                  type="button"
                  onClick={() => setShowFullLogs(!showFullLogs)}
                  variant="outline"
                  className="h-10 rounded-lg border-white/15 px-4 text-xs font-semibold text-white hover:bg-white/10"
                >
                  {showFullLogs ? 'Hide Log History' : 'View Full Log History'}
                </Button>
              </div>
            </div>

            <div className="border-t border-white/10 bg-primary/5 px-6 py-4 text-center text-xs text-slate-300">
              Questions about your shipment? Call Support at{' '}
              <a href="tel:+917387661300" className="font-bold text-primary hover:underline">
                +91 7387661300
              </a>
            </div>
          </div>
        ) : (
          <p className="mt-6 flex items-center justify-center gap-2 text-center text-sm text-slate-400">
            <Map size={16} className="text-primary shrink-0" />
            Need help finding your tracking ID? Call{' '}
            <a href="tel:+917387661300" className="font-semibold text-primary hover:underline">
              +91 7387661300
            </a>
          </p>
        )}
      </section>
    </div>
  );
}
