import type { Metadata } from "next";
import {
  Fraunces,
  Inter,
  Amiri,
  Noto_Serif_Bengali,
  Hind_Siliguri,
} from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/LanguageProvider";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-fraunces",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});
const amiri = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-amiri",
  display: "swap",
});
const notoBengali = Noto_Serif_Bengali({
  subsets: ["bengali"],
  weight: ["500", "600", "700"],
  variable: "--font-noto-bengali",
  display: "swap",
});
const hind = Hind_Siliguri({
  subsets: ["bengali"],
  weight: ["400", "500", "600"],
  variable: "--font-hind",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nukhab Center Bangladesh — Knowledge · Faith · Service",
  description:
    "Nukhab Center Bangladesh — Knowledge, Faith, Service. Dawah, Ruqyah & Counselling, Ta'lim, and Nukhab Publications.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body
        className={`${fraunces.variable} ${inter.variable} ${amiri.variable} ${notoBengali.variable} ${hind.variable}`}
      >
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
