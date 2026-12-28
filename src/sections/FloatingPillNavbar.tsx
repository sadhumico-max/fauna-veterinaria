import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { siteConfig, whatsappLink } from "@/config/site.config";

export function FloatingPillNavbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4 sm:px-6">
      <div className="mx-auto max-w-4xl">
        <nav
          aria-label="Navegación principal"
          className="flex items-center justify-between gap-2 rounded-full border border-surface-dark/12 bg-white/90 px-3 py-2 shadow-[0_12px_36px_-14px_rgba(13,37,76,0.22)] backdrop-blur-md sm:px-4"
        >
          <a
            href="#inicio"
            className="flex min-h-11 items-center gap-2.5 rounded-full pr-2 text-surface-dark transition-opacity hover:opacity-85"
            aria-label={`${siteConfig.brand.name} — Inicio`}
          >
            <img
              src={siteConfig.brand.logoIcon}
              alt="Logo Fauna Veterinaria"
              width={36}
              height={36}
              className="h-9 w-9 rounded-full object-cover ring-1 ring-surface-dark/10"
            />
            <span className="flex flex-col leading-none">
              <span className="font-display text-base font-extrabold tracking-tight text-surface-dark">
                {siteConfig.brand.name}
              </span>
              <span className="text-[11px] font-medium text-surface-dark/70">
                Urgencias 24H
              </span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {siteConfig.nav.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-11 items-center rounded-full px-3.5 text-sm font-medium text-surface-dark/85 transition-colors hover:bg-surface-dark/6 hover:text-surface-dark"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden items-center gap-2 md:flex">
            <a
              href={siteConfig.contact.phoneHref}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-surface-dark transition-colors hover:bg-surface-dark/6"
              aria-label={`Llamar al ${siteConfig.contact.phoneDisplay}`}
            >
              <Phone className="h-4 w-4 text-[#0278C1]" aria-hidden="true" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>
            <a
              href={whatsappLink(siteConfig.contact.whatsappUrgencyMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-4 text-sm font-bold text-surface-dark shadow-sm transition-transform hover:-translate-y-0.5 hover:brightness-105"
            >
              <span
                className="status-pulse h-2 w-2 rounded-full bg-surface-dark"
                aria-hidden="true"
              />
              {siteConfig.nav.ctaLabel}
            </a>
          </div>

          <div className="flex items-center gap-1.5 md:hidden">
            <a
              href={whatsappLink(siteConfig.contact.whatsappUrgencyMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-accent px-3.5 text-xs font-bold text-surface-dark"
            >
              <span
                className="status-pulse h-1.5 w-1.5 rounded-full bg-surface-dark"
                aria-hidden="true"
              />
              24H
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-nav-panel"
              aria-label={open ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-surface-dark/12 bg-white text-surface-dark transition-colors hover:bg-surface-dark/6"
            >
              {open ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {open && (
          <div
            id="mobile-nav-panel"
            className="mt-2 rounded-[20px] border border-surface-dark/12 bg-white/95 p-3 shadow-[0_20px_48px_-16px_rgba(13,37,76,0.28)] backdrop-blur-md md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {siteConfig.nav.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex min-h-11 items-center rounded-xl px-4 text-base font-semibold text-surface-dark transition-colors hover:bg-surface-dark/6"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contacto"
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center rounded-xl px-4 text-base font-semibold text-surface-dark transition-colors hover:bg-surface-dark/6"
                >
                  Ubicación y horarios
                </a>
              </li>
            </ul>
            <div className="mt-3 grid grid-cols-1 gap-2 border-t border-surface-dark/10 pt-3">
              <a
                href={siteConfig.contact.phoneHref}
                className="flex min-h-11 items-center justify-center gap-2 rounded-xl border border-surface-dark/15 px-4 text-sm font-semibold text-surface-dark"
              >
                <Phone className="h-4 w-4 text-[#0278C1]" aria-hidden="true" />
                Llamar {siteConfig.contact.phoneDisplay}
              </a>
              <a
                href={whatsappLink(siteConfig.contact.whatsappUrgencyMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-accent px-4 text-sm font-bold text-surface-dark"
              >
                Urgencia por WhatsApp 24H
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
