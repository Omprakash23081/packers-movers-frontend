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

export const metadata: Metadata = {
  metadataBase: new URL("https://sunitacargopackersmovers.com"),

  title: {
    default: "Sunita Cargo Packers Movers",
    template: "%s | Sunita Cargo",
  },

  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },

  robots: {
    index: true,
    follow: true,
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "MovingCompany",
  "@id": "https://sunitacargopackersmovers.com/#business",
  name: "Sunita Cargo Packers Movers",
  logo: "https://sunitacargopackersmovers.com/brand.png",
  image: "https://sunitacargopackersmovers.com/images/nagpur.webp",
  url: "https://sunitacargopackersmovers.com",
  areaServed: { "@type": "City", name: "Nagpur" },
  telephone: "+917387661300",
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
  priceRange: "$$",
};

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
        {/* Local Business SEO Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />

        <Navbar />
        <main className="flex-grow pb-20 md:pb-0">{children}</main>

        <Footer />

        <FloatingButtons />
      </body>
    </html>
  );
}
