import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { PROJECT_DATA } from "@/data/project";
import "./globals.css";

const cormorant = localFont({
  src: [
    { path: "./fonts/cormorant-garamond-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/cormorant-garamond-latin-400-italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/cormorant-garamond-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/cormorant-garamond-latin-500-italic.woff2", weight: "500", style: "italic" },
    { path: "./fonts/cormorant-garamond-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/cormorant-garamond-latin-600-italic.woff2", weight: "600", style: "italic" },
    { path: "./fonts/cormorant-garamond-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "./fonts/cormorant-garamond-latin-700-italic.woff2", weight: "700", style: "italic" },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = localFont({
  src: [
    { path: "./fonts/plus-jakarta-sans-latin-300-normal.woff2", weight: "300", style: "normal" },
    { path: "./fonts/plus-jakarta-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/plus-jakarta-sans-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/plus-jakarta-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/plus-jakarta-sans-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = localFont({
  src: [
    { path: "./fonts/jetbrains-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/jetbrains-mono-latin-500-normal.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-jetbrains",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://hallmarkaltus.com";

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Hallmark Altus | Ultra-Luxury 3 & 4 BHK Skyscraper Residences in Kondapur, Hyderabad",
    template: "%s | Hallmark Altus — Kondapur, Hyderabad",
  },
  description:
    "Discover Hallmark Altus by Hallmark Builders on Narne Estate Road, Kondapur, Hyderabad. Two iconic towers up to S+50 floors featuring 490 spacious 3, 3.5 & 4 BHK residences (1,760–4,685 sq. ft.) and a 50,800 sq. ft. clubhouse. TS RERA No. P02400008439.",
  keywords: [
    "Hallmark Altus",
    "Hallmark Altus Kondapur",
    "Hallmark Builders Hyderabad",
    "Luxury 3 BHK Kondapur",
    "Luxury 4 BHK Hyderabad",
    "High rise apartments Kondapur",
    "Narne Estate Road Kondapur",
    "HITEC City luxury residences",
    "P02400008439",
  ],
  authors: [{ name: "Nexhouz" }],
  creator: "Nexhouz — Authorized Marketing Partner",
  publisher: "Nexhouz",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Hallmark Altus",
    title: "Hallmark Altus — Ultra-Luxury High-Rise Residences in Kondapur, Hyderabad",
    description:
      "Elevated above the western skyline. 3, 3.5 & 4 BHK bespoke residences across 3.5 acres with a 50,800 sq. ft. multi-level clubhouse in Kondapur, Hyderabad.",
    images: [
      {
        url: "/images/official-tower-a-hero.webp",
        width: 1200,
        height: 800,
        alt: "Hallmark Altus Tower A and Tower B Aerial View in Kondapur, Hyderabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hallmark Altus | Luxury Residences in Kondapur, Hyderabad",
    description:
      "Up to S+50 floors, 490 bespoke 3 & 4 BHK homes, 50,800 sq. ft. clubhouse on Narne Estate Road, Kondapur.",
    images: ["/images/official-tower-a-hero.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Residence",
        "@id": `${siteUrl}/#residence`,
        name: PROJECT_DATA.brand.name,
        description:
          "Ultra-luxury high-rise residential development featuring 490 3 & 4 BHK apartments across 3.5 acres in Kondapur, Hyderabad with a 50,800 sq. ft. multi-level clubhouse.",
        url: siteUrl,
        telephone: PROJECT_DATA.contact.phoneDisplay,
        email: PROJECT_DATA.contact.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Narne Estate Road, Kondapur, Narne Estates, Serilingampalle",
          addressLocality: "Hyderabad",
          addressRegion: "Telangana",
          postalCode: "500084",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: PROJECT_DATA.location.coordinates.lat,
          longitude: PROJECT_DATA.location.coordinates.lng,
        },
        numberOfRooms: "3 & 4 BHK",
      },
      {
        "@type": "RealEstateAgent",
        "@id": `${siteUrl}/#partner`,
        name: PROJECT_DATA.brand.partnerName,
        description:
          "Authorized Marketing Partner for Hallmark Altus, Kondapur, Hyderabad.",
        telephone: [
          PROJECT_DATA.contact.phoneDisplay,
          PROJECT_DATA.contact.secondaryPhoneDisplay,
        ],
        email: PROJECT_DATA.contact.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: "B-609, B Block, Asian Sun City, Kothaguda X Road, Kondapur",
          addressLocality: "Hyderabad",
          addressRegion: "Telangana",
          postalCode: "500084",
          addressCountry: "IN",
        },
        areaServed: "Hyderabad, India",
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrains.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#0A0A0A] text-white selection:bg-[#B87D56]/35 selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
