import { MapPin, MessageCircle, Phone } from "lucide-react";
import { siteConfig, whatsappLink } from "@/config/site.config";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export function Footer() {
  const { brand, contact, footer } = siteConfig;

  return (
    <footer className="bg-surface-dark text-white">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
        <div className="grid gap-8 border-b border-white/12 pb-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <img
                src={brand.logoIcon}
                alt="Logo Fauna Veterinaria"
                width={44}
                height={44}
                loading="lazy"
                className="h-11 w-11 rounded-full object-cover ring-1 ring-white/25"
              />
              <div>
                <p className="font-display text-xl font-extrabold tracking-tight text-white">
                  {brand.name}
                </p>
                <p className="text-xs font-medium text-[#FFB06B]">
                  Urgencias Veterinarias 24H · Usaquén
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">
              {footer.note}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-display text-sm font-bold tracking-wide text-white uppercase">
              Secciones
            </h2>
            <ul className="mt-3 space-y-1 text-sm text-white/80">
              <li>
                <a href="#inicio" className="inline-flex min-h-11 items-center hover:text-white">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#servicios" className="inline-flex min-h-11 items-center hover:text-white">
                  Servicios y áreas
                </a>
              </li>
              <li>
                <a href="#atencion" className="inline-flex min-h-11 items-center hover:text-white">
                  Rutas de atención
                </a>
              </li>
              <li>
                <a href="#resenas" className="inline-flex min-h-11 items-center hover:text-white">
                  Reseñas y equipo
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-display text-sm font-bold tracking-wide text-white uppercase">
              Contacto 24 horas
            </h2>
            <ul className="mt-3 space-y-1 text-sm text-white/85">
              <li>
                <a
                  href={contact.phoneHref}
                  className="inline-flex min-h-11 items-center gap-2 hover:text-white"
                >
                  <Phone className="h-4 w-4 text-[#FFB06B]" aria-hidden="true" />
                  <span>+57 {contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink(contact.whatsappDefaultMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 hover:text-white"
                >
                  <MessageCircle className="h-4 w-4 text-[#FFB06B]" aria-hidden="true" />
                  <span>WhatsApp directo</span>
                </a>
              </li>
              <li>
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 hover:text-white"
                >
                  <InstagramIcon className="h-4 w-4 text-[#FFB06B]" />
                  <span>{contact.instagramHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 hover:text-white"
                >
                  <MapPin className="h-4 w-4 text-[#FFB06B]" aria-hidden="true" />
                  <span>{contact.address}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>{footer.legal}</p>
          <p>{contact.hours}</p>
        </div>
      </div>
    </footer>
  );
}
