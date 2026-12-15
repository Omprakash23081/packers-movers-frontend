import MovingFAQs from '@/components/seo/MovingFAQs';

const faqs = [
  { question: "What affects the price of a move in Nagpur?", answer: "Share both PIN codes, a room-by-room inventory, the floors and lift availability. Parking distance and furniture dismantling can also affect loading time and cost." },
  { question: "Can I move a car or bike with my household goods?", answer: "Ask for a separate vehicle estimate with the model, pickup point and delivery date. Confirm whether the vehicle and household goods will arrive on different days." },
  { question: "How should I prepare fragile items?", answer: "Identify glass, artwork and electronics during the survey. Ask about cushioning, corner guards and crates for unusually shaped items. Keep an inventory with photos." },
  { question: "What should I check before booking?", answer: "Confirm dates, pickup access, packing materials, loading, unloading, taxes and optional insurance in writing. Ask which charges could change if the inventory changes." },
  { question: "Where is the Nagpur office?", answer: "Plot No. 78 B, Sariputra Housing Society, Ganesh Nagar, Dawalameti, Amravati Road, Wadi, Nagpur 440023. Call +91 7387661300 to arrange a survey." },
];

export default function FAQ() {
  return <MovingFAQs faqs={faqs} />;
}
