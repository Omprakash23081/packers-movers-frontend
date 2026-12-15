import { getCityTrait } from './city-data';

export const generateIntro = (citySlug: string, service: string): string => {
  const city = getCityTrait(citySlug).name;
  const guidance: Record<string, string> = {
    'house-shifting': 'List rooms, large furniture, lift access and items to dismantle for a house shifting estimate',
    'office-relocation': 'Plan office relocation around workstation counts, equipment packing and building access hours',
    'car-transport': 'For car transport, share your vehicle model, pickup point and preferred delivery date',
    'bike-transport': 'For bike transport, confirm the model, packing requirements and collection point',
    'warehouse-storage': 'Estimate storage needs from the number of boxes, furniture dimensions and storage period',
    'car-bike-transport': 'Compare vehicle pickup, protective packing and delivery arrangements for cars and bikes',
  };
  return guidance[service]
    ? guidance[service] + ' in ' + city + '.'
    : 'Moving in ' + city + '? Compare packing, loading and transport costs. Share both addresses and your moving date for a quote from Sunita Cargo.';
};

export const generateLocalPricing = (citySlug: string) => {
  const trait = getCityTrait(citySlug);

  // Base rates that vary slightly by city tier
  const tiers = {
    metro: { min: 4500, max: 25000 },
    tier1: { min: 3800, max: 20000 },
    tier2: { min: 3200, max: 18000 },
    industrial: { min: 4000, max: 22000 },
    tourist: { min: 3500, max: 19000 }
  };

  const current = tiers[trait.tier] || tiers.tier2;
  return {
    start: `₹${current.min.toLocaleString()}`,
    range: `₹${current.min.toLocaleString()} - ₹${current.max.toLocaleString()}`,
    table: [
      { size: '1 BHK', price: `₹${current.min.toLocaleString()} - ₹${Math.floor(current.min * 1.8).toLocaleString()}` },
      { size: '2 BHK', price: `₹${Math.floor(current.min * 1.6).toLocaleString()} - ₹${Math.floor(current.min * 2.8).toLocaleString()}` },
      { size: '3 BHK', price: `₹${Math.floor(current.min * 2.5).toLocaleString()} - ₹${current.max.toLocaleString()}` },
      { size: 'Villa/Office', price: 'Contact for Quote' }
    ],
    note: `Actual costs in ${trait.name} may vary based on item volume and lift availability.`
  };
};

const movingNotes: Record<string, string> = {
  mumbai: 'For a tower move, book the service lift at both ends. Check the basement height limit and measure the walk from the loading bay before choosing a truck.',
  delhi: 'If delivery crosses into Noida or Gurugram, give both PIN codes and the delivery gate location. Confirm the truck access window before booking the unloading crew.',
  noida: 'Include the sector, society, tower and service gate in your pickup instructions. Check whether security needs a signed exit pass for household goods.',
  gurgaon: 'For an office move on Golf Course Road or in a DLF complex, coordinate the loading dock slot with IT shutdown and security clearance for equipment.',
  ghaziabad: 'For an apartment pickup in Indirapuram or Vaishali, check the distance from the goods lift to the vehicle gate. Ask whether a long carry changes the labour charge.',
  greaternoida: 'Include the sector, block and society entrance pin. Confirm whether pickup is in Greater Noida West or near the Alpha and Beta sectors before comparing distances.',
  bangalore: 'If your move crosses the city, reserve a separate unloading slot with time for travel. Confirm weekend moving rules at both apartment complexes.',
  hyderabad: 'For a gated community pickup, check whether large vehicles can reach the tower. Include any shuttle vehicle and extra handling in the written estimate.',
  pune: 'For a move between Pune and Pimpri-Chinchwad, send both gate locations. Confirm society move-in hours before fixing the departure time and ask about overnight holding if the gate closes.',
  nagpur: 'For a pickup near Wadi on Amravati Road, share the approach lane and truck parking point. For an onward move to Pune, confirm the delivery window and who will receive the inventory.',
  amravati: 'For a move between Amravati and Nagpur, compare a dedicated truck with shared transport. Ask how consolidation affects the pickup date and delivery window.',
  wardha: 'For an address outside Wardha city, include the village name, nearest junction and final approach road. Check whether the quoted distance includes the last stretch.',
  chandrapur: 'For a staff colony or industrial site pickup, confirm gate clearance for the vehicle and crew. Keep personal boxes separate from employer-owned equipment.',
  jaipur: 'For a pickup in the old city, share the lane width and nearest parking point. Confirm whether a smaller vehicle is needed to reach the main truck.',
  lucknow: 'For a move from an older lane to a Gomti Nagar apartment, measure the stair turns at pickup and book the goods lift at delivery before dismantling large furniture.',
  indore: 'If the pickup is in a market lane, check loading hours with the building manager and identify a nearby place to stage packed cartons.',
  navimumbai: 'Include the node and sector as well as the building name. For a move from Vashi to Kharghar, confirm both society gate slots and where the truck can wait.',
  portblair: 'For a mainland move, confirm the sea freight leg, moisture protection, port handling and final delivery separately before booking. Ask which handovers the estimate includes.',
};

export function generateLocalInsights(citySlug: string) {
  return movingNotes[citySlug] ?? 'Share the pickup and delivery PIN codes, gate access and parking distance. Check whether stairs, long carries or a smaller shuttle vehicle affect the estimate.';
}

export function generateLocalizedFAQs(citySlug: string, service: string, localityName?: string | null) {
  const city = getCityTrait(citySlug).name;
  const location = localityName ? localityName + ', ' + city : city;
  return [
    {
      question: 'What details do I need for a ' + service.toLowerCase() + ' quote in ' + location + '?',
      answer: generateIntro(citySlug, service.toLowerCase().replace(/ /g, '-')) + ' Include the pickup and delivery PIN codes and any access restrictions.',
    },
    {
      question: 'How do I compare estimates in ' + location + '?',
      answer: 'Ask each provider to quote the same inventory and dates. Check packing, loading, transport, unloading, taxes and optional insurance as separate amounts.',
    },
    {
      question: 'What should I check before pickup in ' + location + '?',
      answer: generateLocalInsights(citySlug),
    },
  ];
}
