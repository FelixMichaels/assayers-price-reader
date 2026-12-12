import type { Metadata, Viewport } from "next";
import { Literata } from "next/font/google";
import Script from "next/script";
import { SiteHeader } from "@/components/site-header";
import { themeBootScript } from "@/lib/theme";
import "./globals.css";

const literata = Literata({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-literata",
});

export const metadata: Metadata = {
  title: {
    default: "The Assayer's Price",
    template: "%s · The Assayer's Price",
  },
  description: "A private early draft, shared with friends for feedback.",
  authors: [{ name: "M. L." }],
  robots: {
    index: false,
    follow: false,
    nocache: true,
    noarchive: true,
    nosnippet: true,
  },
  referrer: "no-referrer",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3efe6" },
    { media: "(prefers-color-scheme: dark)", color: "#121820" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={literata.variable} suppressHydrationWarning>
      <body>
        <Script id="theme-boot" strategy="beforeInteractive">
          {themeBootScript}
        </Script>
        <a className="skip" href="#main">
          Skip to text
        </a>
        <SiteHeader />
        <main id="main" className="column">
          {children}
        </main>
      </body>
    </html>
  );
}
