import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingContact from "@/components/layout/FloatingContact";
import SmoothScroll from "@/components/layout/SmoothScroll";
import CustomCursor from "@/components/ui/CustomCursor";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gagangiri Glass House | Luxury Architectural Facade, Glass & Aluminium Solutions",
  description:
    "Gagangiri Glass House is a premier architectural solutions company specializing in slimline aluminium windows, uPVC systems, glass railings, invisible grills, glass roofing, ACP facades, SPC wooden flooring, and bespoke interior glasswork.",
  keywords: [
    "Gagangiri Glass House",
    "Glass House",
    "Glass work",
    "Aluminium windows",
    "Aluminium doors",
    "Glass railing",
    "Invisible grill",
    "Glass roofing",
    "uPVC windows",
    "uPVC doors",
    "Aluminium sliding doors",
    "Glass partition",
    "ACP work",
    "SPC flooring",
    "Architectural façade",
    "Facade work",
    "Aluminium fabrication",
    "Glass and aluminium work"
  ],
  authors: [{ name: "Gagangiri Glass House" }],
  creator: "Gagangiri Glass House",
  publisher: "Gagangiri Glass House",
  metadataBase: new URL("https://gagangiriglasshouse.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Gagangiri Glass House — Modern Facades. Timeless Spaces.",
    description:
      "Premium Glass, Aluminium, uPVC & Architectural Solutions for Modern Homes and Commercial Spaces.",
    url: "https://gagangiriglasshouse.com",
    siteName: "Gagangiri Glass House",
    images: [
      {
        url: "/images/hero-facade.jpg",
        width: 1200,
        height: 630,
        alt: "Gagangiri Glass House Architectural Facade",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gagangiri Glass House | Luxury Architectural Glass & Facades",
    description: "Premium Glass, Aluminium, uPVC & Architectural Solutions.",
    images: ["/images/hero-facade.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Gagangiri Glass House",
  image: "https://gagangiriglasshouse.com/images/hero-facade.jpg",
  "@id": "https://gagangiriglasshouse.com",
  url: "https://gagangiriglasshouse.com",
  telephone: ["+919823753475", "+919270044428"],
  priceRange: "₹₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "4HV7+J54, Jamdar Nagar, Kasba",
    addressLocality: "Baramati",
    addressRegion: "Maharashtra",
    postalCode: "413102",
    addressCountry: "IN"
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 18.1517,
    longitude: 74.5772
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "19:30"
  },
  sameAs: [
    "https://www.instagram.com",
    "https://www.facebook.com",
    "https://www.linkedin.com"
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Architectural Glazing & Facade Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Aluminium Windows & Doors" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Sliding & Folding Systems" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Glass Railings" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Invisible Grills" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Glass Roofing & Skylights" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "SPC Wooden Flooring" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "ACP Cladding" } }
    ]
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${inter.variable} dark scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#090a0c] text-[#f5f6f8] font-sans antialiased selection:bg-[#c5a880] selection:text-[#090a0c]"
      >
        <SmoothScroll>
          <CustomCursor />
          <Navbar />
          <main className="flex-1">{children}</main>
          <FloatingContact />
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
