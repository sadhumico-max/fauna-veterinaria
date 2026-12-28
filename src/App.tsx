import { MessageCircle } from "lucide-react";
import { design } from "@/config/design.generated";
import { siteConfig, whatsappLink } from "@/config/site.config";
import { useLenis } from "@/hooks/useLenis";
import { FloatingPillNavbar } from "@/sections/FloatingPillNavbar";
import { Hero } from "@/sections/Hero";
import { Statement } from "@/sections/Statement";
import { Showcase } from "@/sections/Showcase";
import { Offer } from "@/sections/Offer";
import { Proof } from "@/sections/Proof";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";

export default function App() {
  useLenis((design.motionIntensity as string) !== "off");

  return (
    <div className="min-h-screen bg-surface-light text-surface-dark">
      <a
        href="#contenido-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-full focus:bg-surface-dark focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Saltar al contenido principal
      </a>

      <FloatingPillNavbar />

      <main id="contenido-principal">
        <Hero />
        <Statement />
        <Showcase />
        <Offer />
        <Proof />
        <Contact />
      </main>

      <Footer />

      {/* Botón flotante de acceso rápido a WhatsApp 24H */}
      <a
        href={whatsappLink(siteConfig.contact.whatsappUrgencyMessage)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escribir por WhatsApp a Fauna Urgencias 24H"
        className="fixed right-5 bottom-5 z-40 inline-flex min-h-12 items-center gap-2 rounded-full bg-accent px-4 py-3 text-sm font-bold text-surface-dark shadow-[0_14px_32px_-10px_rgba(13,37,76,0.42)] ring-2 ring-white transition-transform hover:-translate-y-0.5 hover:brightness-105"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp 24H</span>
      </a>
    </div>
  );
}
