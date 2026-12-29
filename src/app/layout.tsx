import type { Metadata } from "next";
import { IBM_Plex_Mono, Manrope, Syne } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { JsonLd } from "@/components/JsonLd";
import { SideNav } from "@/components/SideNav";
import { profile } from "@/data/profile";
import { createMetadata, getSiteUrl } from "@/lib/seo";

import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const ibm = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  ...createMetadata({
    title: profile.seo.title,
    description: profile.seo.description,
    path: "/",
  }),
  applicationName: profile.name,
  authors: [{ name: profile.name }],
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/images/jn-monogram.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${manrope.variable} ${syne.variable} ${ibm.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-bg text-text">
        <a className="skip-link" href="#contenido">
          Saltar al contenido
        </a>
        <JsonLd />
        <Header />
        <SideNav />
        <main id="contenido">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
