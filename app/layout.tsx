import type { Metadata } from "next";
import {
  Inter,
  Cormorant_Garamond,
  Instrument_Serif,
  Gentium_Plus,
  Caveat,
  Ms_Madi,
  Passions_Conflict,
} from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeScript } from "@/components/theme-script";
import "./globals.css";
import { Toaster } from "sonner";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

const cormorant_garamond = Cormorant_Garamond({
  variable: "--font-cormorant-garamond",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const instrument_serif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
});

const gentium_plus = Gentium_Plus({
  variable: "--font-gentium-plus",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const ms_madi = Ms_Madi({
  variable: "--font-ms-madi",
  subsets: ["latin"],
  weight: ["400"],
});

const passions_conflict = Passions_Conflict({
  variable: "--font-passions-conflict",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Just Write | Simple and minimalistic writing app",
  description: "Simple and minimalistic writing app",
  keywords: [
    "writing",
    "blogging",
    "journaling",
    "notes",
    "markdown",
    "rich text",
  ],
  authors: [{ name: "Ankit" }],
  metadataBase: new URL("https://justwritee.vercel.app"),
  openGraph: {
    title: "Just Write | Simple and minimalistic writing app",
    description: "Simple and minimalistic writing app",
    type: "website",
    locale: "en",
    siteName: "Just Write",
    images: [
      {
        url: "https://justwritee.vercel.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "Just Write | Simple and minimalistic writing app",
      },
    ],
  },
  twitter: {
    title: "Just Write | Simple and minimalistic writing app",
    description: "Simple and minimalistic writing app",
    card: "summary_large_image",
    site: "@justwrite",
    creator: "@justwrite",
    images: [
      {
        url: "https://justwritee.vercel.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "Just Write | Simple and minimalistic writing app",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body
        className={`
          ${inter.variable} 
          ${cormorant_garamond.variable} 
          ${instrument_serif.variable}
          ${gentium_plus.variable} 
          ${caveat.variable} 
          ${ms_madi.variable} 
          ${passions_conflict.variable} 
          antialiased
        `}
      >
        <ThemeProvider>{children}</ThemeProvider>
        <Toaster />
      </body>
    </html>
  );
}
