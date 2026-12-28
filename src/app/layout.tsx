import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingButtons from "@/components/layout/FloatingButtons";
import ScrollMemory from "@/components/layout/ScrollMemory";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const SITE_URL = "https://sunitacargopackersmovers.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "Packers and Movers in Nagpur | Sunita Cargo Packers Movers",
    template: "%s | Sunita Cargo Packers Movers",
  },

  description:
    "Sunita Cargo Packers Movers in Wadi, Nagpur offers reliable house shifting, office relocation, car and bike transport, packing, loading, and secure warehouse storage across India.",

  keywords: [
    "packers and movers in nagpur",
    "sunita cargo packers movers",
    "house shifting nagpur",
    "packers and movers wadi nagpur",
    "office relocation nagpur",
    "car transport nagpur",
    "bike transport nagpur",
    "local shifting nagpur",
    "warehouse storage nagpur",
    "iba approved packers and movers nagpur",
  ],

  authors: [{ name: "Sunita Cargo Packers Movers", url: SITE_URL }],
  creator: "Sunita Cargo Packers Movers",
  publisher: "Sunita Cargo Packers Movers",
  category: "Moving & Relocation Services",

  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Sunita Cargo Packers Movers",
    title: "Packers and Movers in Nagpur | Sunita Cargo",
    description:
      "Plan a local or intercity move from Wadi, Nagpur. House shifting, office relocation, car & bike transport, packing, and storage with written estimates.",
    images: [
      {
        url: "/images/nagpur.webp",
        width: 1500,
        height: 935,
        alt: "Sunita Cargo Packers Movers moving truck in Nagpur",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Packers and Movers in Nagpur | Sunita Cargo",
    description:
      "Reliable house shifting, office relocation, car & bike transport, and storage in Nagpur and across India.",
    images: ["/images/nagpur.webp"],
  },

  icons: {
    icon: [
      { url: "/favicon.svg?v=3", type: "image/svg+xml" },
      { url: "/favicon.ico?v=3" },
      { url: "/favicon-16x16.png?v=3", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png?v=3", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png?v=3", sizes: "48x48", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png?v=3", sizes: "180x180", type: "image/png" },
    ],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "MovingCompany",
    "@id": `${SITE_URL}/#business`,
    name: "Sunita Cargo Packers Movers",
    alternateName: "Sunita Cargo",
    description:
      "Local and intercity packers and movers based in Wadi, Nagpur offering house shifting, office relocation, car and bike transport, packing, loading, and warehouse storage.",
    logo: `${SITE_URL}/brand.png`,
    image: `${SITE_URL}/images/nagpur.webp`,
    url: SITE_URL,
    telephone: "+917387661300",
    email: "info.sunitacargopackersmovers@gmail.com",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "Plot No. 78 B, Sariputra Housing Society, Ganesh Nagar, Dawalameti, Amravati Road, Wadi",
      addressLocality: "Nagpur",
      addressRegion: "MH",
      postalCode: "440023",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 21.1474,
      longitude: 78.9752,
    },
    areaServed: [
      { "@type": "City", name: "Nagpur" },
      { "@type": "Place", name: "Wadi, Nagpur" },
      { "@type": "City", name: "Amravati" },
      { "@type": "City", name: "Wardha" },
      { "@type": "City", name: "Chandrapur" },
      { "@type": "City", name: "Pune" },
      { "@type": "City", name: "Mumbai" },
      { "@type": "Country", name: "India" },
    ],
    sameAs: [
      "https://www.facebook.com/sunitacargopackersmovers",
      "https://www.instagram.com/sunitacargopackersmovers",
    ],
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Packing and Moving Services",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "House Shifting", url: `${SITE_URL}/services/house-shifting` } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Office Relocation", url: `${SITE_URL}/services/office-relocation` } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Car Transport", url: `${SITE_URL}/services/car-transport` } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Bike Transport", url: `${SITE_URL}/services/bike-transport` } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Local Shifting", url: `${SITE_URL}/services/local-shifting` } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Packing & Unpacking", url: `${SITE_URL}/services/packing-unpacking` } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Loading & Unloading", url: `${SITE_URL}/services/loading-unloading` } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Warehouse Storage", url: `${SITE_URL}/services/warehouse-storage` } },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "Sunita Cargo Packers Movers",
    publisher: { "@id": `${SITE_URL}/#business` },
    inLanguage: "en-IN",
  },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className={`${inter.variable} font-sans antialiased min-h-screen flex flex-col`}
      >
        <ScrollMemory />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />

        <Navbar />
        <main className="flex-grow">{children}</main>

        <Footer />

        <FloatingButtons />
      </body>
    </html>
  );
}
