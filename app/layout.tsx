import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://tidyup.lk";

export const metadata: Metadata = {
  title: "Tidy Up | Professional Cleaning Services Sri Lanka",
  description:
    "Tidy Up provides professional cleaning services for homes, apartments, offices, restaurants and commercial spaces across Sri Lanka. Transparent quotations, islandwide coverage.",
  metadataBase: new URL(baseUrl),
  openGraph: {
    title: "Tidy Up | Professional Cleaning Services Sri Lanka",
    description:
      "Professional cleaning services for homes, businesses and properties across Sri Lanka. Clear quotations. Request yours today.",
    type: "website",
    locale: "en_LK",
    siteName: "Tidy Up",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tidy Up | Professional Cleaning Services Sri Lanka",
    description:
      "Professional cleaning services across Sri Lanka — residential, commercial and specialized cleaning. Get a clear quote.",
  },
  keywords: [
    "home cleaning Sri Lanka",
    "house cleaning Colombo",
    "deep cleaning service Sri Lanka",
    "move in move out cleaning",
    "office cleaning Sri Lanka",
    "sofa cleaning Sri Lanka",
    "post construction cleaning",
    "professional cleaning Kandy Galle Jaffna",
    "residential cleaning Sri Lanka",
    "commercial cleaning Sri Lanka",
  ],
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className="min-h-screen flex flex-col font-[family-name:var(--font-manrope)] antialiased">
        {children}
      </body>
    </html>
  );
}
