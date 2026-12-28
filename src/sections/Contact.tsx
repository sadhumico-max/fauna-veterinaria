import { useState } from "react";
import {
  Accessibility,
  Clock3,
  ExternalLink,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { siteConfig, whatsappLink } from "@/config/site.config";
import { MagneticButton } from "@/components/fx/MagneticButton";

export function Contact() {
  const { contact } = siteConfig;
  const [mapLoaded, setMapLoaded] = useState(false);

  const wazeUrl = "https://waze.com/ul?ll=4.7134197,-74.0335936&navigate=yes";

  return (
    <section
      id="contacto"
      className="border-t border-surface-dark/8 bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Información verificada y CTAs */}
          <div className="flex flex-col justify-between rounded-[24px] border border-surface-dark/10 bg-surface-light p-7 sm:p-8 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] text-[#0A4D7C] uppercase">
                {siteConfig.contactSection.eyebrow}
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.35rem)] font-extrabold leading-[1.12] tracking-[-0.02em] text-surface-dark">
                {siteConfig.contactSection.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-surface-dark/78 sm:text-base">
                {siteConfig.contactSection.subtitle}
              </p>

              <dl className="mt-7 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0278C1]" aria-hidden="true" />
                  <div>
                    <dt className="font-bold text-surface-dark">Dirección</dt>
                    <dd className="text-surface-dark/80">{contact.address}</dd>
                    <dd className="text-xs text-surface-dark/65">{contact.neighborhood}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-[#0278C1]" aria-hidden="true" />
                  <div>
                    <dt className="font-bold text-surface-dark">Horario</dt>
                    <dd className="text-surface-dark/80">{contact.hours}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-1.5 h-5 w-5 shrink-0 text-[#0278C1]" aria-hidden="true" />
                  <div>
                    <dt className="font-bold text-surface-dark">Teléfono y WhatsApp</dt>
                    <dd>
                      <a
                        href={contact.phoneHref}
                        className="inline-flex min-h-11 items-center font-semibold text-[#0A4D7C] underline-offset-4 hover:underline"
                      >
                        +57 {contact.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Accessibility
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0278C1]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="font-bold text-surface-dark">Acceso y parqueadero</dt>
                    <dd className="text-surface-dark/80">{contact.accessibility}</dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <MagneticButton
                href={whatsappLink(contact.whatsappUrgencyMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-accent px-5 py-3 text-sm font-bold text-surface-dark hover:brightness-105"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp 24H</span>
              </MagneticButton>

              <MagneticButton
                href={contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-surface-dark/18 bg-white px-5 py-3 text-sm font-semibold text-surface-dark hover:bg-surface-dark/5"
              >
                <span>Cómo llegar</span>
                <ExternalLink className="h-4 w-4 text-[#0278C1]" aria-hidden="true" />
              </MagneticButton>
            </div>
          </div>

          {/* Tarjeta interactiva de mapa (carga iframe bajo demanda para máxima velocidad en urgencias) */}
          <div className="overflow-hidden rounded-[24px] border border-surface-dark/12 bg-surface-dark shadow-[0_18px_42px_-24px_rgba(13,37,76,0.28)] lg:col-span-7">
            {mapLoaded ? (
              <iframe
                src={contact.mapEmbedUrl}
                title="Mapa de ubicación de Fauna Urgencias Veterinarias en Cl. 134 #9-98, Usaquén, Bogotá"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[380px] w-full border-0 sm:h-[440px] lg:h-full lg:min-h-[480px]"
                allowFullScreen
              />
            ) : (
              <div className="relative flex h-full min-h-[380px] flex-col justify-between overflow-hidden p-7 text-white sm:min-h-[440px] sm:p-10 lg:min-h-[480px]">
                {/* Fondo estilizado de mapa urbano sutil */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "linear-gradient(to right, rgba(255,255,255,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.28) 1px, transparent 1px)",
                    backgroundSize: "48px 48px",
                  }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at 72% 42%, rgba(2,120,193,0.48) 0%, transparent 55%), radial-gradient(circle at 25% 80%, rgba(242,122,26,0.24) 0%, transparent 50%)",
                  }}
                />

                <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-xs">
                    <span
                      className="status-pulse h-2 w-2 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    Abierto ahora · Urgencias 24H
                  </span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/85">
                    4.7134° N, 74.0336° O
                  </span>
                </div>

                <div className="relative z-10 my-8 max-w-md">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-surface-dark shadow-[0_14px_30px_-8px_rgba(242,122,26,0.65)]">
                    <MapPin className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                    {contact.address}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/82 sm:text-base">
                    {contact.neighborhood}. Ingreso fácil sobre la Calle 134, parqueadero gratuito
                    en puerta y rampa accesible para silla de ruedas.
                  </p>
                </div>

                <div className="relative z-10 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setMapLoaded(true)}
                    className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-surface-dark transition-transform hover:-translate-y-0.5 hover:brightness-105"
                  >
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>Cargar mapa interactivo</span>
                  </button>

                  <a
                    href={wazeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/28 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
                  >
                    <Navigation className="h-4 w-4" aria-hidden="true" />
                    <span>Abrir en Waze</span>
                  </a>

                  <a
                    href={contact.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/28 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Google Maps</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
