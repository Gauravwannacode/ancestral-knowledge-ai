import type { Metadata, Viewport } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider, themeInitScript } from "@/components/providers/ThemeProvider";
import { PillNav } from "@/components/ui/PillNav";
import { Footer } from "@/components/sections/Footer";
import { ClickSpark } from "@/components/ui/ClickSpark";
import { GradualBlur } from "@/components/ui/GradualBlur";
import { ServiceWorkerRegister } from "@/components/providers/ServiceWorkerRegister";

// Elegant serif for headlines, clean sans for body, monospace for micro-labels.
const fraunces = Fraunces({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});
const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});
const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://ancestralknowledge.ai"
  ),
  title: {
    default: "Ancestral Knowledge AI — Grandma's wisdom, with citations",
    template: "%s · Ancestral Knowledge AI",
  },
  description:
    "Traditional remedies, rituals, and beliefs from the world's traditions — grounded in original sources and honestly labeled by what modern evidence says.",
  applicationName: "Ancestral Knowledge AI",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/favicon.ico" },
  openGraph: {
    type: "website",
    siteName: "Ancestral Knowledge AI",
    title: "Ancestral Knowledge AI — Grandma's wisdom, with citations",
    description:
      "Traditional remedies, rituals, and beliefs from the world's traditions — grounded in original sources and honestly labeled by what modern evidence says.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ancestral Knowledge AI — Grandma's wisdom, with citations",
    description:
      "Traditional remedies, rituals, and beliefs from the world's traditions — grounded in original sources and honestly labeled by what modern evidence says.",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0A0A12" },
    { media: "(prefers-color-scheme: light)", color: "#F7F2E9" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {/* Anti-FOUC: set the theme before first paint. */}
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <ThemeProvider>
          <PillNav />
          <main className="flex-1">{children}</main>
          <Footer />
          <GradualBlur position="bottom" />
          <ClickSpark />
          <ServiceWorkerRegister />
        </ThemeProvider>
      </body>
    </html>
  );
}
