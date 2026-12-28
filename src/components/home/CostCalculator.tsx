'use client';

import { useState, useEffect, useId } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calculator,
  MapPin,
  Home,
  ArrowRightLeft,
  Info,
  Loader2,
  Sparkles,
  ChevronRight,
  ChevronDown,
  CheckCircle2,
  Building2,
  Car,
  ArrowRight,
  Phone,
} from 'lucide-react';
import { fetchPrices } from '@/lib/pricing';

const CATEGORIES = [
  { id: 'house', label: 'House Shifting', shortLabel: 'House', icon: Home },
  { id: 'office', label: 'Office Relocation', shortLabel: 'Office', icon: Building2 },
  { id: 'vehicle', label: 'Car & Bike', shortLabel: 'Vehicle', icon: Car },
];

const CITIES = [
  "Agra", "Ahmedabad", "Akola", "Allahabad", "Alwar", "Amravati", "Ambala", "Ankleshwar", "Aurangabad", "Banaras",
  "Bangalore", "Baroda", "Bhandara", "Bhiwandi", "Bhopal", "Bhubaneswar", "Bhuj", "Bikaner", "Calicut",
  "Chandigarh", "Chandrapur", "Chennai", "Chhindwara", "Cochin", "Coimbatore", "Cuttack", "Dehradun", "Delhi", "Dwarka",
  "Faridabad", "Gandhidham", "Ghaziabad", "Goa", "Gondia", "Greater Noida", "Gurgaon", "Guwahati",
  "Gwalior", "Haridwar", "Hisar", "Hubli", "Hyderabad", "Indore", "Jabalpur", "Jaipur",
  "Jammu", "Jamshedpur", "Jamnagar", "Jodhpur", "Kalighat", "Kanpur", "Kolhapur", "Kolkata",
  "Korba", "Kota", "Kottayam", "Lucknow", "Ludhiana", "Madurai", "Manesar", "Mangalore",
  "Meerut", "Mumbai", "Mysore", "Nagpur", "Nasik", "Navi Mumbai", "Neemrana", "Noida",
  "Panipat", "Patalganga", "Patna", "Pondicherry", "Port Blair", "Pune", "Raigarh", "Raipur",
  "Rajkot", "Ramtek", "Ranchi", "Renukoot", "Rourkela", "Rudrapur", "Secunderabad", "Shillong",
  "Siliguri", "Surat", "Tinsukia", "Tirupur", "Trichy", "Trivandrum", "Udaipur", "Vapi",
  "Varanasi", "Vijayawada", "Visakhapatnam", "Wardha", "Yavatmal"
];

const CATEGORY_OPTIONS: Record<string, string[]> = {
  house: ["1 BHK Home", "2 BHK Home", "3 BHK Home", "4 BHK / Villa"],
  office: ["Small Office", "Medium Office", "Large Office", "Corporate Hub"],
  vehicle: ["Bike Only", "Car Only", "Car + Bike", "Luxury Vehicle"]
};

// Coordinates for supported cities (Lat, Lng)
export const CITY_COORDS: Record<string, [number, number]> = {
  "Nagpur": [21.1458, 79.0882],
  "Mumbai": [19.0760, 72.8777],
  "Pune": [18.5204, 73.8567],
  "Delhi": [28.6139, 77.2090],
  "Bangalore": [12.9716, 77.5946],
  "Hyderabad": [17.3850, 78.4867],
  "Chennai": [13.0827, 80.2707],
  "Kolkata": [22.5726, 88.3639],
  "Ahmedabad": [23.0225, 72.5714],
  "Surat": [21.1702, 72.8311],
  "Jaipur": [26.9124, 75.7873],
  "Lucknow": [26.8467, 80.9462],
  "Kanpur": [26.4499, 80.3319],
  "Indore": [22.7196, 75.8577],
  "Thane": [19.2183, 72.9781],
  "Bhopal": [23.2599, 77.4126],
  "Visakhapatnam": [17.6868, 83.2185],
  "Pimpri-Chinchwad": [18.6298, 73.7997],
  "Patna": [25.5941, 85.1376],
  "Vadodara": [22.3072, 73.1812],
  "Ghaziabad": [28.6692, 77.4538],
  "Ludhiana": [30.9010, 75.8573],
  "Agra": [27.1767, 78.0081],
  "Nashik": [19.9975, 73.7898],
  "Faridabad": [28.4089, 77.3178],
  "Meerut": [28.9845, 77.7064],
  "Rajkot": [22.3039, 70.8022],
  "Kalyan-Dombivli": [19.2403, 73.1305],
  "Vasai-Virar": [19.3919, 72.8397],
  "Varanasi": [25.3176, 82.9739],
  "Srinagar": [34.0837, 74.7973],
  "Aurangabad": [19.8762, 75.3433],
  "Dhanbad": [23.7957, 86.4304],
  "Amritsar": [31.6340, 74.8723],
  "Navi Mumbai": [19.0330, 73.0297],
  "Allahabad": [25.4358, 81.8463],
  "Ranchi": [23.3441, 85.3096],
  "Howrah": [22.5851, 88.3307],
  "Coimbatore": [11.0168, 76.9558],
  "Jabalpur": [23.1815, 79.9864],
  "Gwalior": [26.2124, 78.1772],
  "Vijayawada": [16.5062, 80.6480],
  "Jodhpur": [26.2389, 73.0243],
  "Madurai": [9.9252, 78.1198],
  "Raipur": [21.2514, 81.6296],
  "Kota": [25.2138, 75.8648],
  "Chandigarh": [30.7333, 76.7794],
  "Guwahati": [26.1445, 91.7362],
  "Solapur": [17.6599, 75.9064],
  "Hubli-Dharwad": [15.3647, 75.1240],
  "Mysore": [12.2958, 76.6394],
  "Tiruchirappalli": [10.7905, 78.7047],
  "Bareilly": [28.3670, 79.4304],
  "Aligarh": [27.8974, 78.0880],
  "Tiruppur": [11.1085, 77.3411],
  "Gurgaon": [28.4595, 77.0266],
  "Moradabad": [28.8385, 78.7733],
  "Jalandhar": [31.3260, 75.5762],
  "Bhubaneswar": [20.2961, 85.8245],
  "Salem": [11.6643, 78.1460],
  "Warangal": [17.9689, 79.5941],
  "Guntur": [16.3067, 80.4365],
  "Bhiwandi": [19.2813, 73.0483],
  "Saharanpur": [29.9640, 77.5460],
  "Gorakhpur": [26.7606, 83.3731],
  "Bikaner": [28.0229, 73.3119],
  "Amravati": [20.9320, 77.7523],
  "Noida": [28.5355, 77.3910],
  "Jamshedpur": [22.8046, 86.2029],
  "Bhilai": [21.1938, 81.3509],
  "Cuttack": [20.4625, 85.8830],
  "Firozabad": [27.1500, 78.4000],
  "Kochi": [9.9312, 76.2673],
  "Bhavnagar": [21.7645, 72.1519],
  "Dehradun": [30.3165, 78.0322],
  "Durgapur": [23.4807, 87.3204],
  "Asansol": [23.6739, 86.9524],
  "Nanded": [19.1383, 77.3210],
  "Kolhapur": [16.7050, 74.2433],
  "Ajmer": [26.4499, 74.6399],
  "Gulbarga": [17.3297, 76.8343],
  "Jamnagar": [22.4707, 70.0577],
  "Ujjain": [23.1760, 75.7885],
  "Loni": [28.7500, 77.2833],
  "Siliguri": [26.7271, 88.3953],
  "Jhansi": [25.4484, 78.5685],
  "Ulhasnagar": [19.2215, 73.1645],
  "Nellore": [14.4426, 79.9865],
  "Jammu": [32.7266, 74.8570],
  "Belgaum": [15.8497, 74.4977],
  "Mangalore": [12.9141, 74.8560],
  "Ambattur": [13.1143, 80.1482],
  "Tirunelveli": [8.7139, 77.7567],
  "Malegaon": [20.5500, 74.5333],
  "Gaya": [24.7914, 85.0002],
  "Jalgaon": [21.0076, 75.5626],
  "Udaipur": [24.5854, 73.7125],
  "Maheshtala": [22.5033, 88.2325],
  "Goa": [15.2993, 74.1240],
  "Greater Noida": [28.4744, 77.5040],
  "Pondicherry": [11.9416, 79.8083],
  "Haridwar": [29.9457, 78.1642],
  "Akola": [20.7002, 77.0082],
  "Bhandara": [21.1685, 79.6548],
  "Chandrapur": [19.9540, 79.2961],
  "Chhindwara": [22.0574, 78.9382],
  "Gondia": [21.4549, 80.1983],
  "Ramtek": [21.3970, 79.3274],
  "Wardha": [20.7453, 78.6022],
  "Yavatmal": [20.3888, 78.1311],
  "Alwar": [27.5530, 76.6346],
  "Ambala": [30.3782, 76.7767],
  "Ankleshwar": [21.6264, 73.0152],
  "Banaras": [25.3176, 82.9739],
  "Baroda": [22.3072, 73.1812],
  "Bhuj": [23.2420, 69.6669],
  "Calicut": [11.2588, 75.7804],
  "Cochin": [9.9312, 76.2673],
  "Dwarka": [22.2442, 68.9685],
  "Gandhidham": [23.0805, 70.1260],
  "Hisar": [29.1492, 75.7217],
  "Hubli": [15.3647, 75.1240],
  "Kalighat": [22.5204, 88.3473],
  "Korba": [22.3597, 82.7501],
  "Kottayam": [9.5916, 76.5221],
  "Manesar": [28.3513, 76.9428],
  "Nasik": [19.9975, 73.7898],
  "Neemrana": [27.9942, 76.3888],
  "Panipat": [29.3909, 76.9635],
  "Patalganga": [18.8475, 73.1539],
  "Port Blair": [11.6234, 92.7265],
  "Raigarh": [21.8974, 83.3949],
  "Renukoot": [24.2084, 83.0336],
  "Rourkela": [22.2604, 84.8536],
  "Rudrapur": [28.9860, 79.3972],
  "Tinsukia": [27.5002, 95.3667],
  "Tirupur": [11.1085, 77.3411],
  "Trichy": [10.7905, 78.7047],
  "Trivandrum": [8.5241, 76.9366],
  "Vapi": [20.3717, 72.9030]
};

interface IPricingTier {
  type: string;
  costs: {
    upTo50km: string;
    upTo500km: string;
    upTo1000km: string;
    upTo1500km: string;
    upTo2500km: string;
  };
}

type CalculatorProps = { from?: string; to?: string; service?: string };

export default function CostCalculator({ from = 'Nagpur', to = '', service = '' }: CalculatorProps) {
  const category = service.startsWith('office') ? 'office' : /car|bike/.test(service) ? 'vehicle' : 'house';
  const uid = useId();
  const [activeCategory, setActiveCategory] = useState<string>(category);
  const [origin, setOrigin] = useState(CITIES.includes(from) ? from : '');
  const [destination, setDestination] = useState(CITIES.includes(to) ? to : '');
  const [moveSize, setMoveSize] = useState<string>(
    service === 'car-transport' ? 'Car Only' : service === 'car-bike-transport' ? 'Car + Bike' : CATEGORY_OPTIONS[category][0]
  );
  const [result, setResult] = useState<string | null>(null);
  const [calculating, setCalculating] = useState(false);
  const [pricingData, setPricingData] = useState<Record<string, IPricingTier[]>>({});
  const [distance, setDistance] = useState<number | null>(null);

  useEffect(() => {
    const fetchPricing = async () => {
      try {
        const response = await fetchPrices();
        const data = await response.json();
        const formattedData: Record<string, IPricingTier[]> = {};
        data.forEach((item: { category: string; tiers: IPricingTier[] }) => {
          formattedData[item.category] = item.tiers;
        });
        setPricingData(formattedData);
      } catch {
        // Handle silently
      }
    };
    fetchPricing();
  }, []);

  const calculateDistance = (city1: string, city2: string) => {
    if (city1 === city2) return 20;
    const coord1 = CITY_COORDS[city1];
    const coord2 = CITY_COORDS[city2];
    if (!coord1 || !coord2) return null;
    const R = 6371;
    const dLat = (coord2[0] - coord1[0]) * Math.PI / 180;
    const dLon = (coord2[1] - coord1[1]) * Math.PI / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(coord1[0] * Math.PI / 180) * Math.cos(coord2[0] * Math.PI / 180) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Math.round(R * c * 1.15);
  };

  const handleSwap = () => {
    if (!destination) return;
    const prev = origin;
    setOrigin(destination);
    setDestination(prev);
    setResult(null);
  };

  const handleCalculate = () => {
    if (!origin || !destination) return;
    setCalculating(true);
    setResult(null);

    setTimeout(() => {
      const d = calculateDistance(origin, destination);
      setDistance(d);
      const categoryTiers = pricingData[activeCategory] || [];
      const tier = categoryTiers.find((t) => t.type === moveSize);
      if (tier && d !== null && d <= 2500) {
        if (d <= 50) setResult(tier.costs.upTo50km);
        else if (d <= 500) setResult(tier.costs.upTo500km);
        else if (d <= 1000) setResult(tier.costs.upTo1000km);
        else if (d <= 1500) setResult(tier.costs.upTo1500km);
        else setResult(tier.costs.upTo2500km);
      } else {
        setResult('Contact for Quote');
      }
      setCalculating(false);
    }, 650);
  };

  return (
    <section
      id="calculator"
      className="relative overflow-hidden border-y border-white/10 bg-background py-7 sm:py-10 lg:py-14"
    >
      {/* Subtle Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-[420px] w-[420px] rounded-full bg-primary/15 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 h-[340px] w-[340px] rounded-full bg-blue-500/10 blur-[120px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1344px] px-4 sm:px-5 lg:px-10">
        {/* Section Heading */}
        <div className="mx-auto mb-5 max-w-4xl text-center sm:mb-7 lg:mb-8">
          <div className="mb-2 sm:mb-3 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/15 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-blue-300">
            <Sparkles size={13} /> Instant Estimator
          </div>
          <h2 className="text-2xl text-balance font-extrabold leading-tight tracking-tight text-white sm:text-[clamp(1.625rem,3.1vw,2.625rem)]">
            <span className="block text-[clamp(1.25rem,6.6vw,1.875rem)] leading-tight sm:hidden">
              <span className="whitespace-nowrap text-blue-400">Moving Cost</span> Calculator
            </span>
            <span className="hidden sm:inline">Know Your <span className="whitespace-nowrap text-primary">Moving Cost</span> in Seconds</span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            Pick your service, cities, and move size for an instant indicative price range.
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-4 sm:gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Calculator Form Card */}
          <div className="lg:col-span-7">
            <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/15 bg-section shadow-2xl shadow-black/40 sm:rounded-3xl">
              {/* Top Blue Accent Line */}
              <div className="h-1 w-full bg-gradient-to-r from-blue-500 via-primary to-sky-400" />

              {/* Category Switcher — All 3 tabs ALWAYS visible on every phone width */}
              <div className="border-b border-white/10 bg-background/50 p-3 sm:p-4 lg:p-6">
                <div
                  role="tablist"
                  aria-label="Service type"
                  className="grid grid-cols-3 gap-1.5 rounded-xl border border-white/10 bg-background p-1"
                >
                  {CATEGORIES.map(({ id, label, shortLabel, icon: Icon }) => {
                    const active = activeCategory === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => {
                          if (active) return;
                          setActiveCategory(id);
                          setMoveSize(CATEGORY_OPTIONS[id][0]);
                          setResult(null);
                        }}
                        className={`flex min-h-11 sm:min-h-0 items-center justify-center gap-1 rounded-lg px-1 sm:px-2 py-2 text-xs font-bold transition-all sm:flex-row sm:gap-2 sm:py-2.5 sm:text-xs lg:py-3 lg:text-sm ${
                          active
                            ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                            : 'text-slate-400 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <Icon size={16} className="shrink-0 max-[349px]:hidden" />
                        <span className="sm:hidden">{shortLabel}</span>
                        <span className="hidden sm:inline">{label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Fields */}
              <div className="flex flex-1 flex-col px-4 py-5 sm:p-7 lg:p-9">
                <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-end gap-1.5 sm:gap-3">
                  {/* <span className="sm:hidden">From</span><span className="hidden sm:inline">Starting City</span> */}
                  <div className="min-w-0 space-y-1.5">
                    <label
                      htmlFor={`${uid}-from`}
                      className="block text-xs sm:text-[11px] lg:text-xs font-bold uppercase tracking-wider text-blue-300"
                    >
                      <span className="sm:hidden">From</span><span className="hidden sm:inline">Starting City</span>
                    </label>
                    <div className="relative">
                      <MapPin
                        size={17}
                        className="pointer-events-none absolute hidden sm:block left-3.5 top-1/2 -translate-y-1/2 text-blue-400"
                      />
                      <select
                        id={`${uid}-from`}
                        value={origin}
                        onChange={(e) => {
                          setOrigin(e.target.value);
                          setResult(null);
                        }}
                        className="h-11 sm:h-12 lg:h-14 w-full min-w-0 truncate cursor-pointer appearance-none rounded-xl border border-white/15 bg-background pl-2 pr-6 sm:pl-10 sm:pr-10 text-base font-semibold text-white outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/30 sm:text-sm"
                      >
                        {!origin && <option value="">Select city</option>}
                        {CITIES.map((city) => (
                          <option key={city} value={city} className="bg-[#0B1120] text-white">
                            {city}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        size={16}
                        className="pointer-events-none absolute right-2 sm:right-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                    </div>
                  </div>

                  {/* Swap Button */}
                  <div className="flex justify-center pb-0.5 sm:pb-1">
                    <button
                      type="button"
                      onClick={handleSwap}
                      disabled={!destination}
                      aria-label="Swap starting and destination cities"
                      title="Swap cities"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-background text-slate-300 transition-colors hover:border-primary hover:bg-primary/15 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <ArrowRightLeft size={16} />
                    </button>
                  </div>

                  {/* <span className="sm:hidden">To</span><span className="hidden sm:inline">Destination City</span> */}
                  <div className="min-w-0 space-y-1.5">
                    <label
                      htmlFor={`${uid}-to`}
                      className="block text-xs sm:text-[11px] lg:text-xs font-bold uppercase tracking-wider text-blue-300"
                    >
                      <span className="sm:hidden">To</span><span className="hidden sm:inline">Destination City</span>
                    </label>
                    <div className="relative">
                      <MapPin
                        size={17}
                        className="pointer-events-none absolute hidden sm:block left-3.5 top-1/2 -translate-y-1/2 text-accent"
                      />
                      <select
                        id={`${uid}-to`}
                        value={destination}
                        onChange={(e) => {
                          setDestination(e.target.value);
                          setResult(null);
                        }}
                        className="h-11 sm:h-12 lg:h-14 w-full min-w-0 truncate cursor-pointer appearance-none rounded-xl border border-white/15 bg-background pl-2 pr-6 sm:pl-10 sm:pr-10 text-base font-semibold text-white outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/30 sm:text-sm"
                      >
                        <option value="" className="bg-[#0B1120] text-slate-400">
                          Select city
                        </option>
                        {CITIES.map((city) => (
                          <option key={city} value={city} className="bg-[#0B1120] text-white">
                            {city}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        size={16}
                        className="pointer-events-none absolute right-2 sm:right-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                    </div>
                  </div>
                </div>

                {/* Move Size */}
                <div className="mt-5 space-y-2.5 sm:mt-6 sm:space-y-2 lg:mt-8 lg:space-y-3">
                  <span className="block text-xs sm:text-[11px] lg:text-xs font-bold uppercase tracking-wider text-blue-300">
                    {activeCategory === 'vehicle' ? 'Vehicle Type' : 'Scale of Move'}
                  </span>
                  <div className="grid grid-cols-4 gap-1.5 sm:gap-2.5">
                    {CATEGORY_OPTIONS[activeCategory].map((option) => {
                      const active = moveSize === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => {
                            setMoveSize(option);
                            setResult(null);
                          }}
                          aria-pressed={active} className={`min-h-11 lg:min-h-[52px] min-w-0 rounded-lg sm:rounded-xl border px-0.5 sm:px-3 text-[11px] min-[375px]:text-xs leading-tight font-bold transition-all ${
                            active
                              ? 'border-blue-500 bg-blue-600 text-white shadow-md shadow-blue-600/30'
                              : 'border-white/15 bg-background text-slate-200 hover:border-primary/60 hover:text-white'
                          }`}
                        >
                          {option.replace(' Home', '').replace(' Office', '')}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Action Button */}
                <div className="mt-5 sm:mt-7 lg:mt-9">
                  <button
                    type="button"
                    onClick={handleCalculate}
                    disabled={!origin || !destination || calculating}
                    className={`flex h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-bold transition-all lg:h-14 sm:text-base ${
                      !origin || !destination
                        ? 'cursor-not-allowed border border-white/10 bg-white/10 text-slate-400'
                        : 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 hover:bg-blue-700 active:scale-[0.99]'
                    }`}
                  >
                    {calculating ? (
                      <>
                        <Loader2 size={18} className="animate-spin" />
                        <span>Calculating estimate...</span>
                      </>
                    ) : (
                      <>
                        <Calculator size={18} />
                        <span>Calculate Moving Cost</span>
                      </>
                    )}
                  </button>
                  {!destination && (
                    <p className="mt-1.5 sm:mt-2.5 text-center text-xs text-slate-400">
                      Select a destination to see your estimate.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Results Summary Card */}
          <div className="flex min-w-0 flex-col gap-3 sm:gap-4 lg:col-span-5">
            <div className="flex flex-1 flex-col rounded-2xl border border-white/15 bg-section px-4 py-5 shadow-2xl shadow-black/40 sm:rounded-3xl sm:p-8">
              <AnimatePresence mode="wait">
                {!result ? (
                  <motion.div
                    key="placeholder"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-1 flex-col items-center justify-center py-1 text-center sm:py-6"
                  >
                    <div className="mb-4 hidden sm:flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary">
                      <ArrowRightLeft size={28} />
                    </div>
                    <h3 className="text-base sm:text-xl font-bold text-white">Price Summary</h3>
                    <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-400">
                      Select your starting city, destination, and move size to see an indicative shifting cost range.
                    </p>
                    <div className="mt-6 hidden sm:flex flex-wrap justify-center gap-2 text-[11px] font-semibold text-slate-300">
                      <span className="rounded-full border border-white/10 bg-background px-3 py-1">No signup needed</span>
                      <span className="rounded-full border border-white/10 bg-background px-3 py-1">Local &amp; intercity</span>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    className="flex flex-1 flex-col"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-400">
                        <CheckCircle2 size={13} /> Estimate Ready
                      </span>
                      <span className="text-xs font-bold text-blue-300">{distance === null ? 'Distance unavailable' : '~' + distance + ' KM'}</span>
                    </div>

                    <div className="mt-3 sm:mt-4 flex flex-wrap items-center gap-2 text-sm font-semibold text-slate-300">
                      <span className="text-white">{origin}</span>
                      <ArrowRight size={15} className="text-primary" />
                      <span className="text-white">{destination}</span>
                      <span className="text-slate-500">&middot;</span>
                      <span className="text-blue-300">{moveSize.replace(' Home', '')}</span>
                    </div>

                    <div className="mt-4 rounded-xl border border-primary/25 bg-primary/10 p-4 sm:mt-5 sm:rounded-2xl sm:p-5">
                      <p className="text-xs sm:text-[11px] lg:text-xs font-bold uppercase tracking-wider text-blue-300">
                        {result === 'Contact for Quote' ? 'Custom estimate' : 'Indicative Cost Range'}
                      </p>
                      <p className="mt-1 break-words text-[clamp(1.125rem,6vw,1.625rem)] leading-tight font-extrabold tracking-tight text-white sm:text-4xl">
                        {result}
                      </p>
                    </div>

                    <ul className="mt-4 space-y-2.5 text-sm leading-5 text-slate-300 sm:mt-5 sm:space-y-2.5 sm:text-sm">
                      <li className="flex items-center gap-2 sm:gap-2.5">
                        <CheckCircle2 size={16} className="shrink-0 text-emerald-400" />
                        <span>Door-to-door enclosed container transport</span>
                      </li>
                      <li className="flex items-center gap-2 sm:gap-2.5">
                        <CheckCircle2 size={16} className="shrink-0 text-emerald-400" />
                        <span>Multi-layer protective packing &amp; labeling</span>
                      </li>
                      <li className="flex items-center gap-2 sm:gap-2.5">
                        <CheckCircle2 size={16} className="shrink-0 text-emerald-400" />
                        <span>Optional transit insurance available</span>
                      </li>
                    </ul>

                    <div className="mt-auto grid grid-cols-[1.2fr_1fr] gap-2 pt-5 sm:grid-cols-2 sm:gap-2.5 sm:pt-6">
                      <a
                        href="#quote"
                        className="inline-flex min-h-11 items-center sm:h-12 justify-center gap-1.5 rounded-xl bg-blue-600 px-1 text-[13px] sm:px-5 sm:text-sm font-bold text-white shadow-lg shadow-blue-600/25 transition-colors hover:bg-blue-700"
                      >
                        Get Exact Quote <ChevronRight size={16} className="hidden sm:block" />
                      </a>
                      <a
                        href="tel:+917387661300"
                        className="inline-flex min-h-11 items-center sm:h-12 justify-center gap-2 rounded-xl border border-white/15 bg-background px-1 text-[13px] sm:px-5 sm:text-sm font-bold text-white transition-colors hover:border-primary/60"
                      >
                        <Phone size={15} className="text-primary" /> Call Now
                      </a>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Info Note */}
            <div className="flex items-start gap-2 rounded-2xl border border-white/10 bg-section/60 p-3.5 sm:gap-3 sm:p-4 lg:py-5 lg:pr-16">
              <Info size={18} className="mt-0.5 shrink-0 text-primary" />
              <p className="text-xs leading-relaxed text-slate-400">
                Estimates are based on distance and typical volume. Final price depends on floor access, lift availability, packing needs, and exact inventory.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
