import type { Metadata } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import "./globals.css";

// next/font: el nombre usa guion bajo (Instrument_Serif), no espacio.
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Armonía · Academia de música en El Salvador",
  description:
    "Clases de guitarra, piano, violín y batería para niños, jóvenes y adultos. Reserva tu clase de prueba gratis.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${instrument.variable} ${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        {children}
        {/* Sello de footer (skill sello-footer): un solo punto, visible en todas las páginas */}
        <SiteFooter stack="Kodigo Full Stack Jr 36 · Next.js 16 · Tailwind 4 · TypeScript" />
      </body>
    </html>
  );
}
