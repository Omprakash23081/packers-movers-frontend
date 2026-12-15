import { cityData } from './city-data';

export const cities = [
  "agra", "ahmedabad", "akola", "allahabad", "alwar", "amravati", "ambala", "ankleshwar", "aurangabad",
  "bangalore", "baroda", "bhandara", "bhiwandi", "bhopal", "bhubaneswar", "bhuj", "bikaner", "calicut",
  "chandigarh", "chandrapur", "chennai", "chhindwara", "cochin", "coimbatore", "cuttack", "dehradun", "delhi", "dwarka",
  "faridabad", "gandhidham", "ghaziabad", "goa", "gondia", "greaternoida", "gurgaon", "guwahati",
  "gwalior", "haridwar", "hisar", "hubli", "hyderabad", "indore", "jabalpur", "jaipur",
  "jammu", "jamshedpur", "jamnagar", "jodhpur", "kalighat", "kanpur", "kolhapur", "kolkata",
  "korba", "kota", "kottayam", "lucknow", "ludhiana", "madurai", "manesar", "mangalore",
  "meerut", "mumbai", "mysore", "nagpur", "nasik", "navimumbai", "neemrana", "noida",
  "panipat", "patalganga", "patna", "pondicherry", "portblair", "pune", "raigarh", "raipur",
  "rajkot", "ramtek", "ranchi", "renukoot", "rourkela", "rudrapur", "secunderabad", "shillong",
  "siliguri", "surat", "tinsukia", "tirupur", "trichy", "trivandrum", "udaipur", "vapi",
  "varanasi", "vijayawada", "visakhapatnam", "wardha", "yavatmal"
];

export const services = [
  "house-shifting",
  "office-relocation",
  "car-transport",
  "bike-transport",
  "warehouse-storage",
  "packers-and-movers",
  "car-bike-transport"
];

// Only promote cities with dedicated local information and Nagpur services.
export const featuredLocations = [
  ...Object.keys(cityData).map(city => 'packers-and-movers-' + city),
  ...services.filter(service => service !== 'packers-and-movers' && service !== 'car-bike-transport')
    .map(service => service + '-nagpur'),
];
