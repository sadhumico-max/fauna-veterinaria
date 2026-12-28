import { ArrowRight, Clock3, MapPin, Phone, Star } from "lucide-react";
import { siteConfig, whatsappLink } from "@/config/site.config";
import { TextSplitReveal } from "@/components/fx/TextSplitReveal";
import { MagneticButton } from "@/components/fx/MagneticButton";

export function Hero() {
  const { hero, contact } = siteConfig;

  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-surface-light pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      {/* Fuga de luz sutil de identidad Fauna (azul + ámbar) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-[460px] w-[460px] rounded-full opacity-25 blur-3xl"
        style={{ background: "radial-gradient(circle, #0278C1 0%, transparent 70%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-[340px] w-[340px] rounded-full opacity-18 blur-3xl"
        style={{ background: "radial-gradient(circle, #F27A1A 0%, transparent 70%)" }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Columna de texto */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#0278C1]/25 bg-white px-3.5 py-1.5 text-xs font-semibold text-surface-dark shadow-xs">
              <span
                className="status-pulse h-2 w-2 rounded-full bg-accent"
                aria-hidden="true"
              />
              <span>{hero.eyebrow}</span>
            </div>

            <h1 className="mt-6 font-display text-[clamp(2.35rem,5.2vw,4.35rem)] font-extrabold leading-[1.03] tracking-[-0.03em] text-surface-dark">
              <TextSplitReveal lines={[...hero.titleLines]} accentLastLine />
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-surface-dark/80 sm:text-lg">
              {hero.subtitle}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <MagneticButton
                href={whatsappLink(contact.whatsappUrgencyMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-accent px-6 py-3.5 text-sm font-bold text-surface-dark shadow-[0_14px_30px_-12px_rgba(242,122,26,0.55)] hover:brightness-105 sm:text-base"
              >
                <span>{hero.primaryCtaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </MagneticButton>

              <MagneticButton
                href={contact.phoneHref}
                className="rounded-full border border-surface-dark/20 bg-white px-6 py-3.5 text-sm font-semibold text-surface-dark hover:border-surface-dark/40 hover:bg-surface-dark/4 sm:text-base"
              >
                <Phone className="h-4 w-4 text-[#0278C1]" aria-hidden="true" />
                <span>{hero.secondaryCtaLabel}</span>
              </MagneticButton>
            </div>

            <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2.5 text-sm font-medium text-surface-dark/80">
              <li className="inline-flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-[#F27A1A] text-[#C65300]" aria-hidden="true" />
                <span>{hero.trustPoints[0]}</span>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#0278C1]" aria-hidden="true" />
                <span>{hero.trustPoints[1]}</span>
              </li>
              <li className="inline-flex items-center gap-1.5">
                <Clock3 className="h-4 w-4 text-[#0278C1]" aria-hidden="true" />
                <span>{hero.trustPoints[2]}</span>
              </li>
            </ul>
          </div>

          {/* Columna visual real de Fauna (LCP) */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="overflow-hidden rounded-[24px] bg-surface-dark/5 shadow-[0_28px_64px_-24px_rgba(13,37,76,0.32)] ring-1 ring-surface-dark/10">
                <img
                  src={hero.media.src}
                  srcSet={hero.media.srcSet}
                  sizes={hero.media.sizes}
                  width={hero.media.width}
                  height={hero.media.height}
                  alt={hero.media.alt}
                  fetchPriority="high"
                  decoding="async"
                  style={{ objectPosition: hero.media.objectPosition }}
                  className="aspect-[4/4.6] w-full object-cover"
                />
              </div>

              {/* Pie limpio sin tapar el rostro ni el paciente */}
              <div className="mt-3 flex items-center justify-between gap-4 rounded-[16px] border border-surface-dark/10 bg-white px-4 py-3 shadow-xs">
                <div>
                  <p className="font-display text-sm font-bold text-surface-dark">
                    {hero.captionTitle}
                  </p>
                  <p className="text-xs text-surface-dark/70">
                    {hero.captionSubtitle}
                  </p>
                </div>
                <span className="shrink-0 rounded-full bg-[#0278C1]/10 px-2.5 py-1 text-xs font-bold text-[#0A4D7C]">
                  24H
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
