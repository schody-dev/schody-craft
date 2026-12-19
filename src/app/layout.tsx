import type { Metadata, Viewport } from "next";
import { Anton, Archivo } from "next/font/google";
import Shell from "@/components/Shell";
import "./globals.css";

const bodoni = Anton({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-bodoni", display: "swap" });
const archivo = Archivo({ subsets: ["latin", "latin-ext"], variable: "--font-archivo", display: "swap" });
const SITE_URL = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "schody-craft-schody.vercel.app"}`;
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Schody — klubokawiarnia, Plac Solny 13", template: "%s — Schody" },
  description: "Kawa w dzień, kultura wieczorem, house w weekend. Klubokawiarnia Schody, Plac Solny 13, Wrocław.",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "Schody" },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    siteName: "Klubokawiarnia Schody",
  },
  twitter: { card: "summary_large_image" },
};
const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "BarOrPub",
  name: "Klubokawiarnia Schody",
  url: SITE_URL,
  telephone: "+48512599169",
  address: { "@type": "PostalAddress", streetAddress: "Plac Solny 13", postalCode: "50-061", addressLocality: "Wrocław", addressCountry: "PL" },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Monday", opens: "10:00", closes: "23:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Tuesday", "Wednesday"], opens: "10:00", closes: "00:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Thursday", opens: "10:00", closes: "01:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Friday", "Saturday"], opens: "10:00", closes: "04:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Sunday", opens: "10:00", closes: "22:00" },
  ],
};
export const viewport: Viewport = { themeColor: "#06121d", width: "device-width", initialScale: 1 };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pl" className={`${bodoni.variable} ${archivo.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
