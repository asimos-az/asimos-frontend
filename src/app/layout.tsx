import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

// Tam Inter faylı: ₼, ←, →, ↑, ✓ simvolları Google alt-dəstlərində yoxdur.
const inter = localFont({
  src: "../fonts/InterVariable.woff2",
  variable: "--font-inter",
  weight: "100 900",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "latin-ext"],
  weight: ["700", "800"],
});

export const metadata: Metadata = {
  title: { default: "Asimos — İşin sənə yaxın olsun", template: "%s · Asimos" },
  description: "Yaşadığın yerə, bacarıqlarına və həyat tərzinə uyğun vakansiyanı tap.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="az" className={`${inter.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
