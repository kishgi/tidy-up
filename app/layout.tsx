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
  title: "Tidy Up | Professional Home Cleaning in Sri Lanka",
  description:
    "Tidy Up provides professional residential cleaning services across Colombo and Greater Colombo. Request an inspection and get a transparent quote for your home.",
  metadataBase: new URL(baseUrl),
  openGraph: {
    title: "Tidy Up | Professional Home Cleaning in Sri Lanka",
    description:
      "Professional residential cleaning across Colombo and Greater Colombo. Transparent quotes after inspection. Request yours today.",
    type: "website",
    locale: "en_LK",
    siteName: "Tidy Up",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tidy Up | Professional Home Cleaning in Sri Lanka",
    description:
      "Professional residential cleaning across Colombo. Transparent quotes. Book now.",
  },
  keywords: [
    "home cleaning Sri Lanka",
    "house cleaning Colombo",
    "deep cleaning service",
    "move in move out cleaning",
    "residential cleaning",
    "professional cleaning Colombo",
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
