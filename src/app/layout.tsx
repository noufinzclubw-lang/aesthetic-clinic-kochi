import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { clinic } from "@/config/clinic";
import { JsonLd } from "@/components/ui";
import { clinicSchema, doctorSchema, graph, websiteSchema } from "@/lib/site";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactDock } from "@/components/ContactDock";
import { Analytics } from "@/components/Analytics";
import { Reveal } from "@/components/Reveal";
import "./globals.css";

const marcellus = localFont({ src: "../fonts/marcellus.ttf", variable: "--font-marcellus", display: "swap", weight: "400" });
const instrument = localFont({ src: "../fonts/instrument.ttf", variable: "--font-instrument", display: "swap", weight: "400 700" });

export const metadata: Metadata = {
  metadataBase: new URL(clinic.siteUrl),
  title: clinic.name,
  description: clinic.tagline,
  robots: clinic.isDemo ? { index: false, follow: false } : undefined,
};
export const viewport: Viewport = { themeColor: "#F7F5F3" };

// Runs before first paint: turns the scroll film on, on every screen size, unless the visitor prefers less motion.
// With Data Saver on, the film still plays but loads fewer frames (see ScrollFilm).
const filmGate = `try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("film-on")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${marcellus.variable} ${instrument.variable} antialiased`} style={{ "--accent": clinic.accent } as React.CSSProperties} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: filmGate }} />
        <a href="#main" className="btn btn-main fixed left-4 top-4 z-[100] -translate-y-24 focus:translate-y-0">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
        <ContactDock />
        <Analytics />
        <Reveal />
        <JsonLd data={graph(clinicSchema(), websiteSchema(), ...doctorSchema())} />
      </body>
    </html>
  );
}
