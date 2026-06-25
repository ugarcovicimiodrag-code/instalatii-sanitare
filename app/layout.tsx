import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { company } from "@/lib/site";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://instalatii-sanitare-resita.ro";
const phoneInternational = "+40771428264";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-inter"
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${company.serviceTitle} | Instalator Reșița`,
    template: "%s"
  },
  description:
    "Instalații sanitare profesionale în Reșița: reparații, montaj baterii, montaj WC, desfundări, înlocuire țevi și montaj centrale termice.",
  keywords: [
    "instalator Reșița",
    "instalații sanitare Reșița",
    "montaj centrale Reșița",
    "desfundări Reșița",
    "instalator sanitar Reșița",
    "reparații instalații sanitare"
  ],
  authors: [{ name: company.contactName }],
  creator: company.contactName,
  publisher: company.name,
  alternates: {
    canonical: "/"
  },
  openGraph: {
    type: "website",
    locale: "ro_RO",
    url: siteUrl,
    siteName: company.name,
    title: company.serviceTitle,
    description:
      "Intervenții rapide, lucrări de calitate și soluții complete pentru locuințe și firme în Reșița.",
    images: [
      {
        url: "/images/hero-bathroom.png",
        width: 1555,
        height: 1011,
        alt: "Instalații sanitare moderne în Reșița"
      }
    ]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "Plumber",
    name: company.serviceTitle,
    image: `${siteUrl}${company.logoSrc}`,
    logo: `${siteUrl}${company.logoSrc}`,
    url: siteUrl,
    telephone: phoneInternational,
    sameAs: [company.facebookHref],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: phoneInternational,
      contactType: "customer service",
      areaServed: "Reșița, România",
      availableLanguage: "ro"
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Reșița",
      addressCountry: "RO"
    },
    areaServed: {
      "@type": "City",
      name: "Reșița"
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "18:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "08:00",
        closes: "14:00"
      }
    ],
    priceRange: "$$"
  };

  return (
    <html lang="ro">
      <body className={inter.variable}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
        {children}
      </body>
    </html>
  );
}
