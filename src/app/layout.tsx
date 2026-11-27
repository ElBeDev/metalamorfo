import type { Metadata, Viewport } from "next";
import { Caveat, Figtree, Instrument_Serif, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/cart";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { RevealObserver } from "@/components/reveal";
import { Gem } from "@/components/icons";
import { SITE } from "@/lib/site";

const instrument = Instrument_Serif({ variable: "--font-instrument", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });
const source = Source_Sans_3({ variable: "--font-source", subsets: ["latin"] });
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });
const caveat = Caveat({ variable: "--font-caveat", subsets: ["latin"] });

// Absolute base for OG/Twitter image URLs: the real domain on Vercel, localhost in dev.
const SITE_URL = process.env.VERCEL ? SITE.url : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Metal Amorfo · Joyería en plata hecha a mano", template: "%s · Metal Amorfo" },
  description: "Joyería artesanal en plata .950 con piedras naturales: ópalo, turquesa, labradorita, jade y más. Piezas únicas hechas a mano en México.",
  openGraph: { siteName: "Metal Amorfo", locale: "es_MX", type: "website" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#2f3529", viewportFit: "cover" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-MX" className={`${instrument.variable} ${source.variable} ${figtree.variable} ${caveat.variable}`}>
      <body className="flex min-h-svh flex-col">
        <CartProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <a href="/encargos" aria-label="Cotiza tu pieza" className="pill fixed bottom-4 right-4 z-30 flex h-12 w-12 items-center justify-center gap-2 rounded-full bg-laton text-sm text-white shadow-lg transition-all duration-500 hover:-translate-y-0.5 mb-[env(safe-area-inset-bottom)] sm:bottom-5 sm:right-5 sm:h-auto sm:w-auto sm:px-5 sm:py-3">
            <Gem size={18} /> <span className="hidden sm:inline">Cotiza tu pieza</span>
          </a>
        </CartProvider>
        <RevealObserver />
      </body>
    </html>
  );
}
