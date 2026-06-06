import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Business Name | Service in City, ST",
  description:
    "Professional [service] in [city]. [X] years experience. Licensed, insured, 5-star reviews. Call for a free quote.",
  keywords: ["service", "city", "business", "local"],
  openGraph: {
    title: "Business Name | Service in City, ST",
    description: "Professional [service] in [city]. Free quotes available.",
    url: "https://example.com",
    siteName: "Business Name",
    locale: "en_US",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Schema: LocalBusiness */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: "Business Name",
              image: "https://example.com/logo.png",
              "@id": "https://example.com",
              url: "https://example.com",
              telephone: "+1-555-000-0000",
              address: {
                "@type": "PostalAddress",
                streetAddress: "123 Main St",
                addressLocality: "City",
                addressRegion: "ST",
                postalCode: "00000",
                addressCountry: "US",
              },
              geo: { "@type": "GeoCoordinates", latitude: 0.0, longitude: 0.0 },
              openingHoursSpecification: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                opens: "09:00",
                closes: "17:00",
              },
              sameAs: [],
            }),
          }}
        />
      </head>
      <body className="antialiased bg-white text-zinc-900">{children}</body>
    </html>
  );
}
