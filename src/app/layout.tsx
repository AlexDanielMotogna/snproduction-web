import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

// Body text  clean and highly legible.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Display / headings  Space Grotesk gives the brand its character.
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sn-production.at"),
  title: {
    default: "SN Production  Fotografie & Videografie",
    template: "%s · SN Production",
  },
  description:
    "Fotografie & Videografie aus Österreich: Event-Fotografie & Aftermovies, Fotoshootings für Privat & Business und Content für Unternehmen.",
  openGraph: {
    title: "SN Production",
    description:
      "Fotografie & Videografie: Event-Fotografie & Aftermovies, Fotoshootings für Privat & Business, Content für Unternehmen.",
    type: "website",
    locale: "de_AT",
    images: [
      {
        url: "/logo/app_logos/logo_white.png",
        width: 2500,
        height: 2500,
        alt: "SN Production",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="min-h-screen font-sans antialiased">
        <SiteHeader />
        <main className="min-h-[60vh]">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
