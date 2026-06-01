import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif, JetBrains_Mono } from "next/font/google";

import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-serif",
  display: "swap",
});

const display = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://devi.ai"),
  title: {
    default: "Devi — The AI co-founder that actually knows your work",
    template: "%s · Devi",
  },
  description:
    "Devi reads your Notion, watches your GitHub, and talks to you like a real partner. The first AI co-founder built for solo founders who are tired of building alone.",
  keywords: [
    "AI co-founder",
    "AI co-pilot",
    "solo founder",
    "indie hacker",
    "startup AI",
    "AI agent",
    "founder loneliness",
    "Notion AI",
    "GitHub AI",
    "open source AI",
  ],
  authors: [{ name: "Devi" }],
  creator: "Devi",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://devi.ai",
    title: "Devi — The AI co-founder that actually knows your work",
    description:
      "Reads your Notion. Watches your GitHub. Talks to you like a real partner. Open source.",
    siteName: "Devi",
  },
  twitter: {
    card: "summary_large_image",
    title: "Devi — The AI co-founder that actually knows your work",
    description:
      "Reads your Notion. Watches your GitHub. Talks to you like a real partner.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FAF6EE" },
    { media: "(prefers-color-scheme: dark)", color: "#0E0B1F" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sans.variable} ${serif.variable} ${display.variable} ${mono.variable}`}
    >
      <body className="min-h-screen bg-background antialiased">
        {children}
      </body>
    </html>
  );
}
